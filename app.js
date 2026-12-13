
import { setupRouter, navigateTo } from "./router.js";
import { products } from "./products.js";

import {
    addToCart,
    removeFromCart,
    displayCart
} from "./cart.js";

const productList = document.getElementById("product-list");
const searchInput = document.getElementById("searchInput");
const detailContent = document.getElementById("product-detail-content");
const backButton = document.getElementById("back-to-products");

function displayProducts(items) {
    productList.innerHTML = "";

    if (items.length === 0) {
        productList.textContent = "No products found.";
        return;
    }

    items.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <p><strong>₹${product.price}</strong></p>
            <button data-details="${product.id}">
                View Details
            </button>
            <button data-add="${product.id}">
                Add to Cart
            </button>
        `;

        productList.appendChild(card);
    });
}

function showProductDetails(product) {
    detailContent.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <h3>Price: ₹${product.price}</h3>
        <button data-add="${product.id}">
            Add to Cart
        </button>
    `;

    navigateTo("product-details");
}

// Search products
searchInput.addEventListener("input", function () {
    const searchText = searchInput.value.toLowerCase();

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchText)
    );

    displayProducts(filteredProducts);
});

// Product details and cart actions
document.addEventListener("click", function (event) {
    const addId = event.target.dataset.add;
    const removeId = event.target.dataset.remove;
    const detailsId = event.target.dataset.details;

    if (detailsId) {
        const product = products.find(
            item => item.id === Number(detailsId)
        );

        if (product) {
            showProductDetails(product);
        }
    }

    if (addId) {
        const product = products.find(
            item => item.id === Number(addId)
        );

        if (product) {
            addToCart(product);
            displayCart();
        }
    }

    if (removeId) {
        removeFromCart(Number(removeId));
        displayCart();
    }
});

// Back to products
backButton.addEventListener("click", function () {
    navigateTo("products");
});

displayProducts(products);
displayCart();
setupRouter();
