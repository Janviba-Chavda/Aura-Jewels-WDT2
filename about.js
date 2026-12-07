/* ============================================
   Aura Jewels - about.js
   Simple JavaScript for the About page:
   1. menu button   2. scroll effects
   3. counting numbers   4. footer
   5. dark / light mode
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
var counters = document.querySelectorAll(".count");     // the numbers that count up
var countersStarted = false;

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

    // start the counting numbers when they are visible
    startCounters();
}

window.addEventListener("scroll", onScroll);
window.addEventListener("load", onScroll);
onScroll();


/* ---------- 3. COUNTING NUMBERS ---------- */

// count from 0 up to the number written in data-target
function countUp(element) {
    var target = Number(element.getAttribute("data-target"));
    var current = 0;
    var step = Math.ceil(target / 60);

    var timer = setInterval(function () {
        current = current + step;

        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = current;
    }, 30);
}

function startCounters() {
    if (countersStarted == true || counters.length == 0) {
        return;
    }

    var top = counters[0].getBoundingClientRect().top;

    if (top < window.innerHeight - 50) {
        countersStarted = true;

        for (var k = 0; k < counters.length; k++) {
            countUp(counters[k]);
        }
    }
}


/* ---------- 4. FOOTER ---------- */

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


/* ---------- 5. DARK / LIGHT MODE ---------- */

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
