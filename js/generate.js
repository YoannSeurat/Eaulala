// generateProducts.js
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '../assets/img/products');
const files = fs.readdirSync(dir);

const products = files
  .filter(file => /\.(png|jpg|jpeg)$/i.test(file))
  .map(file => {
    const [brand, volumeWithExt] = file.split('_');
    const volume = parseInt(volumeWithExt.replace(/\.(png|jpg|jpeg)$/i, ''));
    return {
      brand: brand,
      volume: volume,
      img: `../assets/img/products/${file}`,
      price: 0
    };
  });

fs.writeFileSync('products.json', JSON.stringify(products, null, 2));
console.log('products.json generated!');