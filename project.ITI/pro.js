const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const form = document.getElementById('loginForm');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    console.log("=== Login Data ===");
    console.log("Username: " + usernameInput.value);
    console.log("Password: " + passwordInput.value);

    alert("Login data has been printed in console!");

    location.reload();
});
