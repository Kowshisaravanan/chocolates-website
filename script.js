function loginUser() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (email === "customer@example.com" && password === "1234") {
        document.getElementById("login-msg").innerHTML = "✅ Login Successful!";
        return false; // prevent form reload
    } else {
        document.getElementById("login-msg").innerHTML = "❌ Invalid credentials.";
        return false; // prevent form reload
    }
}
