/* ============================================
   Aura Jewels - contact.js
   Simple JavaScript for the Contact page:
   1. menu button        2. scroll effects
   3. dark / light mode  4. contact form check
   5. open / closed label   6. footer
   ============================================ */

// tell the CSS that JavaScript is working (so "reveal" items can fade in)
document.body.classList.add("js-on");


/* ---------- 1. MENU BUTTON (phones) ---------- */

var menuBtn = document.getElementById("menuBtn");
var menu = document.getElementById("menu");

// open / close the menu when the 3-line button is clicked
menuBtn.addEventListener("click", function () {
    menu.classList.toggle("open");
    menuBtn.classList.toggle("open");
});

// close the menu after a link is clicked
var menuLinks = menu.querySelectorAll("a");

for (var i = 0; i < menuLinks.length; i++) {
    menuLinks[i].addEventListener("click", function () {
        menu.classList.remove("open");
        menuBtn.classList.remove("open");
    });
}


/* ---------- 2. SCROLL EFFECTS ---------- */

var navbar = document.getElementById("navbar");
var revealItems = document.querySelectorAll(".reveal");

function onScroll() {

    // navbar gets a dark background after scrolling down a little
    if (window.scrollY > 60) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

    // items fade in when they come into the screen
    for (var j = 0; j < revealItems.length; j++) {
        var top = revealItems[j].getBoundingClientRect().top;

        if (top < window.innerHeight - 80) {
            revealItems[j].classList.add("show");
        }
    }
}

window.addEventListener("scroll", onScroll);
window.addEventListener("load", onScroll);
onScroll();


/* ---------- 3. DARK / LIGHT MODE ---------- */

var themeBtn = document.getElementById("themeBtn");

// switch the page to "dark" or "light"
function setTheme(mode) {
    if (mode == "dark") {
        document.body.classList.add("dark");
        themeBtn.textContent = "☀️ Light";      // button now offers light mode
    } else {
        document.body.classList.remove("dark");
        themeBtn.textContent = "🌙 Dark";       // button now offers dark mode
    }
}

// use the mode the visitor chose last time (saved in the browser)
var savedTheme = null;

try {
    savedTheme = localStorage.getItem("theme");
} catch (error) {
    savedTheme = null;
}

if (savedTheme == "dark") {
    setTheme("dark");
}

// click on the button: switch mode and remember it
themeBtn.addEventListener("click", function () {
    var newMode = "dark";

    if (document.body.classList.contains("dark")) {
        newMode = "light";
    }

    setTheme(newMode);

    try {
        localStorage.setItem("theme", newMode);
    } catch (error) {
        // saving is not possible, the mode still works for this visit
    }
});


/* ---------- 4. CONTACT FORM CHECK ---------- */

var contactForm = document.getElementById("contactForm");
var contactBox = document.querySelector(".contact-box");

var nameInput = document.getElementById("name");
var emailInput = document.getElementById("email");
var phoneInput = document.getElementById("phone");
var messageInput = document.getElementById("message");
var charCount = document.getElementById("charCount");

// show an error under a field (empty text = no error)
function showError(input, errorId, text) {
    document.getElementById(errorId).textContent = text;

    if (text == "") {
        input.classList.remove("invalid");
        return true;                      // this field is OK
    } else {
        input.classList.add("invalid");
        return false;                     // this field has a problem
    }
}

// each function returns "" when the field is OK, or an error text
function checkName() {
    if (nameInput.value.trim().length < 2) {
        return "Please enter your name.";
    }
    return "";
}

function checkEmail() {
    var email = emailInput.value.trim();
    var at = email.indexOf("@");
    var dot = email.lastIndexOf(".");

    // needs text, then @, then text, then a dot, then text
    if (at > 0 && dot > at + 1 && dot < email.length - 1) {
        return "";
    }
    return "Enter a valid email, like name@example.com";
}

function checkPhone() {
    var text = phoneInput.value;
    var digits = "";

    // keep only the digits (ignore spaces, + and -)
    for (var k = 0; k < text.length; k++) {
        if (text[k] >= "0" && text[k] <= "9") {
            digits = digits + text[k];
        }
    }

    if (digits.length >= 10 && digits.length <= 13) {
        return "";
    }
    return "Enter a valid phone number (10 digits).";
}

function checkMessage() {
    if (messageInput.value.trim().length < 10) {
        return "Please write at least 10 characters.";
    }
    return "";
}

// check a field when the visitor leaves it
nameInput.addEventListener("blur", function () {
    showError(nameInput, "nameError", checkName());
});

emailInput.addEventListener("blur", function () {
    showError(emailInput, "emailError", checkEmail());
});

phoneInput.addEventListener("blur", function () {
    showError(phoneInput, "phoneError", checkPhone());
});

messageInput.addEventListener("blur", function () {
    showError(messageInput, "messageError", checkMessage());
});

// count the letters in the message box
messageInput.addEventListener("input", function () {
    charCount.textContent = messageInput.value.length + " / 300";
});

// when "Send Message" is clicked
contactForm.addEventListener("submit", function (event) {
    event.preventDefault();               // stop page reload

    var okName = showError(nameInput, "nameError", checkName());
    var okEmail = showError(emailInput, "emailError", checkEmail());
    var okPhone = showError(phoneInput, "phoneError", checkPhone());
    var okMessage = showError(messageInput, "messageError", checkMessage());

    // go to the first field that has a problem
    if (okName == false) {
        nameInput.focus();
    } else if (okEmail == false) {
        emailInput.focus();
    } else if (okPhone == false) {
        phoneInput.focus();
    } else if (okMessage == false) {
        messageInput.focus();
    }

    // everything is OK: show the thank you message
    if (okName && okEmail && okPhone && okMessage) {
        // NOTE: this only shows a message. To really receive the
        // messages you need a service like Formspree or a backend.
        contactBox.classList.add("sent");
    }
});

// "Send another message" button: show the empty form again
document.getElementById("sendAnother").addEventListener("click", function () {
    contactForm.reset();
    charCount.textContent = "0 / 300";
    contactBox.classList.remove("sent");
});


/* ---------- 5. OPEN / CLOSED LABEL ---------- */

var openBadge = document.getElementById("openBadge");

function showOpenStatus() {
    // time in India (Monday - Saturday, 10:00 AM - 7:00 PM)
    var indiaTime = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
    var day = indiaTime.getDay();                          // 0 = Sunday
    var hour = indiaTime.getHours() + indiaTime.getMinutes() / 60;

    if (day != 0 && hour >= 10 && hour < 19) {
        openBadge.textContent = "● We are open now";
        openBadge.classList.add("open");
    } else {
        openBadge.textContent = "● We are closed now";
        openBadge.classList.add("closed");
    }
}

showOpenStatus();


/* ---------- 6. FOOTER ---------- */

// newsletter box
var newsForm = document.getElementById("newsForm");
var newsEmail = document.getElementById("newsEmail");

newsForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var email = newsEmail.value.trim();

    if (email.includes("@") && email.includes(".")) {
        newsEmail.classList.remove("invalid");
        alert("Thank you for subscribing to Aura Jewels!");
        newsForm.reset();
    } else {
        newsEmail.classList.add("invalid");
        alert("Please enter a valid email address.");
    }
});

// current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();
