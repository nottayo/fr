// upsert_product_vectors.js
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const supabase = require('./supabase');
const { Configuration, OpenAIApi } = require('openai');

const openai = new OpenAIApi(new Configuration({ apiKey: process.env.OPENAI_API_KEY }));

async function getEmbedding(text) {
  const resp = await openai.createEmbedding({
    model: 'text-embedding-ada-002',
    input: text
  });
  return resp.data.data[0].embedding;
}

async function main() {
  const productsPath = path.join(__dirname, '../products_with_brands.json');
  const products = JSON.parse(fs.readFileSync(productsPath, 'utf8'));
  for (const product of products) {
    const text = `${product.title} ${product.tags ? product.tags.join(' ') : ''}`;
    const embedding = await getEmbedding(text);
    const fts = `${product.title} ${product.tags ? product.tags.join(' ') : ''}`;
    await supabase.from('product_vectors').upsert({
      id: product.id,
      title: product.title,
      tags: product.tags,
      handle: product.handle,
      price: product.price,
      fts,
      embedding
    });
    console.log('Upserted:', product.title);
  }
  console.log('Done!');
}

main().catch(console.error); 