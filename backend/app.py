def format_numbered_list(items):
    """Return a newline-separated, numbered list (1. , 2. , etc.)."""
    return "\n".join(f"{i+1}. {item}" for i, item in enumerate(items))

# Lettered list helper for soap quick paths
def format_lettered_list(items):
    """Return a newline-separated, lettered list (A. , B. , etc.)."""
    letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    return "\n".join(f"{letters[i]}. {item}" for i, item in enumerate(items) if i < len(letters))

import os
# Configure Shopify store domain early so helpers can use it
SHOPIFY_DOMAIN = os.getenv("SHOPIFY_STORE_URL", "shopmamatega.com").replace("https://", "").replace("http://", "").rstrip("/") or "shopmamatega.com"

# Helper to build Markdown product links used in numbered lists
SHOP_BASE_URL = f"https://{SHOPIFY_DOMAIN}/products/"

def mk_link(prod):
    """Return a Markdown link with the product title and URL."""
    slug = (
        prod.get("handle")
        or re.sub(r"[^a-z0-9-]", "", (prod.get("title", "").lower().replace(" ", "-")))
    )
    return f"[{prod.get('title','')}](" + SHOP_BASE_URL + slug + ")"

# ──────────────────────────────────────────────────────────────────────────────
# Fallback description generator
# ──────────────────────────────────────────────────────────────────────────────

def _safe_value(val: str) -> str | None:
    """Return val if it looks like human‐readable text (not URL or numeric id)."""
    if not val:
        return None
    val = str(val).strip()
    if val.startswith("http"):
        return None
    # Filter pure digits or barcodes
    if val.isdigit():
        return None
    return val


def _generate_placeholder_description(prod: dict) -> str:
    """Generate a short placeholder description if none is available."""
    title = _safe_value(prod.get("title")) or "This item"
    category = _safe_value(prod.get("product_type")) or _safe_value(prod.get("category")) or "product"
    brand = _safe_value(prod.get("vendor")) or "our store"
    # Simple heuristic
    return f"{title} is a {category.lower()} from {brand}. It’s designed to leave your skin feeling smooth and nourished."

#!/usr/bin/env python3
import re
import logging
from dotenv import load_dotenv
load_dotenv()
from openai import OpenAI

# Initialize OpenAI client once (requires OPENAI_API_KEY in env)
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(name)s %(message)s"
)
logger = logging.getLogger("mamatega")
# ──────────────────────────────────────────────────────────────────────────────
# Helper: Filter products by brand and category
# ──────────────────────────────────────────────────────────────────────────────
def filter_by_brand_and_category(products, brand=None, category=None):
    results = []
    for p in products:
        if brand and brand.lower() not in (p.get("vendor", "") or "").lower():
            continue
        # Accept category in tags (string or list) or in title
        tags = p.get("tags", "")
        tags_lc = ""
        if isinstance(tags, list):
            tags_lc = " ".join(tags).lower()
        elif isinstance(tags, str):
            tags_lc = tags.lower()
        if category and category.lower() not in tags_lc and category.lower() not in (p.get("title", "") or "").lower():
            continue
        results.append(p)
    return results
# Force redeploy - Render caching fix
import os
import uuid
import random
import traceback
import csv
import requests
import numpy as np
import openai
import urllib.parse
import difflib
import pytz
from datetime import datetime, timedelta
import time
import json
from collections import defaultdict

# --- Text normalization for brand matching ---
import string
PUNCT_XLATE = str.maketrans('', '', string.punctuation)

# Helper: Scrub contact info (strip order/phone/social unless explicitly asked)
def scrub_contact_info(text: str) -> str:
    """Strip order notices, phone numbers and social handles unless explicitly asked."""
    if not text:
        return text
    # Strip obvious phone numbers and WhatsApp/Instagram mentions
    text = re.sub(r"\+?\d[\d\s\-]{6,}", "[removed]", text)
    text = re.sub(r"whatsapp", "[removed]", text, flags=re.I)
    text = re.sub(r"instagram", "[removed]", text, flags=re.I)
    return text.strip()


# Helper: Scrub forbidden brands from output (unless in known_brands)
def scrub_brands(text: str) -> str:
    """
    Remove brands that are not in known_brands (or always allowed) to prevent hallucinated suggestions.
    Uses already-loaded `known_brands`.
    """
    if not text:
        return text

    always_allow = {'mamatega', 'store', 'cosmetics', 'spa'}
    # scrub_brands no longer skips generic phrases — moved upstream for better control

    forbidden_brands = set()  # put truly forbidden brands here if needed

    def is_mamatega(word: str) -> bool:
        return word.lower().replace(' ', '') == 'mamatega'

    def is_forbidden(word: str) -> bool:
        wl = word.lower()
        if is_mamatega(word):
            return False
        if wl in always_allow:
            return False
        if wl in (kb.lower() for kb in known_brands):
            return False
        if wl in forbidden_brands:
            return True
        return False

    # Only scrub forbidden brands, not all capitalized words
    for word in re.findall(r"\b([A-Z][a-zA-Z0-9'’ -]{2,})\b", text):
        if is_forbidden(word):
            text = re.sub(rf"\b{re.escape(word)}\b", "[removed]", text)

    scrubbed = text.strip()
    logger.info(f"[SCRUB_BRANDS] Before: '{text}' | After: '{scrubbed}'")
    if not scrubbed or scrubbed == '[removed]':
        return "I'm here to help! How can I assist you with skincare or beauty products today?"
    return scrubbed
# --- Text normalization for brand matching ---
def normalize(text):
    return re.sub(r'\W+', '', text.lower().strip())
from datetime import datetime, timezone
from flask import Flask, request, jsonify, g, send_from_directory
from flask_cors import CORS
from dotenv import load_dotenv
from openai import OpenAI, RateLimitError, APIError
import random
import time

from utils import parse_user_info, log_interaction, load_product_embeddings
from chat_reasoning import (
    detect_faq,
    parse_gpt_response,
    load_behavior_rules,
    apply_behavior_rules
)


# ──────────────────────────────────────────────────────────────────────────────
# Configuration & Logging
# ──────────────────────────────────────────────────────────────────────────────
load_dotenv()

# Your Shopify and OpenAI config
SHOPIFY_DOMAIN       = os.getenv("SHOPIFY_STORE_URL", "shopmamatega.com").replace("https://", "").replace("http://", "").rstrip("/") or "shopmamatega.com"
print(f"[DEBUG] SHOPIFY_DOMAIN configured as: {SHOPIFY_DOMAIN}")
SHOPIFY_ADMIN_TOKEN  = os.getenv("SHOPIFY_ADMIN_API")
EMBEDS_PATH          = os.getenv("EMBEDDINGS_PATH", "s3://my-embeddings-bucket-ds3/product_embeddings_with_brands.json")
BEHAVIOR_RULES_PATH  = "behavior_rules.json"
BRANDS_CSV_PATH      = os.path.join(os.path.dirname(__file__), "Brands.csv")
FINE_TUNED_MODEL     = os.getenv("FINE_TUNED_MODEL", "ft:gpt-3.5-turbo-0125:personal::BunGDkYK")  # Default to your brands fine-tuned model

SHOPIFY_STOREFRONT_API = "https://shopmamatega.com/api/2023-04/graphql.json"
STOREFRONT_TOKEN = os.getenv("SHOPIFY_STOREFRONT_TOKEN")

# List of allowed fine-tuned models (update with your actual model names after fine-tuning completes)
ALLOWED_MODELS = [
    "ft:gpt-3.5-turbo-0125:personal::BumeQqW6",
    "ft:gpt-3.5-turbo-0125:personal::BunGDkYK"  # Brands fine-tuned model
]

# ──────────────────────────────────────────────────────────────────────────────
# In-memory Stores
# ──────────────────────────────────────────────────────────────────────────────
chat_histories = {}   # session_id → chat history
last_results   = {}   # session_id → last product list
user_carts = {}       # cart_id → cart data
cart_counter = 1      # For generating unique cart IDs

# Track last successful brand/product hit per session so follow-ups like “list 5” work
last_brand_hit = {}    # session_id -> brand string
last_product_hit = {}  # session_id -> product string

# Generic category words that should NOT be treated as brands (avoid “Dr. Moisturizing”, etc.)
GENERIC_CATEGORY_TERMS = {
    "soap", "soaps", "serum", "cream", "lotion", "cleanser", "toner", "mask", "shampoo", "conditioner",
    "deodorant", "perfume", "fragrance", "body wash", "bodywash", "oil", "spray", "wipe", "wipes", "moisturizer",
    "moisturiser", "hair cream", "hair creams", "hair styling cream"
}

# Cart storage - persistent JSON file
CART_STORAGE_FILE = 'cart_storage.json'

def load_carts_from_storage():
    """Load cart data from JSON file"""
    try:
        if os.path.exists(CART_STORAGE_FILE):
            with open(CART_STORAGE_FILE, 'r', encoding='utf-8') as f:
                data = json.load(f)
                # Convert string timestamps back to datetime objects
                for cart_id, cart_data in data.items():
                    if 'created_at' in cart_data:
                        cart_data['created_at'] = datetime.fromisoformat(cart_data['created_at'])
                    if 'updated_at' in cart_data:
                        cart_data['updated_at'] = datetime.fromisoformat(cart_data['updated_at'])
                return data
    except Exception as e:
        logger.error(f"Error loading carts from storage: {e}")
    return {}

def save_carts_to_storage():
    """Save cart data to JSON file"""
    try:
        # Convert datetime objects to strings for JSON serialization
        carts_to_save = {}
        for cart_id, cart_data in user_carts.items():
            cart_copy = cart_data.copy()
            if 'created_at' in cart_copy and isinstance(cart_copy['created_at'], datetime):
                cart_copy['created_at'] = cart_copy['created_at'].isoformat()
            if 'updated_at' in cart_copy and isinstance(cart_copy['updated_at'], datetime):
                cart_copy['updated_at'] = cart_copy['updated_at'].isoformat()
            carts_to_save[cart_id] = cart_copy
        
        with open(CART_STORAGE_FILE, 'w', encoding='utf-8') as f:
            json.dump(carts_to_save, f, indent=2, ensure_ascii=False)
        logger.info(f"Saved {len(carts_to_save)} carts to storage")
    except Exception as e:
        logger.error(f"Error saving carts to storage: {e}")

# Load existing carts on startup
user_carts = load_carts_from_storage()
logger.info(f"Loaded {len(user_carts)} carts from storage")


# ──────────────────────────────────────────────────────────────────────────────
# Preload known brands and products, then combine for unified fuzzy matching
# ──────────────────────────────────────────────────────────────────────────────
# Load brands from brandname.csv with robust path handling and filtering
import os
import csv

# Load brands and normalize on load
brand_list = []
try:
    with open(BRANDS_CSV_PATH, newline='', encoding='utf-8') as csvfile:
        reader = csv.reader(csvfile)
        brand_list = [row[0].strip().lower() for row in reader if row]
        print(f" Loaded {len(brand_list)} brands from {os.path.basename(BRANDS_CSV_PATH)}")
except Exception as e:
    print(f" Failed to load brandname.csv: {e}")

# For backward compatibility with rest of code, set known_brands as set of lowercased brands (already normalized)
known_brands = set(brand_list)

# No longer loading or using Productnames2.csv or product_csv_rows
product_names = set()
product_csv_rows = []

# Merge product_csv_rows into products so each product includes brand, product_name, and category
def merge_csv_rows_into_products(products, product_csv_rows):
    # Build a lookup by lowercased product_name for quick mapping
    csv_lookup = {}
    for row in product_csv_rows:
        key = row.get("product_name", "").strip().lower()
        if key:
            csv_lookup[key] = row
    for p in products:
        title_lc = (p.get("title") or "").strip().lower()
        csv_row = csv_lookup.get(title_lc)
        if csv_row:
            p["brand"] = csv_row.get("brand", "")
            p["product_name"] = csv_row.get("product_name", "")
            p["category"] = csv_row.get("category", "")
        else:
            # Ensure keys exist (may be blank)
            p.setdefault("brand", "")
            p.setdefault("product_name", p.get("title", ""))
            p.setdefault("category", "")

# Load product embeddings before merging CSV rows into products
# Load products directly from Products.csv (no embeddings, no S3)
products = []
products_csv_path = os.path.join(os.path.dirname(__file__), "Products.csv")
try:
    with open(products_csv_path, newline='', encoding='utf-8') as csvfile:
        reader = csv.reader(csvfile)
        for row in reader:
            # Columns: title, category, brand, price, barcode, variant_id, ...
            if not row or row[0].startswith('#'):
                continue
            
            # Extract barcode from column 4 (index 3) or generate from title if empty
            barcode = row[3].strip() if len(row) > 3 and row[3].strip() else None
            variant_id = row[4].strip() if len(row) > 4 and row[4].strip() else None
            
            # Generate barcode from title if not provided
            if not barcode:
                # Create a simple barcode-like identifier from title
                import hashlib
                title_hash = hashlib.md5(row[0].strip().encode()).hexdigest()[:12]
                barcode = f"MT{title_hash.upper()}"
            
            products.append({
                "title": row[0].strip(),
                "category": row[1].strip() if len(row) > 1 else "",
                "brand": row[2].strip() if len(row) > 2 else "",
                "vendor": row[2].strip() if len(row) > 2 else "",
                "handle": row[0].strip().lower().replace(' ', '-').replace(',', '').replace('"', '').replace('\\', ''),
                "barcode": barcode,
                "variant_id": variant_id,
                "price": row[3].strip() if len(row) > 3 and row[3].strip() and not row[3].strip().isdigit() else "Contact for price"
            })
except Exception as e:
    print(f"[ERROR] Failed to load Products.csv: {e}")

# Debug: print first 10 products' brand/vendor
print("[DEBUG] First 10 products loaded:")
for p in products[:10]:
    print(f"Title: {p['title']}, Brand: '{p['brand']}'")

# Combine brands and products into one master lookup set for fuzzy matching
combined_names = known_brands.union(product_names)

# ──────────────────────────────────────────────────────────────────────────────
# Load embeddings & behavior rules
# ──────────────────────────────────────────────────────────────────────────────
# Load products directly from Products.csv (no embeddings)
# PRODUCTS_CSV_PATH = os.path.join(os.path.dirname(__file__), "Products.csv")
# with open(PRODUCTS_CSV_PATH, newline='', encoding='utf-8') as csvfile:
#     reader = csv.DictReader(csvfile)
#     products = [row for row in reader]
behavior_rules = load_behavior_rules(BEHAVIOR_RULES_PATH)

# ──────────────────────────────────────────────────────────────────────────────
# Flask app setup
# ──────────────────────────────────────────────────────────────────────────────
app = Flask(__name__)

# ── Global safeguard: ensure every JSON response from /ask has a non-blank `answer` ──
@app.after_request
def _ensure_answer(resp):
    try:
        if (
            resp.content_type.startswith("application/json") and
            resp.direct_passthrough is False
        ):
            data = json.loads(resp.get_data(as_text=True) or "{}")
            if isinstance(data, dict) and "answer" in data:
                if not str(data.get("answer", "")).strip():
                    data["answer"] = "I'm sorry, I didn't catch that. Could you please rephrase?"
                    resp.set_data(json.dumps(data))
    except Exception as e:
        # Don't block response on errors here; just log.
        try:
            logger.error("ensure_answer middleware error: %s", e)
        except Exception:
            pass
    return resp
CORS(app, resources={
    r"/ask": {"origins": "*"},
    r"/api/cart/*": {"origins": "*"},
    r"/cart-button": {"origins": "*"}
})

@app.before_request
def start_timer():
    g.start = datetime.now(timezone.utc)

@app.after_request
def log_request(response):
    now = datetime.now(timezone.utc)
    duration = (now - g.start).total_seconds()
    logger.info("%s %s %s %d %.3f",
                request.remote_addr,
                request.method,
                request.path,
                response.status_code,
                duration)
    return response

@app.errorhandler(Exception)
def handle_exception(e):
    logger.exception("Unhandled exception: %s", e)
    return jsonify({"error": "Internal server error"}), 500

# ──────────────────────────────────────────────────────────────────────────────
# CSV Logging
# ──────────────────────────────────────────────────────────────────────────────
def upload_to_s3(file_path, s3_key):
    """Upload file to S3"""
    if not s3_client:
        logger.warning("S3 client not available. Skipping upload.")
        return False
    
    try:
        s3_client.upload_file(file_path, S3_BUCKET, s3_key)
        logger.info(f"Successfully uploaded {file_path} to s3://{S3_BUCKET}/{s3_key}")
        return True
    except ClientError as e:
        logger.error(f"Error uploading to S3: {e}")
        return False

def log_chat_to_csv(session_id, message_type, message_text, chat_id=None, timestamp=None, user_info=None):
    """
    Log chat messages to CSV file for analysis and upload to S3.
    If chat_id or timestamp are not provided, generate them automatically.
    """
    csv_file = "chat_logs.csv"
    file_exists = os.path.exists(csv_file)
    if chat_id is None:
        chat_id = str(uuid.uuid4())
    if timestamp is None:
        timestamp = datetime.now(timezone.utc).isoformat()
    try:
        with open(csv_file, 'a', newline='', encoding='utf-8') as f:
            writer = csv.writer(f)
            # Write header if file doesn't exist
            if not file_exists:
                writer.writerow([
                    'chat_id', 'session_id', 'message_type', 'message_text', 
                    'timestamp', 'user_agent', 'ip_address', 'user_info'
                ])
            # Write message data
            writer.writerow([
                chat_id,
                session_id,
                message_type,  # 'user' or 'bot'
                message_text,
                timestamp,
                request.headers.get('User-Agent', ''),
                request.remote_addr,
                json.dumps(user_info) if user_info else ''
            ])
        # Upload to S3 every 10 entries or if file is getting large
        try:
            with open(csv_file, 'r', encoding='utf-8') as f:
                line_count = sum(1 for line in f)
            # Upload if file has more than 10 lines (including header)
            if line_count > 10:
                today = datetime.now().strftime('%Y-%m-%d')
                s3_key = f'chat-logs/{today}/chat_logs_{today}.csv'
                if upload_to_s3(csv_file, s3_key):
                    # Clear local file after successful upload
                    with open(csv_file, 'w', newline='', encoding='utf-8') as f:
                        writer = csv.writer(f)
                        writer.writerow([
                            'chat_id', 'session_id', 'message_type', 'message_text', 
                            'timestamp', 'user_agent', 'ip_address', 'user_info'
                        ])
                        # Keep the latest entry
                        writer.writerow([
                            chat_id,
                            session_id,
                            message_type,
                            message_text,
                            timestamp,
                            request.headers.get('User-Agent', ''),
                            request.remote_addr,
                            json.dumps(user_info) if user_info else ''
                        ])
                    logger.info("Local CSV file cleared after S3 upload")
        except Exception as e:
            logger.error(f"Error uploading to S3: {e}")
    except Exception as e:
        logger.error(f"Failed to log chat to CSV: {e}")

#
# Helper: try to spot a known brand that appears as its own word inside a longer query
_BRANDS_SORTED = sorted(known_brands, key=len, reverse=True)  # longest first for greedy match
brand_boundaries_rx_cache = {}

def extract_brand_from_query(query: str) -> str | None:
    """
    Scan the user query for any exact word‑level match against our known brands.
    Returns the *first* (longest) matching brand or None.
    """
    if not query:
        return None
    q_lower = query.lower()
    for brand in _BRANDS_SORTED:
        if brand in {"soap", "soaps"}:        # skip generic words
            continue
        if brand not in brand_boundaries_rx_cache:
            brand_boundaries_rx_cache[brand] = re.compile(rf"\b{re.escape(brand.lower())}\b")
        if brand_boundaries_rx_cache[brand].search(q_lower):
            return brand
    return None

# ──────────────────────────────────────────────────────────────────────────────
# Helpers
# ──────────────────────────────────────────────────────────────────────────────
def get_history(session_id):
    if session_id not in chat_histories:
        chat_histories[session_id] = [{
            "role": "system",
            "content": (
                f"You are the MamaTega Assistant. Only recommend products we carry at "
                f"{SHOPIFY_DOMAIN}. Never mention other retailers. If the user asks about orders, "
                "direct them to contact us. Use a warm, story-like, conversational tone and remember prior turns. "
                "Never say 'I'm a new assistant and still in training.' Only say 'If I am unable to answer your question, please click the WhatsApp link to chat with the store' if you truly cannot answer, and only after 5 minutes of user inactivity (not immediately). Never generate this fallback message unless the above conditions are met."
                "If the user's name is not known, jokingly ask 'What may I call you?' at the start of the conversation. If the user provides a name, use it in all future replies and do not prompt again. Refer to yourself as 'MamaTega' in all bot replies (e.g., 'MamaTega: ...'). In dark mode, use yellow for the bot label; in light mode, use white. For the user label, use white in dark mode and blue in light mode. Never repeat the same greeting or opening message if you have already greeted the user in this conversation. If the user's last message is a casual reply (like 'okay', 'thanks', 'alright', etc.), generate a friendly, context-aware follow-up or ask a relevant question, but do NOT greet again. Always use the last 3-5 messages for context and avoid repeating yourself or your previous answers."
                "If the user provides their name, address them by name in your replies (e.g., 'Hi Tayo!'). "
                "When a new chat starts, suggest 3-5 relevant quick replies the user can tap to get started. "
                "Keep your responses concise and brief (no more than 3-4 sentences) unless the user asks for more detail (e.g., says 'tell me more', 'explain', or 'details'). "
                "When recommending products, DO NOT use numbered or bulleted lists, and DO NOT embed any product links—just mention the product titles. If you must list them, put each product on its own line, but never as a numbered or bulleted list. "
                "Never generate or embed any clickable links (including markdown links, HTML links, or WhatsApp/Instagram links) for products or contact info. Only mention product titles, and for contact, ask if the user wants info, then provide plain text instructions (not links) if they say yes."
                "Always use paragraphs (with line breaks) for long or store info messages, so they are easy to read."
                "If the user wants to contact via WhatsApp, first ask: 'Would you like me to include the items in your cart or a specific product in your WhatsApp message?' If the user says yes or specifies, generate a pre-filled WhatsApp message including the cart items and/or specified product, and provide the message as plain text (not a link)."
                "If the user asks how to order or mentions WhatsApp, only provide plain text instructions if the user says yes after you ask 'Would you like our contact info?'. Never say 'reach us at' or provide phone numbers/Instagram unless the user explicitly asks for contact info. "
                "Do not repeat our contact info in every answer. Only offer it if the user asks, or if they say they want to order, or if you ask and they say yes to being offered contact info. "
                "If the user greets you (e.g., says hello or hi), acknowledge that they are browsing the website, ask if they have a specific product in mind, and if there are products in their cart, mention them and suggest other products to pair with them. Let the AI do the product pairing and suggestion logic, not just list items. "
                "If the user asks about 'the one you mentioned above' or similar, always reference the specific products you just mentioned in your previous message."
            )
        }]
    return chat_histories[session_id]

def is_product_intent(text: str) -> bool:
    # Smarter detection of when we should search products
    text_clean = text.strip().lower()

    # Do NOT treat ordering / checkout questions as product intent
    if ORDER_INTENT_RX.search(text_clean):
        return False

    # Tokens for quick checks
    tokens = text_clean.split()

    # Common short acknowledgements we should ignore *unless* they include a qualifier like baby/kids/men/women
    simple_responses = {"yes", "no", "okay", "ok", "thanks", "thank you", "sure", "maybe", "alright"}
    qualifiers = {"baby", "babies", "kid", "kids", "child", "children", "infant", "men", "women", "male", "female"}

    if len(tokens) <= 2 and text_clean in simple_responses and not any(t in qualifiers for t in tokens):
        return False

    # Vague phrases that shouldn't trigger a search
    vague_phrases = ["i need something", "help me", "i need help", "what do you have", "show me"]
    if any(phrase in text_clean for phrase in vague_phrases):
        return False

    # Keywords that indicate product intent
    intent_keywords = (
        "soap", "moisturizer", "moisturiser", "cream", "lotion", "price", "skincare", "niacinamide",
        "serum", "toner", "mask", "cleanser", "mascara", "foundation",
        "deodorant", "baby", "babies", "kids", "children", "infant",
        "body wash", "bodywash", "shampoo", "conditioner"
    )
    return any(k in text_clean for k in intent_keywords)

def is_best_product_query(text: str) -> bool:
    text = text.lower()
    return (
        ('best' in text or 'top' in text) and (
            'soap' in text or 'serum' in text or 'cream' in text or 'lotion' in text or
            'body wash' in text or 'bodywash' in text or 'mascara' in text or 'moisturizer' in text or 'moisturiser' in text or 'moisturisers' in text or 'hair cream' in text or 'hair creams' in text or 'hair styling cream' in text or 'product' in text
        )
    )

def is_affirmative_or_number(text):
    text = text.strip().lower()
    # Accept common typos and variants of 'yes'
    yes_variants = {"yes", "show me", "ok", "sure", "please", "yep", "yeah", "yess", "yesd", "yea", "yas", "yup"}
    if text in yes_variants:
        return True
    # Fuzzy match for 'yes' typos (e.g., 'yesd', 'yess', 'yesss')
    if text.startswith("yes") and len(text) <= 6:
        return True
    if text.isdigit() and 1 <= int(text) <= 10:
        return True
    return False

_EMB_CACHE, _EMB_ORDER = {}, []
_last_embed_time = 0
_embed_rate_limit = 1.0  # Minimum seconds between embedding requests

def embed_query(q: str, max_size=500):
    global _last_embed_time
    key = q.lower().strip()
    
    # Check cache first
    if key in _EMB_CACHE:
        _EMB_ORDER.remove(key); _EMB_ORDER.append(key)
        return _EMB_CACHE[key]
    
    # Rate limiting
    current_time = time.time()
    time_since_last = current_time - _last_embed_time
    if time_since_last < _embed_rate_limit:
        sleep_time = _embed_rate_limit - time_since_last
        logger.info("Rate limiting: sleeping for %.2f seconds", sleep_time)
        time.sleep(sleep_time)
    
    try:
        resp = client.embeddings.create(model="text-embedding-3-small", input=key)
        _last_embed_time = time.time()
        vec = np.array(resp.data[0].embedding, dtype=np.float32)
        vec /= np.linalg.norm(vec)
        logger.info("[SEMANTIC] Got embedding for '%s' (len=%d)", key, vec.shape[0])
        _EMB_CACHE[key] = vec; _EMB_ORDER.append(key)
        if len(_EMB_ORDER) > max_size:
            old = _EMB_ORDER.pop(0); _EMB_CACHE.pop(old, None)
        return vec
    except RateLimitError as e:
        logger.error("Rate limit reached for embeddings: %s", e)
        # Return a fallback vector or None to avoid crashing
        return None
    except APIError as e:
        logger.error("OpenAI embedding error: %s", e)
        return None

def keyword_search(query: str, k=3):
    """Fallback keyword-based search when embeddings fail"""
    query_lc = query.lower()
    results = []
    
    for product in products:
        title_lc = product["title"].lower()
        if query_lc in title_lc:
            results.append(product)
    
    # Sort by relevance (exact matches first)
    results.sort(key=lambda p: query_lc in p["title"].lower(), reverse=True)
    return results[:k]

    def get_top_k_matches(query_emb, emb_list, texts, k=15):
        emb_matrix = np.vstack(emb_list)
        norm = np.linalg.norm(emb_matrix, axis=1, keepdims=True)
        norm[norm == 0] = 1
        emb_matrix = emb_matrix / norm
        query_emb = query_emb / (np.linalg.norm(query_emb) or 1)
        sims = emb_matrix @ query_emb
        idxs = sims.argsort()[-k:][::-1]
        return [{"index": int(i), "score": float(sims[i]), "text": texts[i]} for i in idxs]

    top_k = get_top_k_matches(query_embedding, filtered_embeddings, filtered_texts, k=k)

    for i, match in enumerate(top_k):
        row = filtered_df.iloc[match['index']]
        logger.info(f"[RESULT {i+1}] Brand: {row.get('brand', 'N/A')}, Product: {row.get('product_name', 'N/A')}, Category: {row.get('category', 'N/A')}")

    results = []
    # Use DataFrame index to map back to products
    for match in top_k:
        # filtered_df.index[match['index']] gives the index in the original products list
        idx_in_products = filtered_df.index[match['index']]
        product = products[idx_in_products]
        results.append(product)
        if len(results) >= k:
            break

    logger.info(f"[SEMANTIC_SEARCH] Top result count: {len(results)}")
    if not results:
        logger.warning(f"[SEMANTIC_SEARCH] No results found for: '{query}'")
    return results
def filter_products_csv(brand=None, category=None):
    """Filter the loaded CSV product rows by brand and category, return product_name list."""
    filtered = product_csv_rows
    if brand:
        brand_lc = brand.lower().strip()
        filtered = [row for row in filtered if row.get("Brand", row.get("brand", "")).lower().strip() == brand_lc]
    if category:
        category_lc = category.lower().strip()
        filtered = [row for row in filtered if category_lc in row.get("Category", row.get("category", "")).lower()]
    return [row.get("Product Title", row.get("product_name", "")) for row in filtered]

def check_shopify_brand(brand: str) -> bool:
    url = (
        f"https://{SHOPIFY_DOMAIN}/admin/api/2023-04/products.json"
        f"?vendor={requests.utils.quote(brand)}&limit=1"
    )
    headers = {"X-Shopify-Access-Token": SHOPIFY_ADMIN_TOKEN}
    try:
        r = requests.get(url, headers=headers, timeout=5); r.raise_for_status()
        return bool(r.json().get("products"))
    except Exception as e:
        logger.error("Brand check error: %s", e)
        return False

def get_dynamic_suggestions(user_q):
    q = user_q.lower()
    suggestions = []
    if "soap" in q:
        suggestions = ["bar soap", "liquid soap", "moisturizing soap", "fragrance-free soap", "What ingredients does this soap have?"]
    elif "brighten" in q or "brightening" in q or "skin brightening" in q:
        suggestions = ["skin brightening creams", "skin brightening serums", "best products for skin brightening", "What ingredients help with skin brightening?"]
    elif "order" in q or "buy" in q:
        suggestions = ["What payment methods do you accept?", "How long does delivery take?", "Can I track my order?", "Do you deliver nationwide?"]
    elif "delivery" in q:
        suggestions = ["What are your delivery options?", "How long does delivery take?", "Do you deliver nationwide?", "Can I track my delivery?"]
    elif "brand" in q:
        suggestions = ["Do you sell this brand?", "Show me all brands", "Popular brands", "Best-selling brands"]
    elif "skincare" in q:
        suggestions = ["best skincare for oily skin", "skincare for dry skin", "skincare routine", "What ingredients does this skincare have?"]
    elif "makeup" in q or "best makeup brands" in q:
        suggestions = ["foundation", "concealer", "mascara", "lipstick", "blush", "eyeshadow"]
    elif "foundation" in q:
        suggestions = ["liquid foundation", "powder foundation", "best foundation for oily skin", "best foundation for dry skin"]
    elif "concealer" in q:
        suggestions = ["best concealer for dark circles", "liquid concealer", "stick concealer", "How do I apply concealer?"]
    else:
        suggestions = [
            "What are the best products for skin brightening?",
            "What are your store hours?",
            "How can I order?",
            "Do you sell this brand?",
            "What ingredients does this product have?",
            "What are your delivery options?"
        ]
    print(f"[SUGGESTIONS] User query: '{user_q}' => Suggestions: {suggestions}")
    return suggestions


# ──────────────────────────────────────────────────────────────────────────────
# General chat fallback (NO OpenAI CALL) helper
# ──────────────────────────────────────────────────────────────────────────────
def general_chat_reply(user_q: str) -> str:
    """Very small fallback so we never let the base model hallucinate brands.
    Keep it short and context-aware without links or phone numbers."""
    q = user_q.strip().lower()
    greetings = {"hi", "hello", "hey", "hiya", "good morning", "good afternoon", "good evening"}
    # Treat “I’m good” / “I am good” and similar responses as acknowledgements
    acks = {
        "ok", "okay", "thanks", "thank you", "alright", "cool", "noted", "k",
        "i'm good", "im good", "i am good",
        "i'm fine", "im fine", "i am fine",
        "i'm okay", "im okay", "i am okay"
    }
    if q in greetings:
        return "Hi! What are you shopping for today?"
    if q in acks:
        return "No worries. Need anything else?"
    # Shipping inquiries
    if ("ship" in q or "shipping" in q) and ("canada" in q or "international" in q):
        return "International shipping availability is determined at the store. Please contact us directly for more information."
    # Default catch‑all
    return "Tell me the brand, product name, or skin concern and I'll pull real items we have."

def shopify_search_products(query, limit=5):
    url = f"https://{SHOPIFY_DOMAIN}/admin/api/2023-04/products.json?title={requests.utils.quote(query)}&limit={limit}"
    headers = {"X-Shopify-Access-Token": SHOPIFY_ADMIN_TOKEN}
    try:
        r = requests.get(url, headers=headers, timeout=5)
        r.raise_for_status()
        return r.json().get("products", [])
    except Exception as e:
        logger.error("Shopify search error: %s", e)
        return []


# Add typo correction for common mistakes before intent/FAQ checks
COMMON_TYPOS = {
    'uour': 'your',
    'whats': 'what is',
    'wher': 'where',
    'adress': 'address',
    'phne': 'phone',
    'contatc': 'contact',
    'numbr': 'number',
    'moisturiser': 'moisturizer',
    'lcoated': 'located',
    'lcoation': 'location',
    'loaction': 'location',
    'locaiton': 'location',
    # Order-related typos
    'oder': 'order',
    'oder?': 'order',
    'oderr': 'order',
    'odering': 'ordering',
    'odering': 'ordering',
    # Moisturizer typo/plural mappings
    'moisturizers': 'moisturizer',
    'moistuyrizers': 'moisturizer',
    'moistuyrizer': 'moisturizer',
    # Add more as needed
}

# Order intent detection regex
ORDER_INTENT_RX = re.compile(
    r"\b(how\s+(do\s+i|to)\s+(order|oder)|how\s+can\s+i\s+(order|oder)|place\s+an?\s+order|order\s+process|how\s+to\s+checkout)\b",
    re.IGNORECASE
)

def correct_typos(text):
    words = text.split()
    corrected = [COMMON_TYPOS.get(w, w) for w in words]
    return ' '.join(corrected)

NIGERIA_TZ = pytz.timezone('Africa/Lagos')
STORE_HOURS = {
    0: (8, 20),  # Monday: 8AM–8PM
    1: (8, 20),
    2: (8, 20),
    3: (8, 20),
    4: (8, 20),
    5: (8, 20),
    6: (13, 19), # Sunday: 1PM–7PM
}
# Set WhatsApp number for all WhatsApp links and replies
WHATSAPP_NUMBER = '2348189880899'
STORE_PHONE = "08189880899, 08037133704"  # Store phone numbers for direct calls, not WhatsApp
STORE_ADDRESS = "Tejuosho Ultra Modern Shopping Centre, Mosque Plaza, Yaba, Lagos, Nigeria"
GOOGLE_MAPS_LINK = "https://goo.gl/maps/your_store_map_link"  # Replace with your actual Google Maps link

# How to order info: (used in /ask order intent quick path)
HOW_TO_ORDER_TEXT = (
    "How to order\n"
    "Important Notice: Placing Orders with Mama Tega Cosmetics\n\n"
    "Please note, our online store only displays a fraction of our product lineup. Due to fluctuating foreign-exchange rates in Nigeria, we have temporarily suspended website checkout (as of December 2020). For the most accurate pricing and real-time availability, please contact us directly using any of the methods below:\n\n"
    "WhatsApp & Calls:\n+234 818 988 0899\n+234 803 713 3704\n\n"
    "Ogba Branch Line:\n+234 904 151 3922\n\n"
    "Instagram: @mamategacosmeticsandspa\nEmail: info@shopmamatega.com\n\n"
    "Store Locations\nMain Store – Tejuosho Ultramodern Market\nMosque Plaza, Yaba, Oju Elegba Road, Lagos\nStore Hours:\nMon–Sat: 8:00 AM – 8:00 PM\nSun: 1:00 PM – 7:00 PM\n\n"
    "Ogba Branch – Central Mall\nShop K002, Ground Floor, Ogba Central Mall\nBeside Sunday Market, Ogba, Lagos\nOgba Store Hours:\nMon–Fri: 10:00 AM – 5:00 PM\n\n"
    "Just tell me what you need and I can help you build a list before you contact us."
)

# S3 Configuration for chat logs
S3_BUCKET = os.getenv('S3_BUCKET', 'mamatega-chat-logs')
S3_REGION = os.getenv('S3_REGION', 'us-east-1')
AWS_ACCESS_KEY_ID = os.getenv('AWS_ACCESS_KEY_ID')
AWS_SECRET_ACCESS_KEY = os.getenv('AWS_SECRET_ACCESS_KEY')

# Centralized S3 client initialization
def init_s3_client():
    if AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY:
        try:
            return boto3.client(
                's3',
                aws_access_key_id=AWS_ACCESS_KEY_ID,
                aws_secret_access_key=AWS_SECRET_ACCESS_KEY
            )
        except Exception as e:
            logger.error(f"[S3] Failed to initialize client: {e}")
            return None
    logger.warning("[S3] Missing AWS credentials; S3 client not initialized.")
    return None

s3_client = init_s3_client()

def get_store_status():
    now = datetime.now(NIGERIA_TZ)
    weekday = now.weekday()
    open_hour, close_hour = STORE_HOURS[weekday]
    open_time = now.replace(hour=open_hour, minute=0, second=0, microsecond=0)
    close_time = now.replace(hour=close_hour, minute=0, second=0, microsecond=0)
    if open_time <= now < close_time:
        mins_left = int((close_time - now).total_seconds() // 60)
        return f"Yes, we're open! We close in {mins_left//60} hours and {mins_left%60} minutes (today at {close_hour}:00)."
    else:
        # Find next opening time
        for i in range(1, 8):
            next_day = (weekday + i) % 7
            next_open_hour, _ = STORE_HOURS[next_day]
            next_open = now + timedelta(days=i)
            next_open = next_open.replace(hour=next_open_hour, minute=0, second=0, microsecond=0)
            if next_open > now:
                break
        hours_until = int((next_open - now).total_seconds() // 3600)
        return f"No, we're closed right now. We'll open again in about {hours_until} hours (at {next_open_hour}:00 on {next_open.strftime('%A')})."

def extract_product_name(user_q):
    m = re.search(r'ingredients.*?([A-Za-z0-9\- ]+)', user_q, re.IGNORECASE)
    if m:
        return m.group(1).strip()
    return None

def find_product_by_name(name):
    name = name.lower()
    for p in products:
        if name in p['title'].lower():
            return p
    return None

def get_product_ingredients(product):
    return product.get('ingredients', '')

# Category-aware search to prioritize products by category
# Move category_map to module scope so it can be used for intent detection
category_map = {
    'soap': 'Body Soap', 'soaps': 'Body Soap',
    'body soap': 'Body Soap',
    'moisturizer': 'Moisturizer', 'moisturizers': 'Moisturizer',
    'body lotion': 'Body Lotion', 'lotion': 'Body Lotion', 'lotions': 'Body Lotion',
    'body wash': 'Body Wash', 'body washes': 'Body Wash', 'body wahs': 'Body Wash',
    'cleanser': 'Cleanser', 'cleansers': 'Cleanser',
    'serum': 'Serum', 'serums': 'Serum',
    'scrub': 'Scrub', 'scrubs': 'Scrub',
    'face wash': 'Face Wash', 'facewash': 'Face Wash',
    'toner': 'Toner', 'toners': 'Toner',
    'face cream': 'Face Cream', 'creams': 'Face Cream', 'cream': 'Face Cream',
    'shower gel': 'Shower Gel', 'shower gels': 'Shower Gel',
    'perfume': 'Perfume', 'perfumes': 'Perfume',
    'body milk': 'Body Milk',
    'body mist': 'Body Mist',
    'body spray': 'Body Spray',
    'body oil': 'Body Oil',
    'face mask': 'Face Mask', 'mask': 'Face Mask', 'masks': 'Face Mask',
    'hair cream': 'Hair Cream', 'hair creams': 'Hair Cream',
    'eye liner': 'Eye Liner', 'eyeliner': 'Eye Liner',
    'eye shadow': 'Eye Shadow', 'eyeshadow': 'Eye Shadow',
    'lip balm': 'Lip Balm', 'lip balms': 'Lip Balm',
    'lip gloss': 'Lip Gloss', 'lipgloss': 'Lip Gloss',
    'lip stick': 'Lip Stick', 'lipstick': 'Lip Stick',
    'powder': 'Powder', 'foundation': 'Foundation',
    'treatment': 'Treatment', 'treatments': 'Treatment',
    'deodorant': 'Deodorant', 'deodorants': 'Deodorant',
    'after shave': 'After Shave',
    'bath salt': 'Bath Salt', 'bath salts': 'Bath Salt',
    'body wash': 'Body Wash',
    'face oil': 'Face Oil',
    'face powder': 'Face Powder',
    'face primer': 'Face Primer',
    'face soap': 'Face Soap',
    'face wipes': 'Face Wipes',
    'hand care': 'Hand Care',
    'hand soap': 'Hand Soap',
    'nail polish': 'Nail Polish', 'nail polishes': 'Nail Polish',
    'shampoo': 'Shampoo', 'conditioner': 'Conditioner',
    'body cream': 'Body Cream',
    'body powder': 'Body Powder',
    'body shampoo': 'Body Shampoo',
    'body oil': 'Body Oil',
    'eye cream': 'Eye Cream',
    'eye pencil': 'Eye Pencil',
    'eye primer': 'Eye Primer',
    'eye shadow base': 'Eye Shadow Base',
    'eye lashes': 'Eye Lashes',
    'brow gel': 'Brow Gel',
    'brow filler': 'Brow Filler',
    'brow palette': 'Brow Palette',
    'brow perfecter': 'Brow Perfecter',
    'contour': 'Contour',
    'highlighter': 'Highlighter',
    'mascara': 'Mascara',
    'setting spray': 'Setting Spray',
    'setting powder': 'Setting Powder',
    'sun screen': 'Sun Screen',
    'roll on': 'Roll On',
    'roll-on': 'Roll On',
    'treatment': 'Treatment',
    'toner': 'Toner',
    'face buffer': 'face buffer',
    # Add more as needed from unique CSV categories
}

def category_aware_search(query: str, k=5, brand=None, category=None):
    """
    Performs a category-aware search.

    1.  Identify category keywords in the query (e.g., 'soap').
    2.  Filter products by that category and score them highest.
    3.  If a brand is detected, filter by BOTH brand and category.
    4.  For generic category queries, prioritize top-selling brands.
    5.  Return the top-k results.
    """
    query_lc = query.lower()
    results = []
    global category_map

    # Try to extract the category from the query
    matched_category = None
    for keyword, category in category_map.items():
        if keyword in query_lc:
            matched_category = category
            break
    if not matched_category:
        return []

    # List of top-selling brands (lowercase)
    top_brands = ["simple", "nivea", "olay", "cetaphil", "cerave", "cosrx", "neutrogena", "aveeno", "e45", "pond's", "vaseline"]

    # Try to extract a brand from the query
    matched_brand = None
    for brand in top_brands:
        if brand in query_lc:
            matched_brand = brand
            break

    # Filter logic - improved brand matching
    if matched_brand:
        # Filter by BOTH category and brand - check both vendor and brand fields
        filtered = [p for p in products 
                   if (p.get("category", "").lower() == matched_category.lower() or matched_category.lower() in p.get("category", "").lower())
                   and (matched_brand.lower() in p.get("vendor", "").lower() or matched_brand.lower() in p.get("brand", "").lower())]
        
        # If no category match but brand match, just filter by brand
        if not filtered:
            filtered = [p for p in products 
                       if matched_brand.lower() in p.get("vendor", "").lower() or matched_brand.lower() in p.get("brand", "").lower()]
        
        random.shuffle(filtered)
        return filtered[:k]
    else:
        # Prioritize products from top brands for generic category queries
        prioritized = [p for p in products 
                      if (p.get("category", "").lower() == matched_category.lower() or matched_category.lower() in p.get("category", "").lower())
                      and any(brand in p.get("vendor", "").lower() or brand in p.get("brand", "").lower() for brand in top_brands)]
        random.shuffle(prioritized)
        if len(prioritized) < k:
            # Fill with other brands if not enough
            others = [p for p in products 
                     if (p.get("category", "").lower() == matched_category.lower() or matched_category.lower() in p.get("category", "").lower())
                     and not any(brand in p.get("vendor", "").lower() or brand in p.get("brand", "").lower() for brand in top_brands)]
            random.shuffle(others)
            prioritized += others[:(k-len(prioritized))]
        return prioritized[:k]

VAGUE_INPUTS = ["smh", "lol", "hmm", "idk", "???", "what", "help", "eh", "umm", "uh", "huh"]

LAST_USER_MESSAGE_TIME = {}
GREETINGS = [
    "Hi!",
    "Welcome back!",
    "Nice to see you again!"
]

def strip_brand(title):
    return re.sub(r'^MamaTega\s+', '', title, flags=re.IGNORECASE)

# Helper: Clean AI reply by removing numbering, bullets, and repeated greetings
def clean_customer_response(response: str) -> str:
    """
    Clean customer-facing responses by removing MamaTega branding and ensuring natural language.
    """
    if not response:
        return response
    
    # Remove MamaTega branding variations
    response = re.sub(r'\bMamaTega\s+', '', response, flags=re.IGNORECASE)
    response = re.sub(r'\bMamatega\s+', '', response, flags=re.IGNORECASE)
    response = re.sub(r'\bmamatega\s+', '', response, flags=re.IGNORECASE)
    
    # Clean up any double spaces or awkward phrasing that might result
    response = re.sub(r'\s+', ' ', response)
    response = response.strip()
    
    return response

def clean_ai_reply(reply: str, is_first_message: bool = False):
    """
    Post-process AI-generated reply:
    - Remove lines that are just bullets.
    - Strip leading bullets (but not numbering).
    - Remove repeated greetings if not the first message.
    - Remove MamaTega branding from customer responses.
    """
    lines = reply.split('\n')
    cleaned_lines = []
    
    for line in lines:
        # Skip lines that are just bullets or dashes
        if re.match(r'^[•\-*]+\s*$', line.strip()):
            continue
        
        # Remove leading bullets but keep numbering
        line = re.sub(r'^[•\-*]\s*', '', line)
        
        # Skip repeated greetings if not first message
        if not is_first_message and any(greeting in line.lower() for greeting in GREETINGS):
            continue
            
        cleaned_lines.append(line)
    
    cleaned_reply = '\n'.join(cleaned_lines).strip()
    
    # Clean MamaTega branding from the final response
    return clean_customer_response(cleaned_reply)

def generate_cart_id():
    """Generate a unique cart ID"""
    global cart_counter
    cart_id = f"CART{cart_counter:06d}"
    cart_counter += 1
    return cart_id

def create_cart_page(cart_items, user_info=None):
    """Create a cart page with items and return cart ID"""
    cart_id = generate_cart_id()
    
    # Calculate total
    total_price = sum(item.get('final_price', 0) for item in cart_items)
    
    cart_data = {
        'id': cart_id,
        'items': cart_items,
        'total_price': total_price,
        'created_at': datetime.now(timezone.utc).isoformat(),
        'updated_at': datetime.now(timezone.utc).isoformat(),
        'user_info': user_info or {},
        'item_count': len(cart_items),
        'never_expires': True,  # Cart pages never expire
        'persistent': True      # Links are persistent
    }
    
    user_carts[cart_id] = cart_data
    
    # Save to persistent storage
    save_carts_to_storage()
    
    return cart_id





# Helper: List up to n products for a brand (by vendor or title match)
def list_products_for_brand(brand: str, n: int = 5):
    """Return up to n products whose vendor or title contains the brand string."""
    if not brand:
        return []
    b = brand.lower()
    matches = []
    for p in products:
        vendor = (p.get("vendor", "") or p.get("brand", "")).lower()
        title = p.get("title", "").lower()
        tags_field = p.get("tags", [])
        tags = (" ".join(tags_field) if isinstance(tags_field, list) else tags_field).lower()
        body = (p.get("body_html") or p.get("description") or "").lower()
        if any(b in field for field in [vendor, title, tags, body]):
            matches.append(p)
    matches = _dedupe_by_title(matches)
    random.shuffle(matches)
    return matches[:n]

# Fallback: find products whose title or vendor contains q (case-insensitive), or fuzzy match titles
def find_products_by_text(q: str, limit: int = 5):
    """Fallback: find products whose title or vendor contains q (case-insensitive), or fuzzy match titles."""
    if not q:
        return []
    ql = q.lower().strip()
    # direct contains search
    direct = [p for p in products if ql in p.get("title", "").lower() or ql in (p.get("vendor", "") or "").lower()]
    if direct:
        direct = _dedupe_by_title(direct)
        random.shuffle(direct)
        return direct[:limit]
    # fuzzy on titles if direct failed
    titles_lower = [p.get("title", "").lower() for p in products]
    close_titles = difflib.get_close_matches(ql, titles_lower, n=min(limit * 3, 30), cutoff=0.55)
    fuzzy = [p for p in products if p.get("title", "").lower() in close_titles]
    fuzzy = _dedupe_by_title(fuzzy)
    random.shuffle(fuzzy)
    return fuzzy[:limit]

# Helper: Remove duplicate products by case-insensitive title, preserving order
def _dedupe_by_title(prod_list):
    """Remove duplicate products by case‑insensitive title, preserving order."""
    seen = set()
    out = []
    for p in (prod_list or []):
        t = (p.get("title", "") or "").lower()
        if t and t not in seen:
            seen.add(t)
            out.append(p)
    return out

def _is_baby_followup(text: str) -> bool:
    """Detect ultra-short clarifiers like 'for babies?' that should refine the previous query."""
    return bool(re.fullmatch(r"(for )?(baby|babies|kid|kids|child|children|infants?)\??", text.strip().lower()))

@app.route("/ask", methods=["POST"])
def ask():
    try:
        delay = random.uniform(1.0, 2.0)
        time.sleep(delay)
        data = request.get_json(force=True)
        user_q = data.get("prompt", "").strip()
        raw_user_q = user_q

        # Ensure session_id is initialized before use (move up before quick soap fallback)
        session_id = (
            data.get("session_id")
            or request.cookies.get("session_id")
            or request.headers.get("X-Session-Id")
            or "default"
        )
        # Ensure per-session state dict exists early
        session_state = chat_histories.setdefault(session_id, {})
        always_use_gpt = bool(data.get("force_gpt", False))

        # --- Follow-up questions about previous results ---
        follow_up_keywords = ['which', 'what', 'best', 'recommend', 'better', 'good for', 'suitable for', 'any from', 'do you have', 'from']
        previous_results = last_results.get(session_id, [])
        if previous_results and any(keyword in user_q.lower() for keyword in follow_up_keywords):
            # Check if user is asking for a specific brand from previous results
            brand_query = None
            for brand in ['cerave', 'olay', 'nivea', 'neutrogena', 'simple', 'cetaphil', 'aveeno', 'cosrx']:
                if brand in user_q.lower():
                    brand_query = brand
                    break
            
            if brand_query:
                # Filter previous results by the requested brand
                brand_products = [p for p in previous_results if brand_query.lower() in p.get('vendor', '').lower()]
                if brand_products:
                    # Create markdown links for product titles
                    product_titles = [mk_link(p) for p in brand_products]
                    answer = f"Yes! From the products I just showed you, here are the {brand_query.title()} options:\n{format_numbered_list(product_titles)}"
                    return jsonify({
                        "answer": answer,
                        "products": brand_products,
                        "source": "brand_filter_followup"
                    })
                # Shuffle and limit results
                random.shuffle(brand_products)
                brand_products = brand_products[:8]
                last_results[session_id] = brand_products
                
                # Create markdown links for product titles
                product_titles = [mk_link(p) for p in brand_products]
                answer = f"I found some {(brand_query or 'these').title()} products you might like:\n{format_numbered_list(product_titles)}"
                # Clean any MamaTega branding from the response
                answer = clean_customer_response(answer)
                
                return jsonify({
                    "answer": answer,
                    "products": [
                        {
                            "title": p.get("title", ""),
                            "handle": p.get("handle", ""),
                            "price": p.get("price", "Contact for price"),
                            "vendor": p.get("vendor", p.get("brand", "")),
                            "category": p.get("category", ""),
                            "url": f"https://{SHOPIFY_DOMAIN}/products/{p.get('handle','')}"
                        }
                        for p in brand_products
                    ],
                    "source": "brand_specific_search"
                })
            else:
                return jsonify({
                    "answer": f"I don't currently have {(brand_query or 'that brand').title()} products in stock, but I can help you find similar products from other trusted brands. What type of product are you looking for?",
                    "products": [],
                    "source": "brand_not_found"
                })
        
        # --- Brand validity guard for session_state["last_brand_hit"] ---
        valid_brands = set(
            p.get('Brand', p.get('brand', '')).lower() for p in product_csv_rows
        )
        last_brand = session_state.get("last_brand_hit") or ""
        if last_brand.lower() not in valid_brands:
            session_state["last_brand_hit"] = None
        if not always_use_gpt:
            # Guard: ignore empty or punctuation-only prompts
            if not user_q or not user_q.translate(PUNCT_XLATE).strip():
                return jsonify({
                    "answer": "Could you clarify a bit so I know how to help?",
                    "source": "empty_query"
                })
            history = data.get("history", [])  # Expecting an array of {role, content, time}
            meta = {}
            
            logger.info(f"USER PROMPT: {user_q}")

            prev_brand = last_brand_hit.get(session_id)
            prev_product = last_product_hit.get(session_id)

            # --- User message logging ---
            # Log user message BEFORE processing
            log_chat_to_csv(
                session_id=session_id,
                message_type="user",
                message_text=raw_user_q
            )

            # --- Affirmative follow-up ("yes", "show me", digits) using last match ---
            if is_affirmative_or_number(user_q):
                # Numeric selection from previous list
                # 1) Direct numeric selection from previous list
                if user_q.isdigit() and session_id in last_results:
                    idx = int(user_q) - 1
                    prods = last_results[session_id]
                    if 0 <= idx < len(prods):
                        sel = prods[idx]
                        # Store selected product in session state for follow-up queries (e.g., dark skin suitability)
                        session_state['last_selected_product'] = sel
                        raw_desc = sel.get('body_html') or sel.get('description') or _generate_placeholder_description(sel)
                        # Clean description as before
                        cleaned = raw_desc.replace('<br>', '\n').replace('<br/>', '\n').replace('<br />', '\n')
                        cleaned = re.sub(r'<[^>]+>', '', cleaned)
                        # Split into sentences on period and space
                        sentences = re.split(r'\.\s+', cleaned)
                        short_desc = '. '.join(sentences[:2]) + ('.' if len(sentences) > 2 else '')
                        return jsonify({
                            "answer": f"Great choice! Here’s more about {sel['title']}: {short_desc}",
                            "products": [sel],
                            "source": "selection_detail"
                        })
                # 2) Plain affirmative ("yes", "okay") – pick the FIRST item from last_results if available
                elif session_id in last_results and last_results[session_id]:
                    sel = last_results[session_id][0]
                    session_state['last_selected_product'] = sel
                    raw_desc = sel.get('body_html') or sel.get('description') or _generate_placeholder_description(sel)
                    cleaned = re.sub(r'<[^>]+>', '', re.sub(r'<br\s*/?>', '\n', raw_desc))
                    sentences = re.split(r'\.\s+', cleaned)
                    short_desc = '. '.join(sentences[:2]) + ('.' if len(sentences) > 2 else '')
                    return jsonify({
                        "answer": f"Great choice! Here’s more about {sel['title']}: {short_desc}",
                        "products": [sel],
                        "source": "affirmative_default_first"
                    })

                logger.info(f"[FOLLOW-UP DETECTED] Attempting to use last known brand and category")
                last_cat = session_state.get("last_category")
                last_brand = session_state.get("last_brand")
                if prev_brand:
                    prods = list_products_for_brand(prev_brand, n=5)
                    if not prods:
                        # fallback to local text search
                        prods = find_products_by_text(prev_brand, limit=5)
                    if not prods:
                        # fallback to Shopify API search
                        shopify_prods = shopify_search_products(prev_brand, limit=5)
                        prods = shopify_prods
                    prods = _dedupe_by_title(prods)
                    if prods:
                        titles = format_numbered_list([p.get("title", "") for p in prods])
                        raw_bot_text = f"Here are some {prev_brand.title()} items:\n{titles}\nWhich one do you want?"
                        scrubbed = scrub_brands(raw_bot_text)
                        log_chat_to_csv(
                            session_id=session_id,
                            message_type="bot",
                            message_text=raw_bot_text
                        )
                        return jsonify({
                            "answer": scrubbed,
                            "products": [
                                {
                                    "title": p.get("title",""),
                                    "handle": p.get("handle",""),
                                    "price": p.get("price"),
                                    "vendor": p.get("vendor",""),
                                    "url": f"https://{SHOPIFY_DOMAIN}/products/{p.get('handle','')}"
                                }
                                for p in prods
                            ],
                            "source": "affirm_followup_brand"
                        })
                if prev_product:
                    prods = find_products_by_text(prev_product, limit=5)
                    prods = _dedupe_by_title(prods)
                    if prods:
                        titles = format_numbered_list([p.get("title", "") for p in prods])
                        raw_bot_text = f"These are the {prev_product} items I found:\n{titles}\nWant one of these?"
                        scrubbed = scrub_brands(raw_bot_text)
                        log_chat_to_csv(
                            session_id=session_id,
                            message_type="bot",
                            message_text=raw_bot_text
                        )
                        return jsonify({
                            "answer": scrubbed,
                            "products": [
                                {
                                    "title": p.get("title",""),
                                    "handle": p.get("handle",""),
                                    "price": p.get("price"),
                                    "vendor": p.get("vendor",""),
                                    "url": f"https://{SHOPIFY_DOMAIN}/products/{p.get('handle','')}"
                                }
                                for p in prods
                            ],
                            "source": "affirm_followup_product"
                        })
                raw_bot_text = f"Sorry, I couldn't find any items for {prev_brand or prev_product}. Could you specify by brand, product name, or concern?"
                scrubbed = scrub_brands(raw_bot_text)
                log_chat_to_csv(
                    session_id=session_id,
                    message_type="bot",
                    message_text=raw_bot_text
                )
                return jsonify({"answer": scrubbed, "source": "affirm_followup_none"})

            # Numeric reference in context (e.g., "is no 4 good for dark skin")
            num_match = re.search(r'\bno\s*(\d+)\b', user_q, re.IGNORECASE) or re.search(r'\b(\d+)\b', user_q)
            if num_match and session_id in last_results:
                idx = int(num_match.group(1)) - 1
                prods = last_results.get(session_id, [])
                if 0 <= idx < len(prods):
                    sel = prods[idx]
                    session_state['last_selected_product'] = sel
                    # Return detail immediately when user requests "tell me about no X"
                    description = sel.get('body_html') or sel.get('description') or _generate_placeholder_description(sel)
                    description = re.sub(r'<br\s*/?>', '\n', description)
                    description = re.sub(r'<[^>]+>', '', description)
                    return jsonify({
                        "answer": f"Great choice! Here’s more about {sel['title']}: {description}",
                        "products": [sel],
                        "source": "selection_detail"
                    })

            # Skin tone suitability quick path
            if re.search(r"(good|work) for dark skin", user_q, re.IGNORECASE):
                last_sel = session_state.get('last_selected_product')
                if last_sel:
                    return jsonify({"answer": f"Yes, {last_sel['title']} is suitable for all skin types, including dark skin.", "products": [last_sel], "source": "skin_tone_suitability"})

            # Similar-products quick path
            if re.search(r"\b(similar to this|more like this)\b", user_q, re.IGNORECASE):
                last_sel = session_state.get('last_selected_product')
                if last_sel:
                    # find similar items by semantic search
                    similar_products = category_aware_search(last_sel['title'], k=6)
                    # exclude the selected product itself
                    similar_products = [p for p in similar_products if p['title'] != last_sel['title']][:5]
                    titles = format_numbered_list([p['title'] for p in similar_products])
                    last_results[session_id] = similar_products
                    return jsonify({
                        "answer": f"Here are some products similar to {last_sel['title']}:\n{titles}\nWhich one interests you?",
                        "products": [
                            {"title": p.get("title",""), "handle": p.get("handle",""), "price": p.get("price"), "vendor": p.get("vendor","")} 
                            for p in similar_products
                        ],
                        "source": "similar_products_quickpath"
                    })
            # ---- Store location/address quick path ----
            lc_q = user_q.lower()
            location_intent = (
                ("where" in lc_q and ("locat" in lc_q or "address" in lc_q or "store" in lc_q))
                or re.search(r"\b(where\s+are\s+you\s+loc[a-z]*?(?:ted|tion)?|where\s+is\s+your\s+store|store\s+address|what\s+is\s+your\s+address|location)\b", user_q, re.IGNORECASE)
            )
            if location_intent:
                answer = f"We're at {STORE_ADDRESS} in Yaba, Lagos. {get_store_status()}"
                raw_bot_text = answer
                scrubbed = scrub_brands(raw_bot_text)
                log_chat_to_csv(
                    session_id=session_id,
                    message_type="bot",
                    message_text=raw_bot_text
                )
                return jsonify({"answer": scrubbed, "source": "store_location"})

            # ---- Pickup / directions quick path ----
            if re.search(r"\b(pick[\s\-]?up|collection|collect)\b", lc_q):
                answer = (
                    f"For in‑store pickup, please visit our Yaba store at {STORE_ADDRESS}. "
                    f"{get_store_status()} "
                    "Just send us a WhatsApp message about 10 minutes before you arrive so we can have your items ready. "
                    "When you reach Mosque Plaza, ask for MamaTega Cosmetics – we’re on the ground floor. "
                    "Need anything else?"
                )
                raw_bot_text = answer
                scrubbed = scrub_brands(raw_bot_text)
                log_chat_to_csv(
                    session_id=session_id,
                    message_type="bot",
                    message_text=raw_bot_text
                )
                return jsonify({"answer": scrubbed, "source": "pickup_info"})

            # ---- Ordering / how to order quick path ----
            if ORDER_INTENT_RX.search(lc_q):
                answer = HOW_TO_ORDER_TEXT
                logger.info(f"RESPONSE TO FRONTEND: {answer}")
                raw_bot_text = answer
                scrubbed = scrub_brands(raw_bot_text)
                log_chat_to_csv(
                    session_id=session_id,
                    message_type="bot",
                    message_text=raw_bot_text
                )
                return jsonify({"answer": scrubbed, "source": "order_info"})

            # ---- Branch/location variants quick path (e.g., "ogba branch?") ----
            if re.search(r"\bogba\b", lc_q):
                # Treat very short queries like "ogba branch?" or anything mentioning branch/store/location
                if ("branch" in lc_q) or ("store" in lc_q) or ("location" in lc_q) or len(lc_q.split()) <= 3:
                    answer = (
                        f"We only have our Yaba store at {STORE_ADDRESS}. We don’t have an Ogba branch yet, but we can deliver to Ogba or anywhere nationwide. Need delivery or pickup info?"
                    )
                    raw_bot_text = answer
                    scrubbed = scrub_brands(raw_bot_text)
                    log_chat_to_csv(
                        session_id=session_id,
                        message_type="bot",
                        message_text=raw_bot_text
                    )
                    return jsonify({"answer": scrubbed, "source": "branch_query"})

            # ---- Baby/Kids quick path & follow-up fixer ----
            if _is_baby_followup(user_q) or (re.search(r"\b(baby|babies|kids|children|infant)\b", user_q, re.IGNORECASE) and "do you sell" not in user_q.lower() and "carry" not in user_q.lower()):
                # Try to find baby-related products (optionally combine with last semantic intent later)
                baby_products = [p for p in products if "baby" in p.get("title", "").lower()][:5]
                baby_products = _dedupe_by_title(baby_products)
                if not baby_products:
                    # semantic fallback
                    baby_products = category_aware_search("baby soap", k=5)
                    baby_products = _dedupe_by_title(baby_products)
                if baby_products:
                    titles = format_numbered_list([p.get("title", "") for p in baby_products])
                    raw_bot_text = f"Yes, we have items for babies. Here are a few:\n{titles}\nAnything specific you need?"
                    scrubbed = scrub_brands(raw_bot_text)
                    log_chat_to_csv(
                        session_id=session_id,
                        message_type="bot",
                        message_text=raw_bot_text
                    )
                    return jsonify({
                        "answer": scrubbed,
                        "products": [
                            {
                                "title": p.get("title", ""),
                                "handle": p.get("handle", ""),
                                "price": p.get("price"),
                                "vendor": p.get("vendor", ""),
                                "url": f"https://{SHOPIFY_DOMAIN}/products/{p.get('handle','')}"
                            } for p in baby_products
                        ],
                        "source": "baby_followup"
                    })
                else:
                    raw_bot_text = "We do stock baby items, but I'm not finding any under that exact wording. Can you name a product or concern (e.g. baby soap, baby lotion)?"
                    scrubbed = scrub_brands(raw_bot_text)
                    log_chat_to_csv(
                        session_id=session_id,
                        message_type="bot",
                        message_text=raw_bot_text
                    )
                    return jsonify({
                        "answer": scrubbed,
                        "products": [],
                        "source": "baby_followup_empty"
                    })

            # Early bypass: generic greeting/acknowledgement phrases
            generic_phrases = [
                'how can i help', 'how may i help', 'hello', 'hi', 'hey', 'what can i do',
                'how can i assist', 'how may i assist', 'good morning', 'good afternoon',
                'good evening', 'welcome'
            ]
            normalized_query = user_q.strip().lower()
            DEFAULT_GREETING = "Hi! How can I help you with skincare or beauty products today?"
            if any(re.search(rf"\b{re.escape(greet)}\b", normalized_query) for greet in generic_phrases):
                raw_bot_text = DEFAULT_GREETING
                scrubbed = scrub_brands(raw_bot_text)
                log_chat_to_csv(
                    session_id=session_id,
                    message_type="bot",
                    message_text=raw_bot_text
                )
                return jsonify({
                    "answer": scrubbed,
                    "products": [],
                    "source": "greeting_bypass"
                })

        # --- GPT-4 API call block (runs unconditionally now) ---
        # Check for general product intent before trying brand matching
        logger.info(f"[PRODUCT_PATH] Entered product intent for query: '{user_q}'")
        # --- Improved brand recognition logic ---
        brand_list_local = list(known_brands)
        query = user_q
        logger.info(f"[DEBUG] User query: {query}")
        _product_process_steps = [f"Raw: '{query}'"]
        normalized_query = query.strip().lower()
        _product_process_steps.append(f"Normalized: '{normalized_query}'")
        logger.info(f"[DEBUG] Normalized query: {normalized_query}")
        logger.info(f"[DEBUG] Total brands loaded: {len(brand_list_local)}")
        norm_query = normalize(query.translate(PUNCT_XLATE))
        normalized_brands_local = [normalize(b) for b in brand_list_local]

        matched_brand = None

        # Quick brand-products listing from CSV when user asks to list products
        if matched_brand and re.search(r'\b(?:list|show|get)\b.*\b(products|items)\b', user_q.lower()):
            # Pull matching product names from CSV rows
            prod_names = filter_products_csv(brand=matched_brand)
            # Shuffle so it varies each time
            random.shuffle(prod_names)
            sample = prod_names[:5]
            titles = "\n".join(f"- {name}" for name in sample)
            raw_bot_text = f"Here are some {matched_brand.title()} products we carry:\n{titles}"
            return jsonify({"answer": raw_bot_text, "source": "brand_product_list"})

        # ---- SPECIAL CASE: Olay soap/soaps quick path ----
        if "olay" in normalized_query and "soap" in normalized_query:
            return jsonify({
                "answer": (
                    "Yes, we carry Olay soaps. Are you looking for bar or liquid? "
                    "And is it for face, body, or baby care?"
                ),
                "products": [],
                "source": "brand_soap_quickpath"
            })

        # ---- SPECIAL CASE: Cetaphil soap quickpath ----
        if "cetaphil" in normalized_query and "soap" in normalized_query:
            logger.info("[PRODUCT_PATH] Special Cetaphil soap quickpath used")
            # Filter products by brand 'Cetaphil' and category 'soap'
            cetaphil_products = filter_by_brand_and_category(products, brand="Cetaphil", category="soap")
            cetaphil_products = _dedupe_by_title(cetaphil_products)
            random.shuffle(cetaphil_products)
            # Fallback to generic soap list if no Cetaphil soaps found
            if not cetaphil_products:
                soap_products = [
                    p for p in products
                    if "soap" in p.get("title", "").lower()
                    or (isinstance(p.get("tags"), list) and "soap" in " ".join(p.get("tags")).lower())
                    or (isinstance(p.get("tags"), str) and "soap" in p.get("tags").lower())
                ]
                soap_products = _dedupe_by_title(soap_products)
                random.shuffle(soap_products)
                last_results[session_id] = soap_products
                display = soap_products[:5]
                titles = format_numbered_list([p.get("title", "") for p in display])
                return jsonify({
                    "answer": "Here are some soap options:",
                    "products": [
                        {
                            "title": p.get("title", ""),
                            "handle": p.get("handle", ""),
                            "price": p.get("price"),
                            "vendor": p.get("vendor", ""),
                            "url": f"https://{SHOPIFY_DOMAIN}/products/{p.get('handle','')}"
                        }
                        for p in display
                    ],
                    "source": "category_soap_dynamic"
                })
            last_results[session_id] = cetaphil_products
            display = cetaphil_products[:5]
            titles = format_numbered_list([
                f"[{p.get('title', '')}](https://{SHOPIFY_DOMAIN}/products/{p.get('handle', '')})"
                for p in display
            ])
            return jsonify({
                "answer": f"Here are some Cetaphil soap options:\n{titles}",
                "products": [
                    {
                        "title": p.get("title", ""),
                        "handle": p.get("handle", ""),
                        "price": p.get("price"),
                        "vendor": p.get("vendor", ""),
                        "url": f"https://{SHOPIFY_DOMAIN}/products/{p.get('handle','')}"
                    }
                    for p in display
                ],
                "source": "special_cetaphil_soap_quickpath"
            })

        # ── SPECIAL RICE SOAP QUICK PATH ──────────────────────────────────
        if "rice" in normalized_query and "soap" in normalized_query:
            logger.info("[PRODUCT_PATH] Special rice soap quickpath used")
            # Filter soap products containing 'rice'
            rice_soap_products = [
                p for p in products
                if "soap" in p.get("title", "").lower()
                and "rice" in p.get("title", "").lower()
            ]
            rice_soap_products = _dedupe_by_title(rice_soap_products)
            random.shuffle(rice_soap_products)
            last_results[session_id] = rice_soap_products
            display = rice_soap_products[:5]
            titles = format_numbered_list([f"[{p.get('title', '')}](https://{SHOPIFY_DOMAIN}/products/{p.get('handle', '')})" for p in display])
            return jsonify({
                "answer": f"Here are some rice soap options:\n{titles}",
                "products": [
                    {
                        "title": p.get("title",""),
                        "handle": p.get("handle",""),
                        "price": p.get("price"),
                        "vendor": p.get("vendor",""),
                        "url": f"https://{SHOPIFY_DOMAIN}/products/{p.get('handle','')}"
                    }
                    for p in display
                ],
                "source": "special_rice_soap_quickpath"
            })

        # ── SPECIAL AUNT JACKIE QUICK PATH ────────────────────────────────
        if normalized_query in ("aunt jackie", "aunt jackie products"):
            logger.info("[PRODUCT_PATH] Special Aunt Jackie quickpath used")
            products_list = list_products_for_brand("Aunt Jackie", n=10)
            random.shuffle(products_list)
            display = products_list[:10]
            titles = format_numbered_list([f"[{p.get('title', '')}](https://{SHOPIFY_DOMAIN}/products/{p.get('handle', '')})" for p in display])
            last_results[session_id] = display
            return jsonify({
                "answer": f"Here are some Aunt Jackie products available at our store:\n{titles}\nLet me know which one you'd like more info on!",
                "products": [
                    {
                        "title": p["title"],
                        "handle": p.get("handle",""),
                        "price": p.get("price"),
                        "vendor": p.get("vendor",""),
                        "url": f"https://{SHOPIFY_DOMAIN}/products/{p.get('handle','')}"
                    }
                    for p in display
                ],
                "source": "special_aunt_jackie_quickpath"
            })

        # ── COSRX CREAM QUICK PATH ────────────────────────────────
        if re.search(r"\bcosrx\b", normalized_query) and re.search(r"\bcream\b", normalized_query):
            logger.info("[PRODUCT_PATH] Cosrx cream quickpath used")
            cosrx_creams = [
                p for p in products
                if "cosrx" in (p.get("vendor", "") or "").lower() or "cosrx" in p.get("brand", "").lower()
            ]
            # Further filter by cream keywords
            cream_kw = ["cream", "lotion", "moisturizer", "moisturiser"]
            cosrx_creams = [p for p in cosrx_creams if any(k in p.get("title", "").lower() for k in cream_kw) or any(k in (p.get("category", "") or "").lower() for k in cream_kw)]
            cosrx_creams = _dedupe_by_title(cosrx_creams)
            if cosrx_creams:
                display = cosrx_creams[:5]
                last_results[session_id] = display
                titles = format_numbered_list([p.get("title", "") for p in display])
                return jsonify({
                    "answer": f"Here are some COSRX creams we carry:\n{titles}\nLet me know which one you’d like more info on!",
                    "products": [
                        {
                            "title": p.get("title", ""),
                            "handle": p.get("handle", ""),
                            "price": p.get("price"),
                            "vendor": p.get("vendor", ""),
                            "url": f"https://{SHOPIFY_DOMAIN}/products/{p.get('handle', '')}"
                        }
                        for p in display
                    ],
                    "source": "special_cosrx_cream_quickpath"
                })
                # ── BRAND RECOMMENDATION QUICK PATH ───────────────────────────
        if re.search(r"\b(what|which)\s+brands?\s+(do\s+you\s+)?recommend\b", normalized_query):
            logger.info("[INFO] Brand recommendation quickpath used")
            rec_brands = ["CeraVe", "COSRX", "Neutrogena", "The Ordinary", "Olay", "La Roche-Posay", "Nivea", "Black Opal"]
            answer = "Here are some popular, well-reviewed brands our customers love:\n- " + "\n- ".join(rec_brands) + "\nLet me know if you’d like products from any of these brands."
            return jsonify({
                "answer": answer,
                "products": [],
                "source": "brand_recommendation_quickpath"
            })

        # ── SPECIAL MEN PRODUCTS QUICK PATH ────────────────────────────────
        if re.search(r"\bmen(?:'s)?\b", normalized_query):
            logger.info("[PRODUCT_PATH] Special 'men' quickpath used")
            men_products = [
                p for p in products
                if "men" in (p.get("tags", "") or "").lower()
                   or "men" in (p.get("category", "") or "").lower()
                   or "men" in p.get("title", "").lower()
                   or "men" in (p.get("vendor", "") or "").lower()
            ]
            men_products = _dedupe_by_title(men_products)
            if men_products:
                random.shuffle(men_products)
                display = men_products[:5]
                last_results[session_id] = display
                titles = format_numbered_list([p.get("title", "") for p in display])
                return jsonify({
                    "answer": f"Here are some products for men:\n{titles}",
                    "products": [
                        {
                            "title": p.get("title", ""),
                            "handle": p.get("handle", ""),
                            "price": p.get("price"),
                            "vendor": p.get("vendor", ""),
                            "url": f"https://{SHOPIFY_DOMAIN}/products/{p.get('handle', '')}"
                        }
                        for p in display
                    ],
                    "source": "special_men_quickpath"
                })
            # If no men-specific products found, fall through to other logic without early return

            # ── BEST SOAPS FOR DRY SKIN GPT REASONING QUICK PATH ─────────────────────────────
            if re.search(r'\bbest\b.*\bsoap(?:s)?\b.*\bdry skin\b', normalized_query):
                logger.info("[PRODUCT_PATH] Best soaps for dry skin GPT reasoning quickpath used")
                # gather up to 5 soaps tagged for dry skin
                dry_skin_soaps = [
                    p for p in products
                    if "soap" in p.get("title", "").lower()
                    and "dry skin" in (
                        " ".join(p.get("tags", [])) if isinstance(p.get("tags"), list) else (p.get("tags") or "")
                    ).lower()
                ]
                dry_skin_soaps = _dedupe_by_title(dry_skin_soaps)[:5]
                last_results[session_id] = dry_skin_soaps

                # build system prompt listing these products
                titles_list = "; ".join(p["title"] for p in dry_skin_soaps)
                prompt_context = (
                    "Our store carries these soaps for dry skin: "
                    f"{titles_list}. Based on those, recommend the best one and explain why."
                )

                # assemble messages and call GPT
                messages = history + [{"role":"system", "content": prompt_context}, {"role":"user", "content": raw_user_q}]
                response = client.chat.completions.create(
                    model=FINE_TUNED_MODEL,
                    messages=messages,
                    temperature=0.7,
                    max_tokens=250
                )
                answer = response.choices[0].message.content
                answer = scrub_brands(answer)
                answer = scrub_contact_info(answer)
                history.append({"role":"assistant", "content": answer})
                log_chat_to_csv(session_id, 'bot', answer)
                return jsonify({
                    "answer": answer,
                    "products": [
                        {"title": p.get("title",""), "handle": p.get("handle",""), "price": p.get("price"), "vendor": p.get("vendor",""), "url": f"https://{SHOPIFY_DOMAIN}/products/{p.get('handle','')}"}
                        for p in dry_skin_soaps
                    ],
                    "source": "best_dry_skin_gpt"
                })

            # ── DRY SKIN SOAP GPT REASONING QUICK PATH ───────────────────────────────
            if "dry skin" in normalized_query and ("soap" in normalized_query or "soaps" in normalized_query):
                logger.info("[PRODUCT_PATH] Dry skin soap GPT reasoning quickpath used")
                # gather up to 5 soaps tagged for dry skin
                dry_skin_soaps = [
                    p for p in products
                    if "soap" in p.get("title", "").lower()
                    and "dry skin" in (
                        " ".join(p.get("tags", [])) if isinstance(p.get("tags"), list) else p.get("tags", "")
                    ).lower()
                ]
                dry_skin_soaps = _dedupe_by_title(dry_skin_soaps)
                dry_skin_soaps = dry_skin_soaps[:5]
                last_results[session_id] = dry_skin_soaps

                # build system prompt listing these products
                titles_list = "; ".join(p["title"] for p in dry_skin_soaps)
                prompt_context = (
                    "Our store carries these soaps for dry skin: "
                    f"{titles_list}. Based on those, recommend the best one and explain why."
                )

                # assemble messages and call GPT
                messages = history + [{"role":"system", "content": prompt_context}, {"role":"user", "content": user_q}]
                response = client.chat.completions.create(
                    model=FINE_TUNED_MODEL,
                    messages=messages,
                    temperature=0.7,
                    max_tokens=250
                )
                answer = response.choices[0].message.content
                answer = scrub_brands(answer)
                answer = scrub_contact_info(answer)
                history.append({"role":"assistant", "content": answer})
                log_chat_to_csv(session_id, 'bot', answer)
                return jsonify({
                    "answer": answer,
                    "products": dry_skin_soaps,
                    "source": "dry_skin_gpt"
                })

        # ── SPECIAL BODY WASH QUICK PATH (exact match "body wash" or "bodywash") ─────────────
        if norm_query in {"body wash", "bodywash"}:
            logger.info("[PRODUCT_PATH] Exact body wash quickpath used")
            bodywash_products = [
                p for p in products
                if "body wash" in p.get("title", "").lower()
                or "bodywash" in (
                    " ".join(p.get("tags", [])) if isinstance(p.get("tags"), list) else p.get("tags", "")
                ).lower()
                or "bodywash" in p.get("category", "").lower()
            ]
            bodywash_products = _dedupe_by_title(bodywash_products)
            random.shuffle(bodywash_products)
            last_results[session_id] = bodywash_products
            display = bodywash_products[:5]
            titles = format_numbered_list([f"[{p.get('title', '')}](https://{SHOPIFY_DOMAIN}/products/{p.get('handle', '')})" for p in display])
            return jsonify({
                "answer": f"Here are some body wash options:\n{titles}",
                "products": [
                    {
                        "title": p.get("title",""),
                        "handle": p.get("handle",""),
                        "price": p.get("price"),
                        "vendor": p.get("vendor",""),
                        "url": f"https://{SHOPIFY_DOMAIN}/products/{p.get('handle','')}"
                    }
                    for p in display
                ],
                "source": "category_bodywash_exact"
            })
        # ── CATEGORY QUICK PATHS ──────────────────────────────────────────────
        # MULTI-CATEGORY QUICKPATH: handle queries that mention 2+ generic categories
        categories_in_q = [c for c in GENERIC_CATEGORY_TERMS if c in normalized_query]
        categories_in_q = list(dict.fromkeys(categories_in_q))  # preserve order, dedupe
        if len(categories_in_q) > 1:
            logger.info(f"[PRODUCT_PATH] Multi-category quickpath for {categories_in_q}")
            combined_products = []
            sections = []
            for cat in categories_in_q[:3]:
                # fetch up to 3 per category
                cat_products = category_aware_search(cat, k=10) or keyword_search(cat, k=10)
                if not cat_products and cat in {"moisturizer", "moisturiser"}:
                    for alt in ["cream", "lotion", "face cream"]:
                        cat_products = keyword_search(alt, k=10)
                        if cat_products:
                            break
                cat_products = _dedupe_by_title(cat_products)[:3]
                combined_products.extend(cat_products)
                if cat_products:
                    titles = format_numbered_list([p.get("title", "") for p in cat_products])
                    sections.append(f"{cat.title()}\n{titles}")
            if combined_products:
                last_results[session_id] = combined_products
                answer_text = "Here are some options for the categories you asked about:\n\n" + "\n\n".join(sections)
            else:
                answer_text = "I couldn’t find matching products for those categories right now. Anything else I can help with?"
            return jsonify({
                "answer": answer_text,
                "products": combined_products,
                "source": "multi_category_quickpath"
            })

        # SINGLE CATEGORY QUICKPATH (e.g. "soaps", "moisturizer")
        # CATEGORY-CONTAINS QUICKPATH for generic categories (skip soap/soaps, handled above)
        for cat in GENERIC_CATEGORY_TERMS - {"soap", "soaps"}:
            if cat in normalized_query:
                logger.info(f"[PRODUCT_PATH] Category quickpath via contains for '{cat}'")
                # semantic fallback then keyword search
                cat_products = category_aware_search(cat, k=20)
                if not cat_products:
                    cat_products = keyword_search(cat, k=20)
                # If still empty for moisturizers, search common synonyms
                if not cat_products and cat in {"moisturizer", "moisturiser"}:
                    for alt in ["cream", "lotion", "face cream", "hydrating cream"]:
                        cat_products = keyword_search(alt, k=20)
                        if cat_products:
                            break
                random.shuffle(cat_products)  # Shuffle before deduplication/slicing
                cat_products = _dedupe_by_title(cat_products)[:5]
                last_results[session_id] = cat_products
                titles = format_numbered_list([p.get("title", "") for p in cat_products])
                return jsonify({
                    "answer": f"Here are some {cat} products you might like:\n{titles}",
                    "products": [
                        {
                            "title": p.get("title", ""),
                            "handle": p.get("handle", ""),
                            "price": p.get("price"),
                            "vendor": p.get("vendor", ""),
                            "url": f"https://{SHOPIFY_DOMAIN}/products/{p.get('handle', '')}"
                        } for p in cat_products
                    ],
                    "source": "category_generic_quickpath"
                })
        if norm_query in GENERIC_CATEGORY_TERMS:
            # Handle SOAP separately because users often just type "soap/soaps"
            if "soap" in normalized_query:
                logger.info("[PRODUCT_PATH] Category SOAP quickpath used")
                # Directly filter products for "soap" in title or tags
                soap_products = [
                    p for p in products
                    if "soap" in p.get("title", "").lower()
                    or "soap" in (
                        " ".join(p.get("tags", [])) if isinstance(p.get("tags", []), list) else p.get("tags", "")
                    ).lower()
                ]
                soap_products = _dedupe_by_title(soap_products)
                # Randomly pick 5 soaps so the list varies each time
                display = random.sample(soap_products, min(5, len(soap_products)))
                last_results[session_id] = display
                titles = format_numbered_list([p.get("title", "") for p in display])
                return jsonify({
                    "answer": f"Here are some soaps we carry:\n{titles}",
                    "products": [
                        {
                            "title": p.get("title", ""),
                            "handle": p.get("handle", ""),
                            "price": p.get("price"),
                            "vendor": p.get("vendor", "") or p.get("brand", ""),
                            "url": f"https://{SHOPIFY_DOMAIN}/products/{p.get('handle', '')}"
                        } for p in display
                    ],
                    "source": "category_soap_quickpath"
                })

            # For other generic categories, fetch products using semantic search.
            category_products = category_aware_search(normalized_query, k=5)
            category_products = _dedupe_by_title(category_products)
            logger.info(f"[PRODUCT_PATH] Generic category quickpath used for category '{normalized_query}'")
            if not category_products:
                category_products = find_products_by_text(normalized_query, limit=5)
            titles = format_numbered_list([f"[{p.get('title', '')}](https://{SHOPIFY_DOMAIN}/products/{p.get('handle', '')})" for p in category_products[:5]])
            logger.info("[PRODUCT_PROCESS] " + " → ".join(_product_process_steps))
            return jsonify({
                "answer": f"Here are some {normalized_query} options:\n{titles}",
                "products": [
                    {
                        "title": p.get("title", ""),
                        "handle": p.get("handle", ""),
                        "price": p.get("price"),
                        "vendor": p.get("vendor", ""),
                        "url": f"https://{SHOPIFY_DOMAIN}/products/{p.get('handle','')}"
                    } for p in category_products
                ],
                "source": "category_generic_quickpath"
            })

        # ── Brand fuzzy match (non-generic queries) ─────────────────────────
        if "soap" in normalized_query and "soda" not in normalized_query:
            matched_brand = "soap"
            logger.info("[DEBUG] SOAP GUARD: User asked for soap, not soda.")
        else:
            close = difflib.get_close_matches(norm_query, normalized_brands_local, n=1, cutoff=0.6)
            logger.info(f"[DEBUG] Fuzzy match candidates: {close}")
            if close:
                match_index = normalized_brands_local.index(close[0])
                matched_brand = brand_list_local[match_index]

        # If no fuzzy match, try extracting a brand that exists verbatim inside the query
        if not matched_brand:
            extracted = extract_brand_from_query(normalized_query)
            if extracted:
                matched_brand = extracted
        _product_process_steps.append(f"Matched brand: {matched_brand}")

        # ---- Product title fuzzy match (only if no brand matched) ----
        matched_product_title = None
        if not matched_brand:
            norm_products = [normalize(p) for p in product_names]
            if norm_query in norm_products:
                idx = norm_products.index(norm_query)
                matched_product_title = list(product_names)[idx]
            else:
                # Substring / containment check – catch queries that include extra words
                for np_raw, np_norm in zip(product_names, norm_products):
                    # If the normalized query is wholly within the product name OR vice‑versa
                    if norm_query in np_norm or np_norm in norm_query:
                        matched_product_title = np_raw
                        logger.info(f"[DEBUG] → Product contains match: '{matched_product_title}'")
                        break
                # If we still haven't found anything, fall back to difflib
                if not matched_product_title:
                    prod_close = difflib.get_close_matches(norm_query, norm_products, n=1, cutoff=0.6)
                    if prod_close:
                        matched_product_title = list(product_names)[norm_products.index(prod_close[0])]
        _product_process_steps.append(f"Matched product title: {matched_product_title}")

        if matched_product_title:
            last_product_hit[session_id] = matched_product_title
            # Update chat_histories for context-based refinements
            if session_id not in chat_histories:
                chat_histories[session_id] = {}
            chat_histories[session_id]['last_product_hit'] = matched_product_title
            logger.info(f"[PRODUCT_PATH] Product name CSV match for '{matched_product_title}'")
            logger.info(f"[DEBUG] → Product Title Match: '{matched_product_title}'")
            prods = find_products_by_text(matched_product_title, limit=5)
            if prods:
                titles = format_numbered_list([f"[{p.get('title', '')}](https://{SHOPIFY_DOMAIN}/products/{p.get('handle', '')})" for p in prods])
                logger.info(f"[DEBUG] → Product Title Match: '{matched_product_title}'")
                logger.info("[PRODUCT_PROCESS] " + " → ".join(_product_process_steps))
                return jsonify({
                    "answer": f"Yes, we have {matched_product_title} and related items:\n{titles}\nWhich one do you want?",
                    "products": [
                        {
                            "title": p.get("title",""),
                            "handle": p.get("handle",""),
                            "price": p.get("price"),
                            "vendor": p.get("vendor", ""),
                            "url": f"https://{SHOPIFY_DOMAIN}/products/{p.get('handle','')}"
                        } for p in prods
                    ],
                    "source": "product_title_match"
                })
            else:
                logger.info(f"[DEBUG] → Product Title Match: '{matched_product_title}'")
                logger.info("[PRODUCT_PROCESS] " + " → ".join(_product_process_steps))
                return jsonify({
                    "answer": f"Yes, we carry {matched_product_title}. What exactly do you need from it?",
                    "products": [],
                    "source": "product_title_match_empty"
                })

        # If a brand (or product name) is detected AND the user asked to 'list' items, or the query is exactly the brand name, show up to 5
        if matched_brand and ("list" in normalized_query or normalized_query.strip() == matched_brand.lower()):
            logger.info(f"[PRODUCT_PATH] Brand CSV list intent used for brand '{matched_brand}'")
            last_brand_hit[session_id] = matched_brand
            # Update chat_histories for context-based refinements
            if session_id not in chat_histories:
                chat_histories[session_id] = {}
            chat_histories[session_id]['last_brand_hit'] = matched_brand
            # Optionally update last_category_hit if available (category extraction logic could go here)
            raw_results = category_aware_search(matched_brand, k=10)
            matched_products = filter_by_brand_and_category(raw_results, brand=matched_brand)
            if not matched_products:
                matched_products = find_products_by_text(matched_brand, limit=5)
            if matched_products:
                titles = format_numbered_list([p.get("title","") for p in matched_products[:5]])
                # Check for additional generic categories in the same sentence (e.g. mascara)
                extra_sections = []
                extra_products = []
                if any(word in normalized_query for word in ["mascara", "mascaras"]):
                    mascara_prods = find_products_by_text("mascara", limit=5)
                    if mascara_prods:
                        extra_products.extend(mascara_prods)
                        mascara_titles = format_numbered_list([p.get("title","") for p in mascara_prods])
                        extra_sections.append(f"Mascaras\n{mascara_titles}")
                response = f"Yes, we carry {matched_brand.title()}. Here are {len(matched_products[:5])} items:\n{titles}"
                if extra_sections:
                    response += "\n\nWe also have these options:\n\n" + "\n\n".join(extra_sections)
                response += "\nWhich one interests you?"
                logger.info(f"[PRODUCT_PATH] Brand CSV list intent returned {len(matched_products[:5])} items for '{matched_brand}'")
                logger.info("[PRODUCT_PROCESS] " + " → ".join(_product_process_steps))
                last_results[session_id] = matched_products[:5]
                return jsonify({
                    "answer": response,
                    "products": [
                        {
                            "title": p.get("title",""),
                            "handle": p.get("handle",""),
                            "price": p.get("price"),
                            "vendor": p.get("vendor",""),
                            "url": f"https://{SHOPIFY_DOMAIN}/products/{p.get('handle','')}"
                        }
                        for p in matched_products[:5]
                    ],
                    "source": "brand_list_intent"
                })
        if matched_brand:
            last_brand_hit[session_id] = matched_brand
            # Update chat_histories for context-based refinements
            if session_id not in chat_histories:
                chat_histories[session_id] = {}
            chat_histories[session_id]['last_brand_hit'] = matched_brand
            # ── MULTI-BRAND QUICK PATH ────────────────────────────────
            brands_in_q = [b for b in known_brands if f" {b.lower()} " in f" {normalized_query} "]
            brands_in_q = list(dict.fromkeys(brands_in_q))
            if len(brands_in_q) > 1:
                logger.info(f"[PRODUCT_PATH] Multi-brand quickpath for brands: {brands_in_q}")
                combined_products = []
                sections = []
                for br in brands_in_q[:3]:
                    prods = list_products_for_brand(br, n=3)
                    if not prods:
                        prods = find_products_by_text(br, limit=3)
                    prods = _dedupe_by_title(prods)
                    combined_products.extend(prods)
                    if prods:
                        section_titles = format_numbered_list([p.get("title", "") for p in prods])
                        sections.append(f"{br.title()}\n{section_titles}")
                if combined_products:
                    last_results[session_id] = combined_products
                    answer_text = "Here are some options for the brands you asked about:\n\n" + "\n\n".join(sections)
                else:
                    answer_text = "I couldn’t find any matching products for those brands right now. Anything else I can help with?"
                return jsonify({
                    "answer": answer_text,
                    "products": combined_products,
                    "source": "multi_brand_quickpath"
                })

            # Handle single-word/short queries that are just a brand name like 'neutrogena?' or 'cosrx'
            if norm_query == normalize(matched_brand):
                # First try loading from our CSV inventory
                csv_titles = filter_products_csv(brand=matched_brand)
                if csv_titles:
                    # Get the full product dicts from Shopify search for these titles
                    prods = []
                    for title in csv_titles[:5]:
                        found = [p for p in products if p.get("title", "") == title]
                        if found:
                            prods.append(found[0])
                        else:
                            shopify_found = shopify_search_products(title, limit=1)
                            if shopify_found:
                                prods.append(shopify_found[0])
                    items = [
                        {
                            "title": p.get("title", ""),
                            "description": p.get("body_html") or p.get("description") or _generate_placeholder_description(p)
                        }
                        for p in prods
                    ]
                else:
                    # Fallback to searching loaded products
                    prods = list_products_for_brand(matched_brand, n=5)
                    if not prods:
                        prods = find_products_by_text(matched_brand, limit=5)
                    if not prods:
                        prods = shopify_search_products(matched_brand, limit=5)
                    prods = _dedupe_by_title(prods)
                    items = [
                        {
                            "title": p.get("title", ""),
                            "description": p.get("body_html") or p.get("description") or _generate_placeholder_description(p)
                        }
                        for p in prods
                    ]
                count = len(items)
                if count:
                    titles = format_numbered_list([item["title"] for item in items])
                    answer_text = f"Yes, we carry {matched_brand.title()}. Here are {count} items:\n{titles}\nWhich one do you want?"
                else:
                    answer_text = f"We carry {matched_brand.title()}, but it looks like those items are out of stock right now. Anything else I can help you find?"
                last_results[session_id] = items
                return jsonify({
                    "answer": answer_text,
                    "products": items,
                    "source": "brand_short_query"
                })
        # ── PRICE DIFFERENCE FAQ QUICK PATH ───────────────────────────
        if any(kw in normalized_query for kw in [
            "price differ", "prices differ", "different price", "price different",
            "price is different", "prices are different", "store price", "in-store price"
        ]):
            explanation = (
                "Our online catalog is for browsing convenience. Prices shown here can lag behind our in-store tags "
                "because we update them manually and foreign-exchange rates shift often. For the most current price, "
                "please check at the counter or message us on WhatsApp."
            )
            return jsonify({
                "answer": explanation,
                "products": [],
                "source": "price_difference_faq"
            })

        # ── NIACINAMIDE QUICK PATH ───────────────────────────────────
        if "niacinamide" in normalized_query:
            nia_products = [
                p for p in products
                if "niacinamide" in p.get("title", "").lower() or
                   "niacinamide" in (" ".join(p.get("tags", [])) if isinstance(p.get("tags", []), list) else p.get("tags", "").lower())
            ]
            nia_products = _dedupe_by_title(nia_products)[:5]
            if nia_products:
                titles = format_numbered_list([p.get("title", "") for p in nia_products])
                last_results[session_id] = nia_products
                return jsonify({
                    "answer": f"Here are some popular niacinamide products we carry:\n{titles}",
                    "products": [
                        {
                            "title": p.get("title", ""),
                            "handle": p.get("handle", ""),
                            "price": p.get("price"),
                            "vendor": p.get("vendor", ""),
                            "url": f"https://{SHOPIFY_DOMAIN}/products/{p.get('handle', '')}"
                        } for p in nia_products
                    ],
                    "source": "niacinamide_quickpath"
                })

        # ── SHIPPING OUTSIDE NIGERIA FAQ ──────────────────────────────
        if any(kw in normalized_query for kw in ["ship abroad", "ship outside", "international shipping", "outside nigeria", "outside naija", "deliver outside"]):
            answer = (
                "Shipping outside Nigeria is handled on a case-by-case basis at the store level. "
                "Please WhatsApp us on 0818 988 0899 or visit in-store to arrange international delivery options."
            )
            return jsonify({
                "answer": answer,
                "products": [],
                "source": "shipping_outside_faq"
            })

        # ── DOMAIN SCOPE GUARD ────────────────────────────────────────
        allowed_topics = [
            "skin", "skincare", "hair", "haircare", "personal care", "makeup", "cosmetic", "cosmetics",
            "spa", "body", "fragrance", "home", "home care", "body care", "beauty"
        ]
        if not any(tok in normalized_query for tok in allowed_topics):
            return jsonify({
                "answer": "I’m sorry—I'm only able to answer questions about skincare, haircare, personal care, makeup, home products, cosmetics and spa services. Could I help you with something in those areas?",
                "products": [],
                "source": "out_of_domain_guard"
            })

        # --- SYSTEM PROMPT AND PRODUCT TITLE INJECTION FOR GPT CALL ---
        # Try to extract brand and category from context or query
        last_brand_for_filter = last_brand_hit.get(session_id) or matched_brand
        # Try to extract a likely category from the query
        likely_categories = ["soap", "moisturizer", "moisturiser", "lotion", "serum", "cleanser", "toner", "mask", "shampoo", "conditioner", "deodorant", "perfume", "fragrance", "body wash", "bodywash", "cream", "oil", "spray", "wipe", "wipes"]
        found_category = None
        for cat in likely_categories:
            if cat in user_q.lower():
                found_category = cat
                break
        # Filter product list by brand, then category
        product_list = filter_products_csv(brand=last_brand_for_filter, category=found_category)
        logger.info(f"[DEBUG] Final filtered product list for GPT: {product_list}")
        # Compose system message with product names
        if last_brand_for_filter and found_category and product_list:
            sys_products_msg = f"Here are relevant products from {last_brand_for_filter} in the {found_category} category: {product_list}. Use this information to answer the user query."
        elif last_brand_for_filter and product_list:
            sys_products_msg = f"Here are relevant products from {last_brand_for_filter}: {product_list}. Use this information to answer the user query."
        elif found_category and product_list:
            sys_products_msg = f"Here are relevant products in the {found_category} category: {product_list}. Use this information to answer the user query."
        else:
            sys_products_msg = ""
        # ── BRAND + CATEGORY QUICK PATH ───────────────────────────────────
        if matched_brand and found_category:
            logger.info(f"[PRODUCT_PATH] Brand+Category quickpath used for '{matched_brand}' + '{found_category}'")
            # Perform semantic search combining brand and category
            bc_query = f"{matched_brand} {found_category}"
            bc_products = category_aware_search(bc_query, k=5, brand=matched_brand, category=found_category)
            bc_products = _dedupe_by_title(bc_products)
            if bc_products:
                titles = format_numbered_list([p.get("title", "") for p in bc_products])
                return jsonify({
                    "answer": f"Here are some {matched_brand.title()} {found_category} options:\n{titles}",
                    "products": [
                        {
                            "title": p.get("title", ""),
                            "handle": p.get("handle", ""),
                            "price": p.get("price"),
                            "vendor": p.get("vendor", "")
                        } for p in bc_products
                    ],
                    "source": "brand_category_quickpath"
                })
        # Build/augment system prompt
        system_prompt = (
            f"You are the MamaTega Assistant. Only recommend products we carry at "
            f"{SHOPIFY_DOMAIN}. Never mention other retailers. If the user asks about orders, "
            "direct them to contact us. Use a warm, story-like, conversational tone and remember prior turns. "
            "Never say 'I'm a new assistant and still in training.' Only say 'If I am unable to answer your question, please click the WhatsApp link to chat with the store' if you truly cannot answer, and only after 5 minutes of user inactivity (not immediately). Never generate this fallback message unless the above conditions are met."
            "If the user's name is not known, jokingly ask 'What may I call you?' at the start of the conversation. If the user provides a name, use it in all future replies and do not prompt again. Refer to yourself as 'MamaTega' in all bot replies (e.g., 'MamaTega: ...'). In dark mode, use yellow for the bot label; in light mode, use white. For the user label, use white in dark mode and blue in light mode. Never repeat the same greeting or opening message if you have already greeted the user in this conversation. If the user's last message is a casual reply (like 'okay', 'thanks', 'alright', etc.), generate a friendly, context-aware follow-up or ask a relevant question, but do NOT greet again. Always use the last 3-5 messages for context and avoid repeating yourself or your previous answers."
            "If the user provides their name, address them by name in your replies (e.g., 'Hi Tayo!'). "
            "When a new chat starts, suggest 3-5 relevant quick replies the user can tap to get started. "
            "Keep your responses concise and brief (no more than 3-4 sentences) unless the user asks for more detail (e.g., says 'tell me more', 'explain', or 'details'). "
            "When recommending products, DO NOT use numbered or bulleted lists, and DO NOT embed any product links—just mention the product titles. If you must list them, put each product on its own line, but never as a numbered or bulleted list. "
            "Never generate or embed any clickable links (including markdown links, HTML links, or WhatsApp/Instagram links) for products or contact info. Only mention product titles, and for contact, ask if the user wants info, then provide plain text instructions (not links) if they say yes."
            "Always use paragraphs (with line breaks) for long or store info messages, so they are easy to read."
            "If the user wants to contact via WhatsApp, first ask: 'Would you like me to include the items in your cart or a specific product in your WhatsApp message?' If the user says yes or specifies, generate a pre-filled WhatsApp message including the cart items and/or specified product, and provide the message as plain text (not a link)."
            "If the user asks how to order or mentions WhatsApp, only provide plain text instructions if the user says yes after you ask 'Would you like our contact info?'. Never say 'reach us at' or provide phone numbers/Instagram unless the user explicitly asks for contact info. "
            "Do not repeat our contact info in every answer. Only offer it if the user asks, or if they say they want to order, or if you ask and they say yes to being offered contact info. "
            "If the user greets you (e.g., says hello or hi), acknowledge that they are browsing the website, ask if they have a specific product in mind, and if there are products in their cart, mention them and suggest other products to pair with them. Let the AI do the product pairing and suggestion logic, not just list items. "
            "If the user asks about 'the one you mentioned above' or similar, always reference the specific products you just mentioned in your previous message."
        )
        if sys_products_msg:
            system_prompt += "\n\n" + sys_products_msg
        # Build GPT messages payload
        gpt_messages = [{"role": "system", "content": system_prompt}]
        # Add last 3-5 user/assistant messages for context if available
        history = data.get("history", [])  # Expecting an array of {role, content, time}
        if history:
            # Only add last 3-5 actual user/assistant turns (not system)
            context_msgs = [m for m in history if m.get("role") in {"user", "assistant"}][-5:]
            gpt_messages.extend(context_msgs)
        # Add the current user query
        gpt_messages.append({"role": "user", "content": user_q})
        # Call OpenAI (catch errors gracefully)
        try:
            gpt_response = client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=gpt_messages,
                temperature=0.6,
                max_tokens=350,
            )
            reply = gpt_response.choices[0].message.content
            cleaned_reply = clean_ai_reply(reply)
            log_chat_to_csv(
                session_id=session_id,
                message_type="bot",
                message_text=cleaned_reply
            )
            # Attempt to find product objects matching the filtered product_list for frontend display
            frontend_products = []
            if product_list:
                titles_lc_set = set(x.lower() for x in product_list)
                frontend_products = [p for p in products if p.get("title","").lower() in titles_lc_set]
            # Defensive: If response variable is not set, set a fallback
            response = cleaned_reply
            if "response" not in locals():
                response = "Sorry, I couldn't find any matching products. Could you clarify the brand or type?"
            return jsonify({
                "answer": response,
                "products": [
                    {"title": p.get("title",""), "handle": p.get("handle",""), "price": p.get("price"), "vendor": p.get("vendor","")}
                    for p in frontend_products[:5]
                ],
                "source": "gpt_brand_product"
            })
        except Exception as e:
            logger.error(f"OpenAI GPT call failed: {e}")
            response = "Sorry, I'm having trouble accessing the product catalog right now. Please try again later or specify a brand/product."
            if "response" not in locals():
                response = "Sorry, I couldn't find any matching products. Could you clarify the brand or type?"
            return jsonify({
                "answer": response,
                "products": [],
                "source": "gpt_error"
            })

        # Brand/product guard regex
        carry_rx = re.compile(r"\b(do you (sell|carry|stock|have)[^\w\n]{0,10}|stock|carry|sell|have)[^\w\n]{0,10}([\w\s'-]{2,})\b", re.I)
        m = carry_rx.search(user_q)
        if m:
            query = m.group(3).strip()
            logger.info(f"[DEBUG] User query: {query}")
            normalized_query = query.strip().lower()
            logger.info(f"[DEBUG] Normalized query: {normalized_query}")
            logger.info(f"[DEBUG] Total brands loaded: {len(known_brands)}")
            norm_query = normalize(query.translate(PUNCT_XLATE))
            norm_combined = [normalize(n) for n in combined_names]

            # --- Multi-item carry detection (e.g. "bio balance and arabian perfumes") ---
            parts = [p.strip() for p in re.split(r"(?:,|&|\\band\\b)", query, flags=re.I) if p.strip()]
            multi_matches: list[str] = []
            for part in parts:
                norm_part = normalize(part.translate(PUNCT_XLATE))
                if not norm_part:
                    continue
                match = difflib.get_close_matches(norm_part, norm_combined, n=1, cutoff=0.6)
                if match:
                    matched_name = list(combined_names)[norm_combined.index(match[0])]
                    multi_matches.append(matched_name)

            # Deduplicate while preserving original order
            multi_matches = list(dict.fromkeys(multi_matches))
            logger.info(f"[DEBUG] Multi-item matches: {multi_matches}")

            if len(multi_matches) >= 2:
                responses: list[str] = []
                products_resp: list[dict] = []
                for name in multi_matches:
                    if name in known_brands:
                        prods = list_products_for_brand(name, n=5)
                        if prods:
                            titles = "\n".join(p["title"] for p in prods)
                            responses.append(f"Yes, we carry {name.title()}. Here are some items:\n{titles}")
                            products_resp.extend([
                                {"title": p.get("title",""), "handle": p.get("handle",""), "price": p.get("price"), "vendor": p.get("vendor","")}
                                for p in prods
                            ])
                        else:
                            responses.append(f"Yes, we carry {name.title()}.")
                    else:
                        # Assume it is a product name
                        responses.append(f"Yes, we carry {name.title()}.")
                return jsonify({"answer": " ".join(responses), "products": products_resp, "source": "multi_carry"})

            # Special logic: prevent "soap" from being matched to "soda"
            matched_brand = None
            matched_product = None
            if "soap" in normalized_query:
                matched_brand = "soap"
                logger.info("[DEBUG] SOAP GUARD (carry): User asked for soap, not soda.")
            else:
                match = difflib.get_close_matches(norm_query, norm_combined, n=1, cutoff=0.6)
                logger.info(f"[DEBUG] Fuzzy match candidates: {match}")
                if match:
                    logger.info(f"[DEBUG] Best match: {match[0]}")
                    matched_index = norm_combined.index(match[0])
                    matched = list(combined_names)[matched_index]
                    if matched in known_brands:
                        matched_brand = matched
                    elif matched in product_names:
                        matched_product = matched
                else:
                    logger.warning(f"[DEBUG] No brand match found for: {normalized_query}")

            # Track last successful brand hit
            if matched_brand:
                last_brand_hit[session_id] = matched_brand
                # Update chat_histories for context-based refinements
                if session_id not in chat_histories:
                    chat_histories[session_id] = {}
                chat_histories[session_id]['last_brand_hit'] = matched_brand

            # Unified response logic for brand or product match
            if matched_brand:
                # Update chat_histories for context-based refinements
                if session_id not in chat_histories:
                    chat_histories[session_id] = {}
                chat_histories[session_id]['last_brand_hit'] = matched_brand
                # If they implicitly want a list, give 5
                want_list = "list" in normalized_query or "show" in normalized_query
                prods = list_products_for_brand(matched_brand, n=5) if want_list else []
                if prods:
                    titles = "\n".join(p["title"] for p in prods)
                    response = f"Yes, we carry {matched_brand.title()}. Here are 5 items:\n{titles}\nWhich one do you want?"
                    return jsonify({
                        "answer": response,
                        "products": [
                            {"title": p.get("title",""), "handle": p.get("handle",""), "price": p.get("price"), "vendor": p.get("vendor","")}
                            for p in prods
                        ],
                        "source": "brand_list_regex"
                    })
                else:
                    if matched_brand in {"soap","soaps"}:
                        return jsonify({"answer":"Yes, we have lots of soaps. Bar or liquid? Face, body or baby?","source":"category_soap"})
                    response = f"Yes, we carry {matched_brand.title()} products at MamaTega Cosmetics."
                    return jsonify({"answer": response})
            elif matched_product:
                # Update chat_histories for context-based refinements
                if session_id not in chat_histories:
                    chat_histories[session_id] = {}
                chat_histories[session_id]['last_product_hit'] = matched_product
                response = f"Yes, we carry {matched_product.title()} at MamaTega Cosmetics."
                return jsonify({"answer": response})
            else:
                prod_matches = difflib.get_close_matches(query.lower(), [p['title'].lower() for p in products], n=5, cutoff=0.7)
                if prod_matches:
                    found = [p for p in products if p['title'].lower() in prod_matches]
                    picks = '\n'.join(f"{p['title']}" for p in found)
                    return jsonify({
                        "answer": f"Yes – we have:\n{picks}\nWhich one interests you most?",
                        "products": [{"title": p['title'], "handle": p.get('handle', ''), "price": p.get('price', None)} for p in found],
                        "source": "fuzzy"
                    })
                logger.info(f"[DEBUG] No match found for query: {query}")
                return jsonify({"answer": "I couldn't find that brand. Could you check the spelling?"})

        # --- Fast path: "list N <brand> products ..." or just "list 5" follow-up ---
        m_list_full = re.search(r'\blist\s+(\d+)\s+([\w&\'\-\s]+?)\s+products', user_q, re.IGNORECASE)
        m_list_number_only = re.search(r'\blist\s+(\d+)\b', user_q, re.IGNORECASE)

        if m_list_full or m_list_number_only:
            try:
                n_requested = int((m_list_full or m_list_number_only).group(1))
            except ValueError:
                n_requested = 5

            if m_list_full:
                brand_query_raw = m_list_full.group(2).strip()
            else:
                # No brand typed – reuse last successful brand hit
                brand_query_raw = prev_brand or ""

            if not brand_query_raw:
                # Nothing to list – bail out politely
                return jsonify({
                    "answer": "List which brand or product? (e.g. 'list 5 Neutrogena products')",
                    "products": [],
                    "source": "list_no_brand"
                })

            brand_query_norm = normalize(brand_query_raw)
            normalized_brands_local = [normalize(b) for b in known_brands]

            matched_brand = None
            if brand_query_norm in normalized_brands_local:
                matched_brand = list(known_brands)[normalized_brands_local.index(brand_query_norm)]
            else:
                close = difflib.get_close_matches(brand_query_norm, normalized_brands_local, n=1, cutoff=0.6)
                if close:
                    matched_brand = list(known_brands)[normalized_brands_local.index(close[0])]

            limit_n = min(max(n_requested, 1), 10)
            search_key = matched_brand or brand_query_raw

            prods = list_products_for_brand(search_key, n=limit_n)
            if not prods:
                prods = find_products_by_text(search_key, limit=limit_n)

            logger.info(f"[DEBUG] FastPath list → query='{brand_query_raw}' | matched_brand='{matched_brand}' | results={len(prods)}")

            if prods:
                titles = "\n".join(p.get("title", "") for p in prods)
                response = (
                    f"Here are {len(prods)} { (matched_brand or brand_query_raw).title() } items:\n"
                    f"{titles}\nWhich one do you want?"
                )
            if matched_brand:
                last_brand_hit[session_id] = matched_brand
                # Update chat_histories for context-based refinements
                if session_id not in chat_histories:
                    chat_histories[session_id] = {}
                chat_histories[session_id]['last_brand_hit'] = matched_brand
                return jsonify({
                    "answer": response,
                    "products": [
                        {
                            "title": p.get("title",""),
                            "handle": p.get("handle",""),
                            "price": p.get("price"),
                            "vendor": p.get("vendor","")
                        } for p in prods
                    ],
                    "source": "brand_list_fastpath"
                })
            else:
                return jsonify({
                    "answer": f"I couldn't find any products for {brand_query_raw.title()} right now. Could you spell it differently or name a product?",
                    "products": [],
                    "source": "brand_list_fastpath_empty"
                })

        # Intercept brand list questions and reply with real brands
        brand_list_phrases = [
            'what brands do you have',
            'which brands do you have',
            'what brands are available',
            'which brands are available',
            'list of brands',
            'show me brands',
            'brands you carry',
            'brands in your store',
            'brands available'
        ]
        if any(phrase in user_q.lower() for phrase in brand_list_phrases):
            brand_names = sorted(b.title() for b in known_brands)
            answer = f"We carry the following brands: {', '.join(brand_names)}. If you're looking for a specific product or brand, just ask!"
            logger.info(f"RESPONSE TO FRONTEND: {answer}")
            return jsonify({
                "answer": answer,
                "products": [],
                "source": "brands_list"
            })

        # --- BRAND-ONLY QUICK PATH -------------------------------------------------
        # Direct requests for N products by brand, e.g. "5 olay products"
        brand_mentioned = None
        requested_count = 5  # default fallback
        brand_guard_list = {"olay", "dove", "nivea", "aveeno", "neutrogena", "vaseline"}
        normalized_query = user_q.strip().lower()
        match = re.search(r'(\d+)\s+([a-zA-Z]+)\s+products?', normalized_query)
        if match:
            requested_count = int(match.group(1))
            candidate = match.group(2).lower()
            if candidate in brand_guard_list:
                brand_mentioned = candidate

        # --- CATEGORY FOLLOW-UP WITH BRAND CONTEXT ---
        # If a brand has just been mentioned, and the user says "body", "face", or "baby", filter for those

        if brand_mentioned:
            brand_products = [p for p in products if brand_mentioned in p.get("title", "").lower()]
            brand_products = _dedupe_by_title(brand_products)[:requested_count]
            return jsonify({
                "answer": f"Here are {len(brand_products)} {brand_mentioned.title()} products:\n" +
                          "\n".join(p.get('title', '') for p in brand_products),
                "products": [
                    {
                        "title": p.get("title", ""),
                        "handle": p.get("handle", ""),
                        "price": p.get("price"),
                        "vendor": p.get("vendor", "")
                    } for p in brand_products
                ],
                "source": "brand_direct_list"
            })

        # Handle single-word/short queries that are just a brand name like 'neutrogena?' or 'cosrx'
        _norm_q_simple = normalize(user_q.translate(PUNCT_XLATE))
        _normalized_known = [normalize(b) for b in known_brands]
        if _norm_q_simple in _normalized_known:
            _brand_hit = list(known_brands)[_normalized_known.index(_norm_q_simple)]
            last_brand_hit[session_id] = _brand_hit
            # Update chat_histories for context-based refinements
            if session_id not in chat_histories:
                chat_histories[session_id] = {}
            chat_histories[session_id]['last_brand_hit'] = _brand_hit
            # If user asked to list, default to 5
            _want_list = 'list' in user_q.lower() or 'show' in user_q.lower()
            _limit = 5 if _want_list else 5
            _prods = list_products_for_brand(_brand_hit, n=_limit)
            if not _prods:
                _prods = find_products_by_text(_brand_hit, limit=_limit)
            if _prods:
                _titles = "\n".join(p.get('title', '') for p in _prods)
                return jsonify({
                    "answer": f"Yes, we carry {_brand_hit.title()}. Here are {len(_prods)} items:\n{_titles}\nWhich one do you want?",
                    "products": [
                        {"title": p.get("title",""), "handle": p.get("handle",""), "price": p.get("price"), "vendor": p.get("vendor", "")} for p in _prods
                    ],
                    "source": "brand_only_quickpath"
                })
            else:
                return jsonify({
                    "answer": f"Yes, we carry {_brand_hit.title()}. What exactly are you looking for?",
                    "products": [],
                    "source": "brand_only_quickpath_empty"
                })
        # --- General chat fallback (NO OpenAI CALL) ---
        answer = general_chat_reply(user_q)
        logger.info(f"RESPONSE TO FRONTEND: {answer}")
        raw_bot_text = answer
        scrubbed = scrub_brands(raw_bot_text)
        log_chat_to_csv(
            session_id=session_id,
            message_type="bot",
            message_text=raw_bot_text
        )
        return jsonify({
            "answer": scrubbed,
            "products": [],
            "source": "general"
        })
    except Exception as e:
        logger.exception("/ask error: %s", e)
        return jsonify({"error": str(e)}), 500

# Health, Metrics, OpenAPI
# ──────────────────────────────────────────────────────────────────────────────
app.start_time = datetime.now(timezone.utc)

@app.route("/health")
def health():
    return jsonify({"status": "ok"}), 200

@app.route("/metrics")
def metrics():
    uptime = datetime.now(timezone.utc) - app.start_time
    return jsonify({
        "uptime_seconds": int(uptime.total_seconds()),
        "active_sessions": len(chat_histories)
    }), 200

@app.route("/openapi.json")
def openapi():
    spec = {
        "openapi": "3.0.0",
        "info": {"title":"MamaTega Assistant API","version":"1.0.0"},
        "paths": {
            "/ask": {"post": {"summary":"Chat endpoint","responses":{"200":{"description":"OK"}}}}
        }
    }
    return jsonify(spec), 200

# Serve frontend static files

# Serve frontend static files
@app.route('/')
def serve_frontend():
    return send_from_directory('frontend/search-widget', 'index.html')

@app.route('/cart-button')
def serve_cart_button():
    return send_from_directory('frontend/dynamic-checkout-widget', 'index.html')

@app.route('/cart-button/<path:path>')
def serve_cart_button_static(path):
    return send_from_directory('frontend/dynamic-checkout-widget', path)

@app.route('/<path:path>')
def serve_static(path):
    return send_from_directory('frontend/search-widget', path)

@app.errorhandler(400)
def bad_request(e): return jsonify({"error":"Bad request"}), 400
@app.errorhandler(404)
def not_found(e):   return jsonify({"error":"Not found"}), 404
@app.errorhandler(500)
def internal_error(e): return jsonify({"error":"Internal server error"}), 500

@app.route('/api/products_by_handles')
def products_by_handles():
    handles = request.args.get('handles', '')
    handle_list = [h.strip() for h in handles.split(',') if h.strip()]
    if not handle_list:
        return jsonify([])

    # Build GraphQL query
    queries = "\n".join([
        f'''
        h{i}: productByHandle(handle: "{handle}") {{
            id
            title
            handle
            description
            onlineStoreUrl
            featuredImage {{ url altText }}
            priceRange {{ minVariantPrice {{ amount currencyCode }} }}
        }}
        ''' for i, handle in enumerate(handle_list)
    ])
    query = f"{{{queries}}}"

    headers = {
        "X-Shopify-Storefront-Access-Token": STOREFRONT_TOKEN,
        "Content-Type": "application/json"
    }
    resp = requests.post(SHOPIFY_STOREFRONT_API, json={"query": query}, headers=headers)
    data = resp.json().get("data", {})
    products = [v for v in data.values() if v]
    return jsonify(products)

# ──────────────────────────────────────────────────────────────────────────────
# Cart Management Endpoints
# ──────────────────────────────────────────────────────────────────────────────

@app.route('/api/cart/create', methods=['POST'])
def create_cart():
    """Create a new cart page with items"""
    try:
        data = request.get_json()
        cart_items = data.get('items', [])
        user_info = data.get('user_info', {})
        
        if not cart_items:
            return jsonify({'error': 'No items provided'}), 400
        
        cart_id = create_cart_page(cart_items, user_info)
        
        return jsonify({
            'cart_id': cart_id,
            'cart_url': f'/cart/{cart_id}',
            'message': 'Cart created successfully'
        })
        
    except Exception as e:
        logger.error(f"Error creating cart: {e}")
        return jsonify({'error': 'Failed to create cart'}), 500

@app.route('/api/cart/<cart_id>', methods=['GET'])
def get_cart(cart_id):
    """Get cart data by ID"""
    try:
        if cart_id not in user_carts:
            return jsonify({'error': 'Cart not found'}), 404
        
        cart_data = user_carts[cart_id]
        return jsonify(cart_data)
        
    except Exception as e:
        logger.error(f"Error getting cart {cart_id}: {e}")
        return jsonify({'error': 'Failed to get cart'}), 500

@app.route('/api/cart/<cart_id>/update', methods=['PUT'])
def update_cart(cart_id):
    """Update cart items"""
    try:
        if cart_id not in user_carts:
            return jsonify({'error': 'Cart not found'}), 404
        
        data = request.get_json()
        new_items = data.get('items', [])
        
        # Update cart data
        cart_data = user_carts[cart_id]
        cart_data['items'] = new_items
        cart_data['total_price'] = sum(item.get('final_price', 0) for item in new_items)
        cart_data['item_count'] = len(new_items)
        cart_data['updated_at'] = datetime.now(timezone.utc).isoformat()
        
        user_carts[cart_id] = cart_data
        
        # Save to persistent storage
        save_carts_to_storage()
        
        return jsonify({
            'cart_id': cart_id,
            'message': 'Cart updated successfully',
        })
        
    except Exception as e:
        logger.error(f"Error updating cart {cart_id}: {e}")
        return jsonify({'error': 'Failed to update cart'}), 500

@app.route('/cart/<cart_id>')
def serve_cart_page(cart_id):
    """Serve the cart page HTML"""
    if cart_id not in user_carts:
        return "Cart not found", 404
    
    cart_data = user_carts[cart_id]
    
    # Generate beautiful HTML for the cart page
    html = f"""
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>My Cart - MamaTega Cosmetics</title>
        <style>
            * {{
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }}
            
            body {{
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                min-height: 100vh;
                padding: 20px;
            }}
            
            .cart-container {{
                max-width: 800px;
                margin: 0 auto;
                background: white;
                border-radius: 20px;
                box-shadow: 0 20px 40px rgba(0,0,0,0.1);
                overflow: hidden;
            }}
            
            .cart-header {{
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                padding: 30px;
                text-align: center;
            }}
            
            .cart-header h1 {{
                font-size: 2.5em;
                margin-bottom: 10px;
                font-weight: 300;
            }}
            
            .cart-id {{
                font-size: 1.2em;
                opacity: 0.9;
                font-family: monospace;
                margin-bottom: 10px;
                background: rgba(255, 255, 255, 0.2);
                padding: 5px 12px;
                border-radius: 15px;
                display: inline-block;
            }}
            
            .cart-info {{
                display: flex;
                flex-direction: column;
                gap: 5px;
                align-items: center;
            }}
            
            .persistent-badge {{
                background: rgba(255, 255, 255, 0.2);
                padding: 5px 12px;
                border-radius: 15px;
                font-size: 0.9em;
                font-weight: 600;
            }}
            
            .updated-info {{
                font-size: 0.8em;
                opacity: 0.8;
            }}
            
            .cart-items {{
                padding: 30px;
            }}
            
            .item {{
                display: flex;
                align-items: center;
                padding: 20px;
                border-bottom: 1px solid #eee;
                transition: all 0.3s ease;
            }}
            
            .item:hover {{
                background: #f8f9fa;
                transform: translateX(5px);
            }}
            
            .item-image-link {{
                text-decoration: none;
                color: inherit;
                display: block;
                margin-right: 20px;
                flex-shrink: 0;
            }}
            
            .item-image {{
                width: 80px;
                height: 80px;
                border-radius: 10px;
                object-fit: cover;
                border: 2px solid #e9ecef;
                transition: transform 0.3s ease;
            }}
            
            .item-image:hover {{
                transform: scale(1.05);
            }}
            
            .item-image-placeholder {{
                width: 80px;
                height: 80px;
                border-radius: 10px;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-size: 2em;
            }}
            
            .item-details {{
                flex: 1;
            }}
            
            .item-title {{
                font-size: 1.2em;
                font-weight: 600;
                color: #333;
                margin-bottom: 5px;
            }}
            
            .item-title a {{
                color: #667eea;
                text-decoration: none;
                transition: color 0.3s ease;
            }}
            
            .item-title a:hover {{
                color: #5a6fd8;
                text-decoration: underline;
            }}
            
            .item-description {{
                color: #666;
                font-size: 0.85em;
                line-height: 1.4;
                margin-top: 5px;
                font-style: italic;
            }}
            
            .item-variant {{
                color: #666;
                font-size: 0.9em;
                margin-bottom: 5px;
            }}
            
            .item-price {{
                font-size: 1.1em;
                font-weight: 600;
                color: #667eea;
            }}
            
            .item-quantity {{
                background: #667eea;
                color: white;
                padding: 5px 12px;
                border-radius: 20px;
                font-size: 0.9em;
                font-weight: 600;
                margin-left: 20px;
            }}
            
            .cart-total {{
                background: #f8f9fa;
                padding: 30px;
                text-align: center;
                border-top: 2px solid #eee;
            }}
            
            .total-amount {{
                font-size: 2.5em;
                font-weight: 700;
                color: #667eea;
                margin-bottom: 10px;
            }}
            
            .total-label {{
                color: #666;
                font-size: 1.1em;
                margin-bottom: 20px;
            }}
            
            .action-buttons {{
                display: flex;
                gap: 15px;
                justify-content: center;
                flex-wrap: wrap;
            }}
            
            .btn {{
                padding: 15px 30px;
                border: none;
                border-radius: 25px;
                font-size: 1.1em;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s ease;
                text-decoration: none;
                display: inline-flex;
                align-items: center;
                gap: 10px;
            }}
            
            .btn-whatsapp {{
                background: #25D366;
                color: white;
            }}
            
            .btn-whatsapp:hover {{
                background: #128C7E;
                transform: translateY(-2px);
            }}
            
            .btn-instagram {{
                background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);
                color: white;
            }}
            
            .btn-instagram:hover {{
                transform: translateY(-2px);
            }}
            
            .btn-copy {{
                background: #667eea;
                color: white;
            }}
            
            .btn-copy:hover {{
                background: #5a6fd8;
                transform: translateY(-2px);
            }}
            
            .store-info {{
                background: #f8f9fa;
                padding: 20px;
                text-align: center;
                border-top: 1px solid #eee;
            }}
            
            .store-info h3 {{
                color: #333;
                margin-bottom: 10px;
            }}
            
            .store-info p {{
                color: #666;
                line-height: 1.6;
            }}
            
            .order-instructions {{
                margin-top: 20px;
                padding: 20px;
                background: rgba(255, 255, 255, 0.1);
                border-radius: 10px;
                border-left: 4px solid #667eea;
            }}
            
            .order-instructions h4 {{
                color: white;
                margin-bottom: 15px;
                font-size: 1.1em;
            }}
            
            .order-instructions ol {{
                color: white;
                line-height: 1.8;
                margin-bottom: 20px;
            }}
            
            .order-instructions li {{
                margin-bottom: 8px;
            }}
            
            .contact-options {{
                background: rgba(255, 255, 255, 0.1);
                padding: 15px;
                border-radius: 8px;
                margin-top: 15px;
            }}
            
            .contact-options p {{
                color: white;
                margin: 5px 0;
                font-size: 0.95em;
            }}
            
            @media (max-width: 600px) {{
                .item {{
                    flex-direction: column;
                    text-align: center;
                }}
                
                .item-image {{
                    margin-right: 0;
                    margin-bottom: 15px;
                }}
                
                .item-quantity {{
                    margin-left: 0;
                    margin-top: 10px;
                }}
                
                .action-buttons {{
                    flex-direction: column;
                }}
                
                .btn {{
                    width: 100%;
                    justify-content: center;
                }}
            }}
        </style>
    </head>
    <body>
        <div class="cart-container">
            <div class="cart-header">
                <h1>🛒 My Cart</h1>
                <div class="cart-id">ID: {cart_id}</div>
                <div class="cart-info">
                    <span class="persistent-badge">🔗 Persistent Link</span>
                    <span class="updated-info">Last updated: {datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M:%S')}</span>
                </div>
            </div>
            
            <div class="cart-items">
    """
    
    # Add items to HTML
    for item in cart_data['items']:
        item_name = item.get('product_title', 'Product')
        item_price = item.get('final_price', 0) / 100  # Convert from cents
        item_quantity = item.get('quantity', 1)
        item_image = item.get('product_image')
        item_url = item.get('product_url', '#')
        item_description = item.get('product_description', '')
        
        # Get variant info
        variant_options = item.get('variant_options', [])
        variant_text = ""
        if variant_options:
            valid_variants = [opt for opt in variant_options if opt.get('name') and opt.get('value')]
            if valid_variants:
                variant_text = " - " + ", ".join([f"{opt['name']}: {opt['value']}" for opt in valid_variants])
        
        # Use actual product image if available, otherwise use placeholder
        image_html = ""
        if item_image:
            image_html = f'<img src="{item_image}" alt="{item_name}" class="item-image">'
        else:
            image_html = '<div class="item-image-placeholder">🛍️</div>'
        
        html += f"""
                <div class="item">
                    <a href="{item_url}" target="_blank" class="item-image-link">
                        {image_html}
                    </a>
                    <div class="item-details">
                        <div class="item-title">
                            <a href="{item_url}" target="_blank">{item_name}</a>
                        </div>
                        <div class="item-variant">{variant_text}</div>
                        <div class="item-price">${item_price:.2f}</div>
                        {f'<div class="item-description">{item_description[:100]}{"..." if len(item_description) > 100 else ""}</div>' if item_description else ''}
                    </div>
                    <div class="item-quantity">Qty: {item_quantity}</div>
                </div>
        """
    
    total_price = cart_data['total_price'] / 100  # Convert from cents
    
    html += f"""
            </div>
            
            <div class="cart-total">
                <div class="total-label">Total Amount</div>
                <div class="total-amount">${total_price:.2f}</div>
                
                <div class="action-buttons">
                    <a href="https://wa.me/2348189880899?text=Hi MamaTega! I have items in my cart: {cart_id}. Can you help me complete my order?" class="btn btn-whatsapp">
                        📱 WhatsApp
                    </a>
                    <a href="https://www.instagram.com/mamategacosmeticsandspa/" class="btn btn-instagram">
                        📸 Instagram
                    </a>
                    <button onclick="copyCartLink()" class="btn btn-copy">
                        📋 Copy Link
                    </button>
                </div>
            </div>
            
            <div class="store-info">
                <h3>📍 MamaTega Cosmetics</h3>
                <p>Tejuosho Ultra Modern Shopping Centre, Mosque Plaza, Yaba, Lagos</p>
                <p>🕒 Mon–Sat: 8AM–8PM | Sun: 1PM–7PM</p>
                
                <div class="order-instructions">
                    <h4>📋 How to Order:</h4>
                    <ol>
                        <li><strong>Copy this cart link</strong> using the button above</li>
                        <li><strong>Open WhatsApp</strong> and message us at +234 818 988 0899</li>
                        <li><strong>Paste the cart link</strong> in your message</li>
                        <li><strong>Add any special requests</strong> or questions</li>
                        <li><strong>We'll confirm your order</strong> and arrange delivery</li>
                    </ol>
                    
                    <div class="contact-options">
                        <p><strong>📱 WhatsApp:</strong> +234 818 988 0899</p>
                        <p><strong>📸 Instagram:</strong> @mamategacosmeticsandspa</p>
                        <p><strong>🏪 Visit us:</strong> Tejuosho Ultra Modern Shopping Centre</p>
                    </div>
                </div>
            </div>
        </div>
        
        <script>
            function copyCartLink() {{
                navigator.clipboard.writeText(window.location.href).then(function() {{
                    alert('Cart link copied to clipboard!');
                }});
            }}
        </script>
    </body>
    </html>
    """
    
    return html

if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=int(os.getenv("PORT", "5050")),
        debug=True
    )