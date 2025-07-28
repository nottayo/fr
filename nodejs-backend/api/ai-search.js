// Vercel Serverless Function for AI Search
// This replaces your Flask AI backend

import Fuse from 'fuse.js';
import fs from 'fs';
import path from 'path';
import Papa from 'papaparse';
import { brandFuse } from '../readCatalogue.js';
import OpenAI from 'openai';
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Load real product catalogue from CSV
const csv = fs.readFileSync(path.join(__dirname, '../../productname.csv'), 'utf8');
const { data } = Papa.parse(csv, { header: true });
// Add price to PRODUCTS if available in CSV
const PRODUCTS = data.map(r => ({
  title : r.title.trim(),
  brand : r.brand.trim().toLowerCase(),
  slug  : (r.handle || r.title).toLowerCase(),
  price : r.price ? Number(r.price) : undefined,
  inStock: (r.available === 'true' || r.available === true)
}));
const byBrand = PRODUCTS.reduce((acc, p) => {
  (acc[p.brand] = acc[p.brand] || []).push(p);
  return acc;
}, {});
const fuse = new Fuse(PRODUCTS, {
  keys: ['title', 'brand', 'slug'],
  threshold: 0.3
});

// Build allowed brand and product sets for robust scrubbing
const allowedBrands = new Set(PRODUCTS.map(p => p.brand));
const allowedTitles = new Set(PRODUCTS.map(p => p.title.toLowerCase()));

// Brand alias map for common alternate spellings or parent companies
const BRAND_ALIASES = {
  'olay': 'olay',
  'olay®': 'olay',
  'procter & gamble': 'olay',
  // Add more aliases as needed
};

function scrubLLMText(text) {
  // Remove any mention of brands or products not in the allowed list
  // Replace any word or phrase not in allowedBrands or allowedTitles
  // This is a simple but more robust matcher
  let scrubbed = text;
  // Remove multi-word product titles
  allowedTitles.forEach(title => {
    const re = new RegExp(title.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&'), 'gi');
    scrubbed = scrubbed.replace(re, title);
  });
  // Remove brands not in allowedBrands
  scrubbed = scrubbed.replace(/\b([A-Z][a-zA-Z'’ -]{2,})\b/g, (m, word) => {
    if (allowedBrands.has(word.toLowerCase()) || allowedTitles.has(word.toLowerCase())) {
      return m;
    }
    return '[removed]';
  });
  return scrubbed;
}

async function extractBrandWithOpenAI(userQuery) {
  const extractBrandPrompt = [
    { role: 'system', content: 'Extract the brand name the user is asking about. Only reply with the brand name, nothing else.' },
    { role: 'user', content: userQuery }
  ];
  const extractResp = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages: extractBrandPrompt,
    max_tokens: 10,
    temperature: 0
  });
  return extractResp.choices[0].message.content.trim();
}

// SYSTEM_RULES import (simulate if not present)
const SYSTEM_RULES = [
  'You may ONLY mention brands and products that are in the provided catalogue (see below).',
  'Never mention any brand not in the provided catalogue.',
  'Never apologize or say "sorry".',
  'If a user asks for a brand or product not in the catalogue, politely say it is not available and suggest only real alternatives from the list.',
  `Allowed brands: ${Array.from(allowedBrands).map(b => b.charAt(0).toUpperCase() + b.slice(1)).join(', ')}`
];

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method === 'POST') {
    try {
      const { message, conversationId, searchQuery } = req.body;
      const prompt = String(message || '').toLowerCase();
      // Improved carryRegex: matches more variations and typos
      const carryRegex = /\b(do you (sell|carry|stock|have)[^\w\n]{0,10}|stock|carry|sell|have)[^\w\n]{0,10}([\w\s'-]{2,})\b/i;
      const m = prompt.match(carryRegex);
      if (m) {
        const userQuery = m[0];
        let extractedBrand = '';
        let source = '';
        try {
          extractedBrand = await extractBrandWithOpenAI(userQuery);
        } catch (e) {
          extractedBrand = m[3].trim(); // fallback to regex group
        }
        // 2️⃣ Brand alias normalization
        let normalizedBrand = extractedBrand.toLowerCase();
        if (BRAND_ALIASES[normalizedBrand]) {
          normalizedBrand = BRAND_ALIASES[normalizedBrand];
        }
        // 3️⃣ Fuzzy match brand
        let matchedBrands = [];
        if (byBrand[normalizedBrand]) {
          matchedBrands = [normalizedBrand];
          source = 'catalogue';
        } else {
          const brandResults = brandFuse.search(normalizedBrand);
          matchedBrands = brandResults.map(r => r.item);
          if (matchedBrands.length) {
            source = 'fuzzy';
          }
        }
        // Debug log for what is being searched and found
        console.log('[BRAND SEARCH]', {extractedBrand, normalizedBrand, matchedBrands, source});
        if (matchedBrands.length) {
          let allBrandHits = [];
          matchedBrands.forEach(brand => {
            if (byBrand[brand]) {
              allBrandHits = allBrandHits.concat(byBrand[brand].filter(p => p.inStock));
            }
          });
          if (allBrandHits.length) {
            const picks = allBrandHits.slice(0, 5).map(p => `• ${p.title}`).join('\n');
            const brandNames = matchedBrands.map(b => b.charAt(0).toUpperCase() + b.slice(1)).join(', ');
            return res.status(200).json({
              success: true,
              response: {
                text: `Yes! We carry ${brandNames} products:\n${picks}\n\nShall I reserve any for you? 😊`,
                timestamp: new Date().toISOString(),
                conversationId: conversationId || 'conv_' + Date.now(),
                source
              },
              products: allBrandHits.slice(0,5).map(p => ({
                title: p.title,
                handle: p.slug,
                price: p.price
              })),
              conversationId: conversationId || 'conv_' + Date.now(),
              source
            });
          }
        }
        // 4️⃣ No match: reply directly, do NOT call LLM for suggestions or mention any other brands
        source = 'catalogue';
        return res.status(200).json({
          success: true,
          response: {
            text: `Sorry, we do not stock "${extractedBrand}". Here are the brands we do carry: ${Array.from(allowedBrands).map(b => b.charAt(0).toUpperCase() + b.slice(1)).join(', ')}.`,
            timestamp: new Date().toISOString(),
            conversationId: conversationId || 'conv_' + Date.now(),
            source
          },
          products: [],
          conversationId: conversationId || 'conv_' + Date.now(),
          source
        });
      }
      // AI Chat Response (fallback)
      if (message) {
        req.body.systemPreface = [
          SYSTEM_RULES.join('\n'),
          req.body.systemPreface || ''
        ].join('\n');
        console.log('[LLM FALLBACK] Query:', prompt);
        let aiResponse = await generateAIResponse(message, conversationId, req.body.systemPreface);
        aiResponse.text = scrubLLMText(aiResponse.text);
        aiResponse.source = 'ai';
        res.status(200).json({
          success: true,
          response: aiResponse,
          conversationId: conversationId || 'conv_' + Date.now(),
          source: 'ai'
        });
      }
      // Product Search
      else if (searchQuery) {
        const searchResults = await searchProducts(searchQuery);
        res.status(200).json({
          success: true,
          results: searchResults
        });
      }
      else {
        res.status(400).json({
          success: false,
          error: 'Message or searchQuery is required'
        });
      }
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  } else {
    res.status(405).json({
      success: false,
      error: 'Method not allowed'
    });
  }
}

// Mock AI response function
async function generateAIResponse(message, conversationId, systemPreface) {
  // In a real app, you'd call OpenAI API here, passing systemPreface if present
  const responses = [
    "I'd be happy to help you find the perfect skincare product!",
    "Based on your question, I recommend checking our moisturizer collection.",
    "For sensitive skin, I suggest our gentle cleanser line.",
    "Let me search for products that match your needs."
  ];
  let text = responses[Math.floor(Math.random() * responses.length)];
  if (systemPreface) text = systemPreface + '\n' + text;
  return {
    text,
    timestamp: new Date().toISOString(),
    conversationId: conversationId
  };
}

// Mock product search function
async function searchProducts(query) {
  // In a real app, you'd search your product database
  const filteredProducts = PRODUCTS.filter(product =>
    product.title.toLowerCase().includes(query.toLowerCase())
  );
  return filteredProducts;
} 


