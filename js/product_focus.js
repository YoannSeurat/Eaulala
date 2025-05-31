document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("product-focus");
    const productData = JSON.parse(sessionStorage.getItem("selectedProduct"));

    if (!productData) {
        window.location.href = "products.html";
        return;
    }

    function getVolumeIndex(volume) {
        return productData.volumes.indexOf(volume);
    }

    let selectedVolume = productData.selectedVolume || productData.volumes[0];
    //let selectedIdx = getVolumeIndex(selectedVolume);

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
});
