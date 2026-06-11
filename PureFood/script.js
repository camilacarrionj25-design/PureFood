let cart = 0;

function addToCart() {

    cart++;

    const cartCount = document.getElementById("cart-count");

    if(cartCount){
        cartCount.textContent = cart;
    }

}

function changeQty(change) {

    quantity += change;

    if (quantity < 1) quantity = 1;
    if (quantity > 3) quantity = 3;

    const qtyDisplay = document.getElementById("qty");

    if (qtyDisplay) {
        qtyDisplay.textContent = quantity;
    }
}

function placeOrder() {
    alert("Order placed successfully!");
}

function searchProducts() {

    let input = document
        .getElementById("searchBar")
        .value
        .toLowerCase();

    let products =
        document.querySelectorAll(".product-card");

    products.forEach(product => {

        let name = product
            .querySelector("h3")
            .textContent
            .toLowerCase();

        if (name.includes(input)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });
}

function toggleHealthy() {

    let section = document.getElementById("healthy-snacks");

    if (section.style.display === "none") {
        section.style.display = "block";
    } else {
        section.style.display = "none";
    }
}
function toggleBakery() {

    let section =
    document.getElementById("bakery-products");

    if(section.style.display === "none") {
        section.style.display = "block";
    } else {
        section.style.display = "none";
    }

}
function toggleBeverages() {

    let section =
    document.getElementById("beverage-products");

    if(section.style.display === "none") {
        section.style.display = "block";
    } else {
        section.style.display = "none";
    }

}
function toggleProtein() {

    let section =
    document.getElementById("protein-products");

    if(section.style.display === "none") {
        section.style.display = "block";
    } else {
        section.style.display = "none";
    }
}
function removeItem(button) {

    const item = button.closest(".cart-item");

    const priceText =
    item.querySelector(".price").textContent;

    const price =
    parseFloat(priceText.replace("US$", ""));

    item.remove();

    let subtotal =
    parseFloat(
        document.getElementById("subtotal")
        .textContent.replace("US$", "")
    );

    subtotal -= price;

    if(subtotal < 0){
        subtotal = 0;
    }

    document.getElementById("subtotal").textContent =
    "US$" + subtotal.toFixed(2);

    let total = subtotal + 3;

    document.getElementById("total").textContent =
    "US$" + total.toFixed(2);

    if(document.querySelectorAll(".cart-item").length === 0){

        document.querySelector(".cart-container").innerHTML = `
            <h1 class="cart-title">Your Cart</h1>
            <p style="font-size:24px; margin-top:20px;">
                Your cart is empty.
            </p>
        `;
    }
}
function addToCart(){

    alert("Added to cart!");

}