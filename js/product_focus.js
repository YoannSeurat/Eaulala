document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("product-focus");
    const productData = JSON.parse(sessionStorage.getItem("selectedProduct"));

    if (!productData) {
        window.location.href = "products.html";
        return;
    }

    let selectedVolume = productData.selectedVolume || productData.volumes[0];

    function getVolumeIndex(volume) {
        return productData.volumes.indexOf(volume);
    }
    function getImgPath(volume) {
        return `../assets/img/products/${productData.brand}_${volume}.png`;
    }
    function getPrice(volume) {
        const idx = getVolumeIndex(volume);
        return productData.prices[idx];
    }
    function getPricePerLitre(price, volume) {
        return ((price * 100) / volume).toFixed(2);
    }

    const volumeButtons = productData.volumes
        .map(
            (vol, i) =>
                `<button type="button" class="volume-btn${vol === selectedVolume ? " active" : ""
                }" data-volume="${vol}">${vol} cl</button>`
        )
        .join("");

    const productHTML = `
        <img src="${getImgPath(selectedVolume)}" alt="${productData.brand} en ${selectedVolume} centilitres" class="product-focus-img" id="focus-img">
        <div class="product-info">
            <h1>${productData.brand}</h1>
            <div id="volume-btn-group">${volumeButtons}</div>
            <p id="focus-price">${getPrice(selectedVolume)} €</p>
            <p id="focus-price-per-litre">${getPricePerLitre(getPrice(selectedVolume), selectedVolume)} €/L</p>
            <button id="add-to-cart">Ajouter au panier</button>
        </div>
    `;

    container.innerHTML += productHTML;

    const btnGroup = document.getElementById("volume-btn-group");
    const priceElem = document.getElementById("focus-price");
    const pricePerLitreElem = document.getElementById("focus-price-per-litre");
    const imgElem = document.getElementById("focus-img");
    const addToCartBtn = document.getElementById("add-to-cart");

    btnGroup.querySelectorAll(".volume-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
            const vol = parseInt(btn.getAttribute("data-volume"), 10);
            btnGroup
                .querySelectorAll(".volume-btn")
                .forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            const price = getPrice(vol);
            priceElem.textContent = `${price} €`;
            pricePerLitreElem.textContent = `${getPricePerLitre(
                price,
                vol
            )} €/L`;
            imgElem.src = getImgPath(vol);
            imgElem.alt = `${productData.brand} en ${vol} centilitres`;
        });
    });

    addToCartBtn.addEventListener("click", () => {
        const activeBtn = document.querySelector(".volume-btn.active");
        const selectedVolume = parseInt(activeBtn.getAttribute("data-volume"), 10);
        const cartItem = {
            brand: productData.brand,
            volume: selectedVolume,
            price: getPrice(selectedVolume),
            imgPath: getImgPath(selectedVolume),
            quantity: 1
        };

        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        const existing = cart.find(
            item => item.brand === cartItem.brand && item.volume === cartItem.volume
        );
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push(cartItem);
        }

        localStorage.setItem("cart", JSON.stringify(cart));

        updateCartCount(); // dans script.js

        addToCartBtn.textContent = "Ajouté !";
        // console.log("Produit ajouté au panier:", cartItem);
        // console.log("Panier actuel:", cart);
        
        setTimeout(() => {
            addToCartBtn.textContent = "Ajouter au panier";
        }, 1200);
    });
});
