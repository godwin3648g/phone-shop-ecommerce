let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cartDiv = document.getElementById("cart");
let summary = document.getElementById("summary");

function renderCart() {
    cartDiv.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        cartDiv.innerHTML += `
        <div class="cart-item">
            <img src="images/${item.image}">
            <div>
                <h3>${item.name}</h3>
                <p>₹${item.price}</p>
            </div>
            <button onclick="removeItem(${index})">Remove</button>
        </div>`;
    });

    summary.innerHTML = `
        <h2>Price Details</h2>
        <p>Total Items: ${cart.length}</p>
        <p><strong>Total: ₹${total}</strong></p>
        <button class="checkout-btn" onclick="checkout()">Checkout</button>
    `;
}

function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}

function checkout() {
    if (!localStorage.getItem("loggedIn")) {
        // Not logged in → go to login
        window.location.href = "login.html";
    } else {
        // Logged in → go to payment
        window.location.href = "payment.html";
    }
}


renderCart();

