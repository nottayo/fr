const Fuse = require('fuse.js');
const { PRODUCTS } = require('./readCatalogue');

const fuse = new Fuse(PRODUCTS, {
  keys: ['title', 'brand', 'slug', 'handle'],
  threshold: 0.3,
  includeScore: true,
  minMatchCharLength: 2
});

function search(query, limit = 5) {
  return fuse.search(query).slice(0, limit).map(r => r.item);
}

module.exports = { search }; 