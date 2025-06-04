const container = document.getElementById("item-container");

fetch("../assets/data/products.json")
  .then((res) => res.json())
  .then((products) => {
    products.forEach((product) => {
      product.volumes.forEach((volume, idx) => {
        const price = product.prices[idx];
        const brand = product.brand;
        const imgPath = `../assets/img/products/${brand}_${volume}.png`;

        const item = document.createElement("div");
        item.className = "item";
        item.id = `${brand}_${volume}`;

        const img = document.createElement("img");
        img.className = "item-img";
        img.alt = `${brand} en ${volume} centilitres`;
        img.src = imgPath;
        const title = document.createElement("h3");
        title.textContent = brand;
        const volumeElem = document.createElement("h4");
        volumeElem.textContent = `${volume} cl`;
        const priceElem = document.createElement("p");
        priceElem.textContent = `${price} €`;

        item.appendChild(img);
        item.appendChild(title);
        item.appendChild(volumeElem);
        item.appendChild(priceElem);

        item.addEventListener("click", () => {
          sessionStorage.setItem(
            "selectedProduct",
            JSON.stringify({
              brand,
              volumes: product.volumes,
              prices: product.prices,
              selectedVolume: volume,
              imgPath,
            })
          );
          window.location.href = "products_focus.html";
        });

        container.appendChild(item);
      });
    });

    const searchInput = document.getElementById("search-input");
    searchInput.addEventListener("input", function () {
      const query = this.value.trim().toLowerCase();
      const items = document.querySelectorAll("#item-container .item");
      items.forEach((item) => {
        // Combine brand and volume for search
        const text = item.textContent.toLowerCase();
        if (text.includes(query)) {
          item.style.display = "";
        } else {
          item.style.display = "none";
        }
      });
    });
  });
