
const menuItems = [
    { id: 1, name: "Atukulu Mixture", price: 70, image: "assets/products/Atukulu Mixture.jpeg" },
    { id: 2, name: "Karasu Mixture", price: 70, image: "assets/products/Karasu Mixture.jpeg" },
    { id: 3, name: "Pappula (Roasted Gram) Mixture", price: 100, image: "assets/products/Groundnut Mixture.jpeg" },
    { id: 4, name: "Carrot Mixture", price: 100, image: "assets/products/carrot Mixture.jpg" },
    { id: 5, name: "Almond (Badam) Mixture", price: 400, image: "assets/products/Almond Mixture.jpeg" },
    { id: 6, name: "Tomato Mixture", price: 150, image: "assets/products/Tomato Mixture.jpeg" },
    { id: 7, name: "Cashew (Kaju) Mixture", price: 500, image: "assets/products/cashew Mixture.jpeg" },
    { id: 8, name: "Pista Mixture", price: 600, image: "assets/products/Pista Mixture.jpeg" },
    { id: 9, name: "Onion Mixture", price: 100, image: "assets/products/onion Mixture.jpg" },
    { id: 10, name: "Borugula Mixture", price: 30, image: "assets/products/Borugula Mixture.jpeg" },
    { id: 11, name: "Vadiyala Mixture", price: 35, image: "assets/products/vadiyalu Mixture.jpeg" },
    { id: 12, name: "Mango Mixture", price: 200, image: "assets/products/Mango Mixture.jpg"},
    { id: 13, name: "Vampusa Mixture", price: 70, image: "assets/products/vampusa Mixture.jpg" },
    { id: 14, name: "Alasandula Mixture", price: 70, image: "assets/products/Alasandhulu Mixture.jpeg" },
    { id: 15, name: "Slice Mixture", price: 150, image: "assets/products/Slice Mixture.jpeg" },
    { id: 16, name: "Green Gram (Pesalu) Mixture", price: 70, image: "assets/products/Moongdal Mixture(Pesalu).jpeg" },
    { id: 17, name: "Dal Mixture", price: 70, image: "assets/products/Dal Mixture.jpeg" },
    { id: 18, name: "Ghee (Neyyi) Mixture", price: 10, image: "assets/products/Ghee.jpeg" },
    { id: 19, name: "Appadam / Nippatlu / Chekala", price: 80, image: "assets/products/chekkalu Mixture.jpeg" },
    {id: 20, name: "Pakoda Mixture", price: 80, image: "assets/products/Pakoda Mixture.jpeg" }
];

let cart = JSON.parse(localStorage.getItem("mixtureCart")) || [];


function displayMenu(items = menuItems) {

    const menuContainer = document.getElementById("menuContainer");

    if (!menuContainer) return;

    menuContainer.innerHTML = "";

    if (items.length === 0) {
        menuContainer.innerHTML = `<p class="no-results">No products found.</p>`;
        return;
    }

    items.forEach(item => {

        const productCard = document.createElement("div");
        productCard.className = "product-card";

        const imageHTML = item.image
            ? `<img src="${item.image}"
                    alt="${item.name}"
                    class="product-image"
                    loading="lazy"
                    onerror="this.outerHTML='<div class=&quot;product-image-placeholder&quot;>Image unavailable</div>'">`
            : `<div class="product-image-placeholder">No Image</div>`;

        productCard.innerHTML = `
            ${imageHTML}

            <div class="product-details">
                <h3>${item.name}</h3>

                <p class="product-price">₹${item.price}</p>

                <button class="add-cart-btn"
                        onclick="addToCart(${item.id})">
                    Add to Cart
                </button>
            </div>
        `;

        menuContainer.appendChild(productCard);
    });
}


function searchMenu() {
    const searchInput = document.getElementById("menuSearch");

    if (!searchInput) return;

    const searchValue = searchInput.value.toLowerCase().trim();

    const filteredItems = menuItems.filter(item =>
        item.name.toLowerCase().includes(searchValue)
    );

    displayMenu(filteredItems);
}

function saveCart() {
    localStorage.setItem("mixtureCart", JSON.stringify(cart));
}

function addToCart(productId) {
    const product = menuItems.find(item => item.id === productId);

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    saveCart();
    displayCart();
}

function displayCart() {
    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");
    const cartCount = document.getElementById("cartCount");

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const totalPrice = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    if (cartCount) {
        cartCount.textContent = totalItems;
    }

    if (cartTotal) {
        cartTotal.textContent = `₹${totalPrice}`;
    }

    if (!cartItems) return;

    if (cart.length === 0) {
        cartItems.innerHTML = `<p class="empty-cart">Your cart is empty.</p>`;
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>₹${item.price} × ${item.quantity}</p>
                <strong>₹${item.price * item.quantity}</strong>
            </div>
            <div class="cart-quantity">
                <button onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
            <button class="remove-item" onclick="removeItem(${item.id})">
                Remove
            </button>
        </div>
    `).join("");
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== productId);
    }

    saveCart();
    displayCart();
}

function removeItem(productId) {
    cart = cart.filter(item => item.id !== productId);

    saveCart();
    displayCart();
}

function clearCart() {
    cart = [];
    saveCart();
    displayCart();
}

function toggleCart() {
    const cartSection = document.getElementById("cartSection");

    if (!cartSection) return;

    cartSection.classList.toggle("active");
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty. Please add products.");
        return;
    }

    const phoneNumber = "919963823160";

    let message = "Hello! I would like to place an order.\n\n";
    message += "My Order Details:\n\n";

    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        message += `${item.name}\n`;
        message += `Quantity: ${item.quantity}\n`;
        message += `Price: ₹${item.price}\n`;
        message += `Subtotal: ₹${itemTotal}\n\n`;
    });

    message += `Total Amount: ₹${total}\n\n`;
    message += "Thank you!";

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
}

document.addEventListener("DOMContentLoaded", function () {
    displayMenu();
    displayCart();

    const searchInput = document.getElementById("menuSearch");

    if (searchInput) {
        searchInput.addEventListener("input", searchMenu);
    }
});
