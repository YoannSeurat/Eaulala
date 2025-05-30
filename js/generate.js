// generateProducts.js
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '../assets/img/products');
const files = fs.readdirSync(dir);

const productsMap = {};

files
  .filter(file => /\.(png|jpg|jpeg)$/i.test(file))
  .forEach(file => {
    const [brand, volumeWithExt] = file.split('_');
    const volume = parseInt(volumeWithExt.replace(/\.(png|jpg|jpeg)$/i, ''));
    if (!productsMap[brand]) {
      productsMap[brand] = { brand, volumes: [], prices: [] };
    }
    productsMap[brand].volumes.push(volume);
    productsMap[brand].prices.push(volume*brand.length/100);
  });

const products = Object.values(productsMap);

// Sort volumes and prices arrays for each product
products.forEach(product => {
  // Pair volumes and prices, sort by volume, then unzip
  const pairs = product.volumes.map((v, i) => [v, product.prices[i]]);
  pairs.sort((a, b) => a[0] - b[0]);
  product.volumes = pairs.map(pair => pair[0]);
  product.prices = pairs.map(pair => pair[1]);
});

fs.writeFileSync('products.json', JSON.stringify(products, null, 2));
console.log('products.json generated!');