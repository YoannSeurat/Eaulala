const container = document.getElementById('item-container');

fetch('../assets/data/products.json')
  .then(res => res.json())
  .then(products => {
    products.forEach(product => {
      const item = document.createElement('div');
      item.className = 'item';
      item.innerHTML = `
        <img src="${product.img}" alt="${product.brand} ${product.volume} centilitres" class="item-img">
        <h3>${product.brand}</h3>
        <h4>${product.volume} cl</h4>
        <p>${product.price} €</p>
      `;
      container.appendChild(item);
    });
  });