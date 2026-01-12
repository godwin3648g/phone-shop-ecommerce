function register() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirm = document.getElementById("confirm").value;

    if (!email || !password) {
        alert("All fields are required");
        return;
    }

    if (password !== confirm) {
        alert("Passwords do not match");
        return;
    }

    fetch("http://127.0.0.1:5000/register", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ email, password })
    })
    .then(res => res.json())
    .then(() => {
        alert("Registration successful 🎉");
        window.location.href = "login.html";
    })
    .catch(() => alert("User already exists"));
}
