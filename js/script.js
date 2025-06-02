document.addEventListener("DOMContentLoaded", () => {
    function updateCartCount() {
        const badge = document.getElementById("cart-count");
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        if (badge) {
            badge.innerHTML = `<strong>${count}</strong>`;
            badge.style.display = count > 0 ? "inline-block" : "none";
        }
    }

    function renderCartDropdown() {
        const dropdown = document.getElementById("cart-dropdown");
        const content = document.getElementById("cart-dropdown-content");
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        if (cart.length === 0) {
            content.innerHTML = "<em>Votre panier est vide.</em>";
        } else {
            const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2);
            content.innerHTML = cart.map((item, idx) => `
                <div class="cart-dropdown-item">
                    <img src="${item.imgPath}" alt="">
                    <div class="cart-dropdown-info">
                        <div class="cart-dropdown-title"><strong>${item.brand} - ${item.volume}cl</strong></div>
                        <div class="cart-dropdown-controls">
                            <button class="cart-minus" data-idx="${idx}"><strong>–</strong></button>
                            x<span class="cart-qty">${item.quantity}</span>
                            <button class="cart-plus" data-idx="${idx}"><strong>+</strong></button>
                            &nbsp; ${item.price}€
                        </div>
                    </div>
                </div>
            `).join("") +
            `<div id="cart-total-row">
                <strong>
                    Total : <span id="cart-total">${total} €</span>
                </strong>
            </div>
            <button id="cart-buy-btn" class="cart-buy-btn"><strong>Acheter</strong></button>`;
        }
        dropdown.style.display = "block";

        content.querySelectorAll(".cart-plus").forEach(btn => {
            btn.addEventListener("click", (e) => {
                const idx = parseInt(btn.getAttribute("data-idx"), 10);
                let cart = JSON.parse(localStorage.getItem("cart")) || [];
                cart[idx].quantity += 1;
                localStorage.setItem("cart", JSON.stringify(cart));
                updateCartCount();
                renderCartDropdown();
            });
        });
        content.querySelectorAll(".cart-minus").forEach(btn => {
            btn.addEventListener("click", (e) => {
                const idx = parseInt(btn.getAttribute("data-idx"), 10);
                let cart = JSON.parse(localStorage.getItem("cart")) || [];
                cart[idx].quantity -= 1;
                if (cart[idx].quantity <= 0) {
                    cart.splice(idx, 1);
                }
                localStorage.setItem("cart", JSON.stringify(cart));
                updateCartCount();
                renderCartDropdown();
            });
        });

        const buyBtn = document.getElementById("cart-buy-btn");
        if (buyBtn) {
            buyBtn.addEventListener("click", () => {
                buyBtn.disabled = true;
                buyBtn.textContent = "Achat en cours...";
                setTimeout(() => {
                    localStorage.removeItem("cart");
                    updateCartCount();
                    renderCartDropdown();
                }, 3000);
            });
        }
    }

    document.addEventListener("click", (e) => {
        const dropdown = document.getElementById("cart-dropdown");
        const cartIcon = document.getElementById("cart");
        if (!dropdown || !cartIcon) return;
        if (!dropdown.contains(e.target) && !cartIcon.contains(e.target)) {
            dropdown.style.display = "none";
        }
    });

    const cartIcon = document.getElementById("cart");
    if (cartIcon) {
        cartIcon.addEventListener("click", (e) => {
            e.stopPropagation();
            const dropdown = document.getElementById("cart-dropdown");
            if (dropdown.style.display === "block") {
                dropdown.style.display = "none";
            } else {
                renderCartDropdown();
            }
        });
    }

    const dropdown = document.getElementById("cart-dropdown");
    if (dropdown) {
        dropdown.addEventListener("click", (e) => {
            e.stopPropagation();
        });
    }

    updateCartCount();

    window.addEventListener("storage", (e) => {
        if (e.key === "cart") updateCartCount();
    });

    window.updateCartCount = updateCartCount;
});


const searchInput = document.getElementById("search");
searchInput.addEventListener("click", function () {
    if (!window.location.pathname.endsWith("products.html")) {
        window.location.href = "products.html#search-input";
    }
});