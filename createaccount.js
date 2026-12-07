
document.getElementById("createAccountForm").addEventListener("submit", function(event) {

    event.preventDefault();

    // Get input values
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim().toLowerCase();
    var password = document.getElementById("password").value;
    var confirmPassword = document.getElementById("confirmPassword").value;

    var message = document.getElementById("formMessage");

    // Get existing users
    var users = JSON.parse(localStorage.getItem("auraUsers")) || [];

    // Check password
    if (password !== confirmPassword) {

        message.style.color = "red";
        message.innerHTML = "Passwords do not match!";
        return;

    }

    // Check existing email
    var existingUser = users.find(function(user) {
        return user.email.toLowerCase() === email;
    });

    if (existingUser) {

        message.style.color = "red";
        message.innerHTML = "This email is already registered!";
        return;

    }

    // Create new user
    var newUser = {
        name: name,
        email: email,
        password: password
    };

    // Save user
    users.push(newUser);

    localStorage.setItem("auraUsers", JSON.stringify(users));

    message.style.color = "green";
    message.innerHTML = "Account created successfully!";

    // Redirect to sign in
    setTimeout(function() {
        window.location.href = "signin.html";
    }, 1500);

});
