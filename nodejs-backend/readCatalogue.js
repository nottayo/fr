const fs   = require('fs');
const path = require('path');
const Papa = require('papaparse');

const csv = fs.readFileSync(
  path.join(__dirname, '../productname.csv'),   // adjust path if needed
  'utf8'
);
const { data } = Papa.parse(csv, { header: true });

// Safely map and filter products with required fields
const PRODUCTS = data
  .map(r => {
    const title = (r.title || '').trim();
    const brand = (r.brand || '').trim().toLowerCase();
    if (!title || !brand) return null;
    return {
      title,
      brand,
      slug: (r.handle || title).toLowerCase(),
      inStock: (r.available === 'true' || r.available === true)
    };
  })
  .filter(Boolean);

const byBrand = PRODUCTS.reduce((acc, p) => {
  const b = (p.brand || '').trim().toLowerCase();
  if (!b) return acc;
  (acc[b] = acc[b] || []).push(p);
  return acc;
}, {});
const uniqBrands = [...new Set(PRODUCTS.map(p => (p.brand || '').trim().toLowerCase()))];
const Fuse = require('fuse.js');
const brandFuse = new Fuse(uniqBrands, { threshold: 0.35 });
module.exports = { PRODUCTS, byBrand, brandFuse }; 