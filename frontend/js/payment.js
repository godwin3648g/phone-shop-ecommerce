if (!localStorage.getItem("loggedIn")) {
    window.location.href = "login.html";
}

function pay(method) {
    alert("Payment Successful via " + method + " 🎉");
    localStorage.removeItem("cart");
    window.location.href = "index.html";
}

