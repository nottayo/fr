process.on('unhandledRejection', err => {
  console.error('[UNHANDLED REJECTION]', err);
});
process.on('uncaughtException', err => {
  console.error('[UNCAUGHT EXCEPTION]', err);
});
console.log('SERVER.JS LOADED');
// --- Imports ---
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs-extra');
const path = require('path');
// Node 18+ has fetch built-in
require('dotenv').config();
const Redis = require('ioredis');
const redis = new Redis();
const supabase = require('./supabase');
const config = require('./config');
const CircuitBreaker = require('opossum');
const OpenAI = require('openai');
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const { retry, loadCartsFromStorage } = require('./utils');
const { LRUCache } = require('lru-cache');
const shortCache = new LRUCache({ max: 500 });
const prom = require('prom-client');
const tokenCounter = new prom.Counter({
  name: 'openai_tokens_total',
  help: 'Total OpenAI tokens used',
  labelNames: ['model']
});
const crypto = require('crypto');
const { RateLimiterRedis } = require('rate-limiter-flexible');
const { createClient } = require('redis');
const { z } = require('zod');
const Env = z.object({
  OPENAI_API_KEY: z.string().min(1),
  SHOPIFY_ADMIN_API: z.string().min(1),
  NODE_ENV: z.enum(['development', 'production', 'test'])
}).parse(process.env);
const { Unleash } = require('unleash-client');
const pino = require('pino');
const { v4: uuid } = require('uuid');
const { isProductIntent } = require('./chat-reasoning');
const { isBrandInStock, getProductsByBrand } = require('./readCatalogue');
const Fuse = require('fuse.js');
const { PRODUCTS, byBrand } = require('./readCatalogue');
const fuse = new Fuse(PRODUCTS, {
  keys: ['title', 'brand', 'slug'],
  threshold: 0.3
});

// --- Logging ---
const log = pino({ level: 'info' });

// --- Prometheus Metrics ---

// --- Caching for Short Prompts ---
function cacheKey(msgs) {
  return JSON.stringify(msgs);
}
async function cachedChat(msgs) {
  const key = cacheKey(msgs);
  if (shortCache.has(key)) return shortCache.get(key);
  let resp;
  try {
    resp = await openai.chat.completions.create({ model: 'gpt-4o', messages: msgs });
  } catch (e) {
    if (e.status === 404 || (e.message && e.message.includes('model'))) {
      // Fallback to gpt-3.5-turbo if gpt-4o is not available
      resp = await openai.chat.completions.create({ model: 'gpt-3.5-turbo', messages: msgs });
    } else {
      throw e;
    }
  }
  if (msgs.at(-1).content.length <= 30) shortCache.set(key, resp);
  return resp;
}

// --- Redis Rate Limiter ---
let rate;
if (process.env.REDIS_URL) {
  const { RateLimiterRedis } = require('rate-limiter-flexible');
  const { createClient } = require('redis');
  const redisClient = createClient({ url: process.env.REDIS_URL });
  redisClient.connect();
  rate = new RateLimiterRedis({
    storeClient: redisClient,
    keyPrefix: 'ask',
    points: 20,
    duration: 60,
    execEvenly: false
  });
} else {
  const { RateLimiterMemory } = require('rate-limiter-flexible');
  rate = new RateLimiterMemory({ points: 20, duration: 60 });
}

async function rateLimit(req, res, next) {
  if (process.env.NODE_ENV === 'development') return next();
  try { await rate.consume(req.ip); next(); }
  catch { res.status(429).send('Too many requests, cool down'); }
}

// --- Express App Setup ---
const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// --- Correlation ID Middleware ---
app.use((req, _res, next) => {
  req.id = uuid();
  req.start = Date.now();
  next();
});

// --- Logging Middleware ---
app.use((req, res, next) => {
  res.on('finish', () => {
    log.info({
      trace_id: req.id,
      method: req.method,
      path: req.originalUrl,
      status: res.statusCode,
      dur_ms: Date.now() - req.start
    });
  });
  next();
});

// --- HMAC Verify Middleware ---
function verifyHMAC(req, res, next) {
  console.log('verifyHMAC called');
  if (process.env.NODE_ENV === 'development' || req.hostname === 'localhost' || req.hostname === '127.0.0.1') {
    return next();
  }
  const sig = req.headers['x-signature'];
  const body = JSON.stringify(req.body);
  const hash = crypto.createHmac('sha256', process.env.FRONTEND_SECRET).update(body).digest('hex');
  if (sig !== hash) return res.status(401).end('bad sig');
  next();
}

// --- Rate Limit Middleware ---
async function rateLimit(req, res, next) {
  if (process.env.NODE_ENV === 'development') {
    return next();
  }
  try {
    await rate.consume(req.ip);
    next();
  } catch {
    res.status(429).send('Too many requests, cool down');
  }
}

// --- Metrics Endpoint ---
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', prom.register.contentType);
  res.end(await prom.register.metrics());
});

// --- OpenAPI Endpoint ---
app.get('/openapi.json', (req, res) => {
  res.json({
    openapi: '3.0.0',
    info: { title: 'MamaTega Assistant API', version: '1.0.0' },
    paths: {
      '/ask': { post: { summary: 'Chat endpoint', responses: { '200': { description: 'OK' } } } }
    }
  });
});

// --- Models Endpoint ---
const ALLOWED_MODELS = [
  'ft:gpt-3.5-turbo-0125:personal::BumeQqW6',
  'ft:gpt-3.5-turbo-0125:personal::BunGDkYK'
];
app.get('/models', (req, res) => {
  res.json({ models: ALLOWED_MODELS });
});

// --- Cors Options ---
const corsOptions = {
  origin: [
    'https://shopmamatega.com',
    'https://frontend-ddxx6bhas-tayos-projects-cec8e285.vercel.app',
    'http://localhost:3000'
  ],
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Cache-Control', 'Expires', 'Pragma', 'Authorization'],
  credentials: true,
  preflightContinue: false,
  optionsSuccessStatus: 204
};
app.use(cors(corsOptions));

// --- Static Files ---
app.use('/mama--tega.png', express.static(path.join(__dirname, '../mama--tega.png')));

// --- Request Logging Middleware ---
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    log.info({
      trace_id: req.id,
      method: req.method,
      url: req.originalUrl,
      status: res.statusCode,
      duration,
      ip: req.ip,
      userAgent: req.headers['user-agent']
    });
  });
  next();
});

// ─────────────────────────────────────────────────────────────
// Configuration & Logging
// ─────────────────────────────────────────────────────────────
const SHOPIFY_DOMAIN = process.env.SHOPIFY_STORE_URL || "shopmamatega.com";
const SHOPIFY_ADMIN_TOKEN = process.env.SHOPIFY_ADMIN_API;
const EMBEDS_PATH = process.env.EMBEDDINGS_PATH || "./product_embeddings.json";
const BEHAVIOR_RULES_PATH = "behavior_rules.json";
const BRANDS_CSV_PATH = path.join(__dirname, "Brands.csv");
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const SHOPIFY_STOREFRONT_API = "https://shopmamatega.com/api/2023-04/graphql.json";
const STOREFRONT_TOKEN = process.env.SHOPIFY_STOREFRONT_TOKEN;
const CART_STORAGE_FILE = 'cart_storage.json';

// ─────────────────────────────────────────────────────────────
// In-memory Stores
// ─────────────────────────────────────────────────────────────
let chatHistories = {};   // session_id → chat history
let lastResults = {};     // session_id → last product list
const VAGUE_INPUTS = ["smh", "lol", "hmm", "idk", "???", "what", "help", "eh", "umm", "uh", "huh"];

// In-memory chat history and user context store
const userContexts = {}; // sessionKey -> {name, lastResults, ...}

// ─────────────────────────────────────────────────────────────
// Load/Save Cart Storage
// ─────────────────────────────────────────────────────────────

// ─────────────────────────────────────────────────────────────
// Load Product Embeddings & Behavior Rules
// ─────────────────────────────────────────────────────────────

// ─────────────────────────────────────────────────────────────
// Utility Functions
// ─────────────────────────────────────────────────────────────

// Helper to get unique brands from products
function getUniqueBrands(products, limit = 10) {
  const brandSet = new Set();
  for (const p of products) {
    if (p.brand && p.brand.trim()) brandSet.add(p.brand.trim());
    // Fallback: try to extract brand from title if not present
    else if (p.title) {
      const titleWords = p.title.split(' ');
      if (titleWords.length > 0) brandSet.add(titleWords[0].trim());
    }
    if (brandSet.size >= limit) break;
  }
  return Array.from(brandSet).slice(0, limit);
}

// Helper to robustly detect brand list queries
function isBrandListQuery(text) {
  const patterns = [
    /list\s*\d*\s*brands/i,
    /show me all brands/i,
    /what brands do you (carry|have|sell|stock|offer)/i,
    /brands (available|in stock|you have|you carry|you sell)/i,
    /brands for [a-z ]+/i,
    /brands\?/i,
    /brand list/i,
    /brands are there/i,
    /brands you stock/i,
    /brands you offer/i,
    /brands you recommend/i
  ];
  return patterns.some(p => p.test(text));
}

// Helper to get next set of brands for pagination
function getNextBrands(sessionKey, allBrands, limit = 10) {
  const lastIndex = lastResults[sessionKey]?.lastBrandIndex || 0;
  const nextBrands = allBrands.slice(lastIndex, lastIndex + limit);
  lastResults[sessionKey] = {
    ...lastResults[sessionKey],
    lastBrandIndex: lastIndex + limit
  };
  return nextBrands;
}

// --- Helper for OpenAI call with retry and model fallback ---
async function callOpenAIWithRetry(payload, retries = 2) {
  const openai = require('openai');
  let primary = process.env.OPENAI_MODEL || 'gpt-4o';
  let fallback = 'gpt-3.5-turbo';
  for (let i = 0; i <= retries; i++) {
    try {
      return await openai.chat.completions.create({ ...payload, model: primary });
    } catch (err) {
      const code = err?.status || err?.code;
      if (i === retries || ![429, 500, 'rate_limit_exceeded'].includes(code)) {
        if (primary !== fallback) {
          // Try fallback model
          try {
            return await openai.chat.completions.create({ ...payload, model: fallback });
          } catch (err2) {
            throw err2;
          }
        }
        throw err;
      }
      await new Promise(r => setTimeout(r, 800 * (i + 1)));
    }
  }
}

// Hybrid search using Supabase
async function supabaseSearch(query, embedding) {
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_KEY) return null;
  const { data, error } = await supabase.rpc('hybrid_product_search', {
    query_text: query,
    query_embedding: embedding
  });
  if (error) {
    console.error('[Supabase Search Error]', error);
    return null;
  }
  return data;
}

// ─────────────────────────────────────────────────────────────
// API Endpoints
// ─────────────────────────────────────────────────────────────

// Health endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// --- Blue-Green Healthz Endpoint ---
app.get('/healthz', async (_req, res) => {
  try {
    const t0 = Date.now();
    await openai.models.list({ timeout: 2000 });
    return res.json({ ok: true, upstream_ms: Date.now() - t0 });
  } catch {
    return res.status(503).json({ ok: false });
  }
});

// Main AI chat endpoint (mocked for now)
app.post('/ask', rateLimit, async (req, res) => {
  try {
    // Build messages array from history + prompt, or from messages
    let messages = req.body.messages;
    if (!messages && Array.isArray(req.body.history)) {
      messages = [...req.body.history];
      if (req.body.prompt) {
        messages.push({ role: 'user', content: req.body.prompt });
      }
    }
    if (!messages && req.body.prompt) {
      messages = [{ role: 'user', content: req.body.prompt }];
    }
    // Filter out invalid messages
    messages = messages.filter(
      m => m && typeof m.role === 'string' && typeof m.content === 'string' && m.content.trim() !== ''
    );
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'No valid messages provided' });
    }
    const sessionId = req.body.sessionId;
    // --- Fuzzy product/brand check logic ---
    const lastUserMsg = messages.slice().reverse().find(m => m.role === 'user');
    if (lastUserMsg) {
      const prompt = lastUserMsg.content.toLowerCase();
      const carryRegex = /(do you (sell|carry|stock)|have you).*?\b([\w\s'-]{2,})\b/;
      const match = prompt.match(carryRegex);
      if (match) {
        const query = match[3].trim();
        const hits  = fuse.search(query).filter(h => h.item.available === true || h.item.available === 'true');
        if (hits.length) {
          const examples = hits.slice(0,5).map(h => `• ${h.item.title}`).join('\n');
          return res.json({
            answer: `Yes – we currently have:\n${examples}\n\nWant me to reserve any for you? 😊`
          });
        }
        // Else fall through, but tell GPT we don’t have it:
        messages.unshift({ role: 'system', content: `We do NOT stock "${query}". If user asks for it, offer alternatives.` });
      }
    }
    // --- End fuzzy product/brand check logic ---
    let answer;
    try {
      answer = await openai.chat.completions.create({ model: 'gpt-4o', messages });
    } catch (e) {
      // Fallback to gpt-3.5-turbo if gpt-4o is not available
      answer = await openai.chat.completions.create({ model: 'gpt-3.5-turbo', messages });
    }
    res.json({ answer: answer.choices[0].message.content });
    if (sessionId) await maybeSummarise(sessionId);
  } catch (err) {
    // ───── Better logging ─────
    console.error('[ASK] OpenAI error', {
      status:  err.status,
      message: err.message,
      body:    err.error,        // most useful
      stack:   err.stack
    });
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create or update cart page
app.post('/api/cart/create', (req, res) => {
  try {
    const { items = [], user_info = {}, existing_cart_id = null } = req.body;
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'No items provided' });
    }
    
    let cartId = existing_cart_id;
    let isNewCart = false;
    
    // Check if we have an existing cart ID to update
    if (cartId && userCarts[cartId]) {
      const existingCart = userCarts[cartId];
      const now = new Date();
      const expiryTime = new Date(existingCart.expires_at);
      
      // If cart hasn't expired, update it
      if (now <= expiryTime) {
        // Update existing cart with new items
        existingCart.items = items;
        existingCart.total_items = items.reduce((sum, item) => sum + (item.quantity || 1), 0);
        existingCart.total_price = items.reduce((sum, item) => sum + (item.final_price || 0), 0);
        existingCart.updated_at = new Date().toISOString();
        
        userCarts[cartId] = existingCart;
        saveCartsToStorage();
        
        return res.json({
          cart_id: cartId,
          cart_url: `/cart/${cartId}`,
          expires_at: existingCart.expires_at,
          message: 'Cart updated successfully'
        });
      }
    }
    
    // Create new cart if no existing cart or cart expired
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 8);
    cartId = `NG${timestamp}${random}`;
    isNewCart = true;
    
    // Calculate expiry time (72 hours from now)
            const expiryTime = new Date(Date.now() + (30 * 24 * 60 * 60 * 1000));
    
    const cartData = {
      cart_id: cartId,
      items: items,
      user_info: user_info,
      created_at: new Date().toISOString(),
      expires_at: expiryTime.toISOString(),
      total_items: items.reduce((sum, item) => sum + (item.quantity || 1), 0),
      total_price: items.reduce((sum, item) => sum + (item.final_price || 0), 0)
    };
    
    // Store cart data (in production, use a database)
    userCarts[cartId] = cartData;
    saveCartsToStorage();
    
    res.json({
      cart_id: cartId,
      cart_url: `/cart/${cartId}`,
      expires_at: expiryTime.toISOString(),
      message: isNewCart ? 'Cart created successfully' : 'Cart updated successfully'
    });
  } catch (e) {
    console.error('Error creating cart:', e.message);
    res.status(500).json({ error: 'Failed to create cart' });
  }
});

// Get cart page HTML
app.get('/cart/:cartId', (req, res) => {
  // Add cache-busting headers
  res.set({
    'Cache-Control': 'no-cache, no-store, must-revalidate',
    'Pragma': 'no-cache',
    'Expires': '0'
  });
  
  const { cartId } = req.params;
  const cart = userCarts[cartId];
  
  if (!cart) {
    return res.status(404).send(`
      <html>
        <head><title>Cart Not Found</title></head>
        <body style="font-family: Arial, sans-serif; text-align: center; padding: 50px;">
          <h1>Cart Not Found</h1>
          <p>This cart link has expired or doesn't exist.</p>
          <p>Cart links expire after 72 hours for security.</p>
        </body>
      </html>
    `);
  }
  
  // Check if cart has expired
  const now = new Date();
  const expiryTime = new Date(cart.expires_at);
  
  if (now > expiryTime) {
    delete userCarts[cartId];
    saveCartsToStorage();
    return res.status(410).send(`
      <html>
        <head><title>Cart Expired</title></head>
        <body style="font-family: Arial, sans-serif; text-align: center; padding: 50px;">
          <h1>Cart Expired</h1>
          <p>This cart link has expired (72 hours limit).</p>
          <p>Please ask the customer to create a new cart link.</p>
        </body>
      </html>
    `);
  }
  
  // Calculate time remaining
  const timeRemaining = expiryTime - now;
  const daysRemaining = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
  const hoursRemaining = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutesRemaining = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
  
  // Generate HTML for cart page
          const cartItemsHTML = cart.items.map((item, index) => {
          const color = item.variant_options?.find(v => v.name.toLowerCase() === 'color')?.value || 'Natural';
          const status = 'Online Cart';
          const colorHex = color.toLowerCase() === 'red' ? '#ff0000' : '#8B4513';
          
          return `
            <div class="cart-item">
              <div class="item-title">${item.product_title || item.title}</div>
              <div class="item-variant">
                Color: ${color}
                <div class="color-swatch" style="background-color: ${colorHex};"></div>
              </div>
              <div class="item-quantity-price">
                <span class="item-quantity">${item.quantity || 1}x</span>
                <span class="item-price">₦${((item.final_price || 0) / 100).toFixed(2)}</span>
              </div>
              <div class="item-status">${status}</div>
            </div>
          `;
        }).join('');
  
  const totalPrice = (cart.total_price / 100).toFixed(2);
  
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Cart - ${cartId}</title>
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <link href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet">
      <style>
        @font-face {
          font-family: 'FivoSans-Light';
          src: url('https://fonts.cdnfonts.com/css/fivo-sans') format('woff2');
          font-weight: 300;
          font-style: normal;
        }
        
        @font-face {
          font-family: 'WorkM';
          src: url('https://fonts.cdnfonts.com/css/workm') format('woff2');
          font-weight: normal;
          font-style: normal;
        }
        
        @font-face {
          font-family: 'Manrope-SemiBold';
          src: url('https://fonts.googleapis.com/css2?family=Manrope:wght@600&display=swap');
          font-weight: 600;
          font-style: normal;
        }
        
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        body { 
          font-family: 'FivoSans-Light', -apple-system, BlinkMacSystemFont, sans-serif; 
          background: transparent;
          min-height: 100vh;
          padding: 20px;
          color: #e0e0e0;
          position: relative;
        }
        
        body::before {
          content: '';
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: 
            radial-gradient(circle at 20% 80%, rgba(255, 255, 255, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.03) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(255, 255, 255, 0.04) 0%, transparent 50%);
          pointer-events: none;
          z-index: -1;
        }
        
        .container { 
          max-width: 600px; 
          margin: 10px auto; 
          background: rgba(0, 0, 0, 0.9);
          backdrop-filter: blur(25px);
          -webkit-backdrop-filter: blur(25px);
          border-radius: 16px; 
          overflow: hidden;
          box-shadow: 
            0 25px 45px rgba(0, 0, 0, 0.5),
            inset 0 1px 0 rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.1);
          position: relative;
        }
        
        .container::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, transparent 50%);
          pointer-events: none;
          z-index: 0;
        }
        
        .header { 
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          color: #e0e0e0;
          padding: 20px 20px;
          text-align: center;
          border-bottom: 1px solid rgba(255, 255, 255, 0.2);
          position: relative;
          z-index: 1;
        }
        
        .logo { 
          margin-bottom: 30px;
          text-align: center;
        }
        
        .logo-text {
          font-family: 'CraftworkGrotesk-Medium', sans-serif;
          font-size: 18px;
          font-weight: 500;
          color: #e0e0e0;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        .customer-cart {
          font-family: 'CraftworkGrotesk-Medium', sans-serif;
          font-size: 16px;
          font-weight: 500;
          color: #e0e0e0;
          margin-bottom: 10px;
          text-align: center;
        }
        
        .cart-id { 
          background: rgba(255, 255, 255, 0.1); 
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
          padding: 12px 20px; 
          border-radius: 12px; 
          font-family: 'CraftworkGrotesk-Medium', sans-serif; 
          color: #e0e0e0; 
          margin: 15px 0;
          font-size: 16px;
          font-weight: 500;
          border: 1px solid rgba(255, 255, 255, 0.3);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        }
        
        .content {
          padding: 20px;
          background: linear-gradient(218deg, #3a3a3a, #262626);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          position: relative;
          z-index: 1;
        }
        
        .important-notice {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          padding: 25px;
          border-radius: 16px;
          margin: 25px 0;
          box-shadow: 
            0 8px 32px rgba(0, 0, 0, 0.2),
            inset 0 1px 0 rgba(255, 255, 255, 0.2);
          position: relative;
          overflow: hidden;
          z-index: 1;
        }
        

        
        .important-notice h2 {
          font-family: 'CraftworkGrotesk-Medium', sans-serif;
          color: #e0e0e0;
          margin-bottom: 15px;
          font-size: 14px;
          font-weight: 500;
          text-transform: none;
          letter-spacing: 0.5px;
        }
        
        .important-notice p {
          font-family: 'FivoSans-Light', sans-serif;
          color: #e0e0e0;
          line-height: 1.6;
          margin-bottom: 15px;
          font-size: 13px;
        }
        
        .contact-methods {
          margin-top: 20px;
        }
        
        .contact-methods .contact-item {
          font-family: 'FivoSans-Light', sans-serif;
          margin: 8px 0;
          color: #e0e0e0;
          line-height: 1.5;
          font-size: 12px;
        }
        
        .copy-link-section {
          text-align: center;
          margin: 20px 0;
          padding: 20px;
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-radius: 16px;
          box-shadow: 
            0 15px 35px rgba(0, 0, 0, 0.2),
            inset 0 1px 0 rgba(255, 255, 255, 0.3);
          position: relative;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.3);
          z-index: 1;
        }
        
        .cart-info-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
          gap: 15px;
        }
        
        .cart-info {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 10px;
          flex: 1;
        }
        
        .cart-info-text {
          font-family: 'CraftworkGrotesk-Medium', sans-serif;
          font-weight: 600;
          font-size: 14px;
          color: #e0e0e0;
          white-space: nowrap;
        }
        
        .cart-expiry {
          font-family: 'FivoSans-Light', sans-serif;
          font-size: 11px;
          color: #b0b0b0;
          white-space: nowrap;
        }
        
        .copy-link-section::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 200px;
          height: 200px;
          background: radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%);
          border-radius: 50%;
          animation: pulse 2s ease-in-out infinite;
          z-index: -1;
        }
        
        @keyframes pulse {
          0%, 100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0.3;
          }
          50% {
            transform: translate(-50%, -50%) scale(1.2);
            opacity: 0.6;
          }
        }
        

        
        .copy-link-btn {
          font-family: 'CraftworkGrotesk-Medium', sans-serif;
          background: linear-gradient(135deg, #0066ff, #0052cc) !important;
          color: #ffffff;
          border: none;
          padding: 12px 24px;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          margin-bottom: 10px;
          position: relative;
          z-index: 2;
          box-shadow: 
            0 0 20px rgba(0, 102, 255, 0.6),
            0 0 40px rgba(0, 102, 255, 0.4),
            0 0 60px rgba(0, 102, 255, 0.2);
        }
        
        .copy-link-btn:hover {
          background: linear-gradient(135deg, #0052cc, #003d99) !important;
          transform: translateY(-2px);
          box-shadow: 
            0 0 30px rgba(0, 102, 255, 0.8),
            0 0 60px rgba(0, 102, 255, 0.6),
            0 0 90px rgba(0, 102, 255, 0.4);
        }
        
        .copy-instructions {
          font-family: 'FivoSans-Light', sans-serif;
          color: #e0e0e0;
          font-size: 14px;
          margin: 0;
          position: relative;
          z-index: 1;
          opacity: 0.9;
        }
        
        .expiry-warning { 
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          padding: 20px;
          border-radius: 16px;
          margin: 20px 0;
          position: relative;
          overflow: hidden;
          font-family: 'FivoSans-Light', sans-serif;
          color: #e0e0e0;
          box-shadow: 
            0 8px 32px rgba(0, 0, 0, 0.2),
            inset 0 1px 0 rgba(255, 255, 255, 0.2);
          z-index: 1;
        }
        
        .expiry-warning::before {
          content: '⏰';
          position: absolute;
          top: 10px;
          right: 15px;
          font-size: 24px;
          opacity: 0.3;
        }
        
        .instructions { 
          background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%);
          border: 1px solid #10b981;
          padding: 25px;
          border-radius: 16px;
          margin: 25px 0;
        }
        
        .instructions h3 {
          color: #065f46;
          margin-bottom: 15px;
          font-size: 18px;
        }
        
        .instructions ol {
          padding-left: 20px;
        }
        
        .instructions li {
          margin: 8px 0;
          color: #047857;
          line-height: 1.6;
        }
        
        .cart-items {
          margin: 30px 0;
        }
        
        .cart-items h2 {
          font-family: 'CraftworkGrotesk-Medium', sans-serif;
          color: #e0e0e0;
          margin-bottom: 20px;
          font-size: 24px;
          font-weight: 500;
        }
        
        .cart-item {
          border: 1px solid rgba(255, 255, 255, 0.2);
          padding: 20px;
          margin: 15px 0;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
          box-shadow: 
            0 8px 32px rgba(0, 0, 0, 0.1),
            inset 0 1px 0 rgba(255, 255, 255, 0.2);
          position: relative;
          z-index: 1;
        }
        

        
        .item-title {
          font-family: 'CraftworkGrotesk-Medium', sans-serif;
          font-size: 16px;
          font-weight: 500;
          color: #e0e0e0;
          margin-bottom: 6px;
        }
        
        .item-variant {
          font-family: 'FivoSans-Light', sans-serif;
          color: #b0b0b0;
          font-size: 13px;
          margin: 4px 0;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .color-swatch {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .item-quantity-price {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 8px;
        }
        
        .item-quantity {
          font-family: 'FivoSans-Light', sans-serif;
          color: #b0b0b0;
          font-size: 13px;
        }
        
        .item-price {
          font-family: 'CraftworkGrotesk-Medium', sans-serif;
          font-weight: 500;
          color: #e0e0e0;
          font-size: 15px;
        }
        
        .item-status {
          position: absolute;
          top: 15px;
          right: 15px;
          background: rgba(255, 255, 255, 0.1);
          color: #e0e0e0;
          padding: 4px 12px;
          border-radius: 12px;
          font-size: 11px;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .price-notice {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          padding: 20px;
          border-radius: 16px;
          margin: 20px 0;
          text-align: center;
          font-family: 'FivoSans-Light', sans-serif;
          color: #e0e0e0;
          font-size: 14px;
          box-shadow: 
            0 8px 32px rgba(0, 0, 0, 0.2),
            0 0 20px rgba(255, 255, 255, 0.1),
            0 0 40px rgba(255, 255, 255, 0.05),
            inset 0 1px 0 rgba(255, 255, 255, 0.2);
          z-index: 1;
          animation: priceGlow 3s ease-in-out infinite alternate;
        }
        
        @keyframes priceGlow {
          0% {
            box-shadow: 
              0 8px 32px rgba(0, 0, 0, 0.2),
              0 0 20px rgba(255, 255, 255, 0.1),
              0 0 40px rgba(255, 255, 255, 0.05),
              inset 0 1px 0 rgba(255, 255, 255, 0.2);
          }
          100% {
            box-shadow: 
              0 8px 32px rgba(0, 0, 0, 0.2),
              0 0 30px rgba(255, 255, 255, 0.2),
              0 0 60px rgba(255, 255, 255, 0.1),
              inset 0 1px 0 rgba(255, 255, 255, 0.2);
          }
        }
        

        

        
        .footer {
          text-align: center;
          padding: 20px;
          color: #e0e0e0;
          font-size: 16px;
          font-weight: 500;
          border-top: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
          font-family: 'CraftworkGrotesk-Medium', sans-serif;
          position: relative;
          z-index: 1;
        }
        
        @media (max-width: 768px) {
          body { padding: 10px; }
          .container { border-radius: 16px; }
          .header { padding: 20px 15px; }
          .content { padding: 15px; }
          
          .cart-info-row {
            flex-direction: column;
            align-items: stretch;
            gap: 15px;
          }
          
          .cart-info {
            flex-direction: column;
            align-items: flex-start;
            gap: 8px;
            width: 100%;
          }
          
          .cart-info-text {
            font-size: 16px;
            line-height: 1.4;
            width: 100%;
            text-align: left;
            white-space: normal;
          }
          
          .cart-expiry {
            font-size: 14px;
            color: #888;
            margin-top: 5px;
          }
          
          .copy-link-btn {
            padding: 12px 20px;
            font-size: 14px;
            width: 100%;
            max-width: none;
            margin: 0;
            justify-content: center;
            border-radius: 8px;
          }
          
          .copy-instructions {
            font-size: 12px;
            text-align: center;
          }
          
          .cart-item { 
            flex-direction: column; 
            align-items: flex-start;
            gap: 10px;
            padding: 15px;
            text-align: left;
          }
          
          .item-details {
            width: 100%;
            display: flex;
            flex-direction: column;
            gap: 8px;
          }
          
          .item-name {
            font-size: 16px;
            font-weight: 600;
            margin-bottom: 5px;
          }
          
          .item-status {
            display: inline-block;
            margin-left: 0;
            margin-top: 5px;
          }
          
          .item-color {
            font-size: 14px;
            margin-top: 5px;
          }
          
          .item-price {
            font-size: 16px;
            font-weight: 600;
            margin-top: 10px;
            align-self: flex-start;
          }
          
          .item-image { 
            margin: 10px 0 0 0; 
          }
          
          .contact-buttons { 
            flex-direction: column; 
          }
          
          .contact-btn { 
            width: 100%; 
            justify-content: center; 
          }
          
          .cart-items h2 {
            font-size: 20px;
          }
          
          .important-notice {
            padding: 15px;
          }
          
          .contact-methods {
            gap: 8px;
          }
          
          .contact-item {
            font-size: 13px;
          }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">
                            <div class="logo-text">MamaTega</div>
          </div>
          <h1 class="customer-cart">Customer Cart</h1>
          <div class="cart-id">Cart ID: ${cartId}</div>
        </div>
        
        <div class="content">
                  <div class="copy-link-section">
          <div class="cart-info-row">
            <div class="cart-info">
              <span class="cart-info-text">Here is my cart (${cart.total_items} items)</span>
              <span class="cart-expiry">Expires: ${daysRemaining > 0 ? daysRemaining + 'd' : hoursRemaining + 'h'}</span>
            </div>
            <button class="copy-link-btn" onclick="copyCartLink()">
              📋 Copy Link
            </button>
          </div>
          <p class="copy-instructions">Click to copy this cart link and share it with a team member</p>
        </div>
          

          
          <div class="cart-items">
            <h2>🛒 Cart Items (${cart.total_items} items)</h2>
            ${cartItemsHTML}
          </div>
          
          <div class="price-notice">
            <p><strong>Note:</strong> Prices shown may not be the same at checkout due to fluctuating exchange rates. Please contact us for accurate pricing.</p>
          </div>
          
          <div class="important-notice">
            <h2>Important Notice: Placing Orders</h2>
            <p>Due to fluctuating exchange rates, checkout is suspended. Contact us for accurate pricing and availability.</p>
            
            <div class="contact-methods">
              <div class="contact-item">
                <strong>Hours:</strong> Mon-Sat 8AM-8PM | Sun 1PM-7PM
              </div>
              <div class="contact-item">
                <strong>Store:</strong> ${config.STORE_ADDRESS}
              </div>
              <div class="contact-item">
                <strong>Live Chat:</strong> Click the chat button below
              </div>
              <div class="contact-item">
                <strong>WhatsApp:</strong> ${config.WHATSAPP_NUMBER} | ${config.WHATSAPP_NUMBER_2}
              </div>
              <div class="contact-item">
                <strong>Instagram:</strong> ${config.INSTAGRAM_HANDLE}
              </div>
              <div class="contact-item">
                <strong>Email:</strong> ${config.EMAIL_ADDRESS}
              </div>
            </div>
          </div>
        </div>
        
        <div class="footer">
          <p>© 2025 MamaTega Cosmetics. All rights reserved.</p>
        </div>
      </div>
      
      <script>
        function getTimeRemaining(expiryDate) {
          const now = new Date();
          const expiry = new Date(expiryDate);
          const diff = expiry - now;
          
          if (diff <= 0) return 'Expired';
          
          const days = Math.floor(diff / (1000 * 60 * 60 * 24));
          const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
          
          if (days > 0) {
            return days + 'd';
          } else if (hours > 0) {
            return hours + 'h';
          } else {
            return minutes + 'm';
          }
        }
        
        function copyCartLink() {
          const cartUrl = window.location.href;
          navigator.clipboard.writeText(cartUrl).then(() => {
            const btn = document.querySelector('.copy-link-btn');
            const originalText = btn.innerHTML;
            btn.innerHTML = '✅ Link Copied!';
            btn.style.background = 'rgba(40, 167, 69, 0.9)';
            setTimeout(() => {
              btn.innerHTML = originalText;
              btn.style.background = 'rgba(41, 41, 41, 0.9)';
            }, 2000);
          }).catch(err => {
            console.error('Failed to copy link:', err);
            alert('Failed to copy link. Please copy manually: ' + cartUrl);
          });
        }
      </script>
    </body>
    </html>
  `;
  
  res.send(html);
});

// GET /api/products_by_handles
app.get('/api/products_by_handles', async (req, res) => {
  try {
    const handles = req.query.handles || '';
    const handleList = handles.split(',').map(h => h.trim()).filter(Boolean);
    if (!handleList.length) return res.json([]);
    // Build GraphQL query
    const queries = handleList.map((handle, i) => `h${i}: productByHandle(handle: \"${handle}\") { id title handle description onlineStoreUrl featuredImage { url altText } priceRange { minVariantPrice { amount currencyCode } } }`).join('\n');
    const query = `{${queries}}`;
    const headers = {
      'X-Shopify-Storefront-Access-Token': STOREFRONT_TOKEN,
      'Content-Type': 'application/json'
    };
    const resp = await fetch(SHOPIFY_STOREFRONT_API, {
      method: 'POST',
      headers,
      body: JSON.stringify({ query })
    });
    const data = await resp.json();
    const products = Object.values(data.data || {}).filter(Boolean);
    res.json(products);
  } catch (e) {
    console.error('Error fetching products by handles:', e.message);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// Root route
app.get('/', (req, res) => {
    res.send('MamaTega Cosmetics AI Backend (Node.js) is running!');
});

// Move error handlers to the end
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err.stack || err);
  log.error(`Unhandled error: ${err.stack || err}`);
  res.status(500).json({ error: 'Internal server error' });
});

// ─────────────────────────────────────────────────────────────
// Start Server
// ─────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5001;
const processStartTime = Date.now();

// Load carts from storage on startup
loadCartsFromStorage();

app.listen(PORT, () => {
    log.info(`🚀 Node.js MamaTega Cosmetics AI Backend running on port ${PORT}`);
}); 

function sendTyping(res) {
  res.write('event: typing\ndata: ' + Date.now() + '\n\n');
}

async function maybeSummarise(sessionId) {
  const hist = await redis.lrange(`hist:${sessionId}`, 0, -1);
  if (hist.length > 0 && hist.length % 10 === 0) {
    const summary = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: 'Summarise in 3 sentences' },
        ...hist.map(c => JSON.parse(c))
      ]
    });
    await redis.set(`sum:${sessionId}`, summary.choices[0].message.content);
  }
} 


