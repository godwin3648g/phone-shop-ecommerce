fetch("http://127.0.0.1:5000/phones")
.then(res => res.json())
.then(data => {
    let div = document.getElementById("products");
    data.forEach(p => {
        div.innerHTML += `
        <div class="card">
            <img src="images/${p.image}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>₹${p.price}</p>
            <button onclick="addCart(${p.id}, '${p.name}', ${p.price}, '${p.image}')">
                Add to Cart
            </button>
        </div>`;
    });
});

function addCart(id, name, price, image) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({id, name, price, image});
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart");
}

