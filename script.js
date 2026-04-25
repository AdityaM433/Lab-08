document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("myForm");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        let fname = sanitize(document.getElementById("fname").value.trim());
        let lname = sanitize(document.getElementById("lname").value.trim());
        let email = sanitize(document.getElementById("email").value.trim());
        let password = document.getElementById("password").value;
        let confirmPassword = document.getElementById("confirmPassword").value;
        let error = document.getElementById("error");

        error.textContent = "";

        // Empty check
        if (!fname || !lname || !email || !password || !confirmPassword) {
            error.textContent = "All fields are required!";
            return;
        }

        // Email validation
        let emailPattern = /^[a-zA-Z0-9._%+-]+@(gmail\.com|yahoo\.com|outlook\.com|hotmail\.com)$/;

if (!email.match(emailPattern)) {
    error.textContent = "Please use a valid email (gmail.com, yahoo.com, outlook.com, hotmail.com)";
    return;
}

        // Password match
        if (password !== confirmPassword) {
            error.textContent = "Passwords do not match!";
            return;
        }

        alert("Form submitted successfully!");
    });

});

// XSS Protection
function sanitize(input) {
    return input.replace(/</g, "&lt;").replace(/>/g, "&gt;");
}