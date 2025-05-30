document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('product-focus-container');
    const productData = JSON.parse(sessionStorage.getItem('selectedProduct'));

    if (productData) {
        const productHTML = `
            <section class="product-focus">
                <img src="${productData.imgPath}" alt="${productData.brand} en ${productData.volume} centilitres" class="product-focus-img">
                <div class="product-info">
                    <h1>${productData.brand}</h1>
                    <h2>${productData.volume} cl</h2>
                    <p class="price">${productData.price} €</p>
                    <p class="pricePerLitre">${productData.price*100/75} €/L</p>
                    <button id="add-to-cart">Ajouter au panier</button>
                </div>
            </section>
        `;
        
        container.innerHTML += productHTML;
    } else {
        window.location.href = 'products.html';
    }
});