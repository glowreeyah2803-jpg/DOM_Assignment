const products = [
    { id: 1, name: "Laptop", price: 450000 },
    { id: 2, name: "Phone", price: 180000 },
    { id: 3, name: "Headset", price: 10000 },
    { id: 4, name: "Keyboard", price: 25000 },
    { id: 5, name: "Webcam", price: 20000 }
];

let cart = [];

const productContainer = document.getElementById("products");
const cartContainer = document.getElementById("cart");
const total = document.getElementById("total");

displayProducts();

function displayProducts() {

    products.forEach(product => {

        productContainer.innerHTML += `
            <div class="product">
                <h3>${product.name}</h3>
                <p>Price: ₦${product.price}</p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;

    });

}

function addToCart(id) {

    const product = products.find(item => item.id === id);

    cart.push(product);

    displayCart();

}

function displayCart() {

    cartContainer.innerHTML = "";

    let sum = 0;

    cart.forEach((item, index) => {

        sum += item.price;

        cartContainer.innerHTML += `
            <div class="cart-item">
                <p>${item.name} - ₦${item.price}</p>

                <button onclick="removeItem(${index})">
                    Remove
                </button>
            </div>
        `;

    });

    total.textContent = sum;

}

function removeItem(index) {

    cart.splice(index, 1);

    displayCart();

} 