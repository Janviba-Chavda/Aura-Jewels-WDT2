
document.getElementById("signinForm").addEventListener("submit", function(event) {

    event.preventDefault();

    var email = document.getElementById("email").value.trim();
    var password = document.getElementById("password").value;
    var message = document.getElementById("formMessage");

    // Get registered users
    var users = JSON.parse(localStorage.getItem("auraUsers")) || [];

    // Check email and password
    var foundUser = users.find(function(user) {
        return user.email === email && user.password === password;
    });

    if (foundUser) {

        // Save logged-in user
        localStorage.setItem("auraLoggedInUser", JSON.stringify({
            name: foundUser.name,
            email: foundUser.email
        }));

        message.style.color = "green";
        message.innerHTML = "Sign in successful!";

        // Go to home page
        setTimeout(function() {
            window.location.href = "index.html";
        }, 1000);

    } else {

        message.style.color = "red";
        message.innerHTML = "Invalid email or password!";

    }

});
