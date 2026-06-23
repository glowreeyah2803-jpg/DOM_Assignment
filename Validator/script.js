let username = document.getElementById("username");
let password = document.getElementById("password");
let phone = document.getElementById("phone");

let userMsg = document.getElementById("userMsg");
let passMsg = document.getElementById("passMsg");
let phoneMsg = document.getElementById("phoneMsg");


// Regex rules
let usernameRegex = /^[a-zA-Z0-9]{5,15}$/;

let passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;

let phoneRegex = /^\+234\d{10}$/;

// Username validation
username.addEventListener("input", function () {
    if (usernameRegex.test(username.value)) {
        userMsg.textContent = "Valid username";
        userMsg.className = "valid";
    } else {
        userMsg.textContent = "5-15 letters/numbers only";
        userMsg.className = "invalid";
    }
});

// Password validation
password.addEventListener("input", function () {
    if (passwordRegex.test(password.value)) {
        passMsg.textContent = "Strong password";
        passMsg.className = "valid";
    } else {
        passMsg.textContent = "Min 8 chars, 1 uppercase, 1 number, 1 special char";
        passMsg.className = "invalid";
    }
});

// Phone validation
phone.addEventListener("input", function () {
    if (phoneRegex.test(phone.value)) {
        phoneMsg.textContent = "Valid phone number";
        phoneMsg.className = "valid";
    } else {
        phoneMsg.textContent = "Must be +234 followed by 10 digits";
        phoneMsg.className = "invalid";
    }
}); 