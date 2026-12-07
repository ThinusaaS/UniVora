// UniVora Shopping Cart

let cartCount = 0;

// Add product to cart
function addToCart() {

cartCount++;

// Update cart count
document.getElementById("cart-count").textContent = cartCount;

// Show confirmation message
alert("Product successfully added to your UniVora cart! 💜");
}


// Welcome message
console.log("Welcome to UniVora Student Marketplace!");


// Search products function
function searchProducts() {

let searchInput = document.getElementById("search-input");

let searchValue = searchInput.value.toLowerCase();

let products = document.querySelectorAll(".product-card");

products.forEach(function(product) {

let productName = product.querySelector("h3").textContent.toLowerCase();

if (productName.includes(searchValue)) {
product.style.display = "block";
} else {
product.style.display = "none";
}

});

}
