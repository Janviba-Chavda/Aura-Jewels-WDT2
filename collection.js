/* ============================================
   Aura Jewels - script.js
   Simple JavaScript: search, details popup, footer
   ============================================ */


/* ---------- 1. SEARCH BAR ---------- */

var searchForm = document.getElementById("searchForm");
var searchInput = document.getElementById("searchInput");
var searchInfo = document.getElementById("searchInfo");
var products = document.querySelectorAll(".same-page-product, .productcard");

function searchProducts() {
    var text = searchInput.value.toLowerCase().trim();

    // "rings" -> "ring" so that plural words also work
    if (text.length > 3 && text.endsWith("s")) {
        text = text.slice(0, -1);
    }

    var found = 0;
    var firstMatch = null;

    for (var i = 0; i < products.length; i++) {
        var name = products[i].querySelector("h3").textContent.toLowerCase();

        // match at the start of a word: "ring" finds "Elegant ring" but not "Earrings"
        if ((" " + name).includes(" " + text)) {
            products[i].classList.remove("is-hidden");   // show product
            found = found + 1;
            if (firstMatch == null) {
                firstMatch = products[i];
            }
        } else {
            products[i].classList.add("is-hidden");      // hide product
        }
    }

    // message under the search bar
    if (text == "") {
        searchInfo.textContent = "";
    } else if (found == 0) {
        searchInfo.textContent = "No jewellery found. Try ring, necklace or earrings.";
    } else {
        searchInfo.textContent = found + " item(s) found";
    }

    resetSlider();
    refreshSearchBox();

    return firstMatch;
}

// search while typing
searchInput.addEventListener("input", function () {
    searchProducts();
});

// search when button is clicked or Enter is pressed
searchForm.addEventListener("submit", function (event) {
    event.preventDefault();               // stop page reload
    var first = searchProducts();
    if (first != null && searchInput.value.trim() != "") {
        first.scrollIntoView();           // go to the first result
    }
});



/* ---------- extra search features: quick buttons, clear button, keys ---------- */

var searchBox = document.getElementById("searchBox");
var searchClear = document.getElementById("searchClear");
var chips = document.querySelectorAll(".chip");

// show the clear button only when text is typed, and highlight the matching chip
function refreshSearchBox() {
    var text = searchInput.value.toLowerCase().trim();

    searchForm.classList.toggle("has-text", text != "");

    for (var c = 0; c < chips.length; c++) {
        chips[c].classList.toggle("active", chips[c].getAttribute("data-word") == text);
    }
}

// click on a quick button (chip): put its word in the search box
for (var c = 0; c < chips.length; c++) {
    chips[c].addEventListener("click", function () {
        var word = this.getAttribute("data-word");

        if (searchInput.value.toLowerCase().trim() == word) {
            searchInput.value = "";        // clicking again removes the filter
        } else {
            searchInput.value = word;
        }
        searchProducts();
    });
}

// clear (x) button
if (searchClear != null) {
    searchClear.addEventListener("click", function () {
        searchInput.value = "";
        searchProducts();
        searchInput.focus();
    });
}

// press "/" to go to the search box, press Esc to clear it
document.addEventListener("keydown", function (event) {
    var tag = document.activeElement.tagName;

    if (event.key == "/" && tag != "INPUT" && tag != "TEXTAREA") {
        event.preventDefault();
        searchInput.focus();
    }

    if (event.key == "Escape" && document.activeElement == searchInput) {
        searchInput.value = "";
        searchProducts();
        searchInput.blur();
    }
});

// if your menu is fixed at the top, keep the search bar just below it
var menu = document.querySelector(".navigation");

if (searchBox != null && menu != null && getComputedStyle(menu).position == "fixed") {
    searchBox.style.top = (menu.offsetHeight + 10) + "px";
}


/* ---------- 2. VIEW DETAILS POPUP ---------- */

// Details of each product. You can edit this text easily.
var productDetails = {
    "Elegant Ring": {
        desc: "A simple and graceful ring that looks beautiful for daily wear and for special occasions.",
        material: "Gold finish with stone",
        bestFor: "Daily wear, gifting",
        care: "Keep dry, store in a box"
    },
    "Golden Necklace": {
        desc: "A shiny golden necklace that adds charm to both traditional and modern outfits.",
        material: "Gold finish",
        bestFor: "Festivals, parties",
        care: "Avoid perfume and water"
    },
    "Diamond Earrings": {
        desc: "Sparkling earrings with a diamond look that suit every face and hairstyle.",
        material: "Diamond-look stones",
        bestFor: "Parties, office wear",
        care: "Wipe with a soft cloth"
    },
    "Diamond Bracelet": {
        desc: "A light and stylish bracelet with a bright sparkle, comfortable to wear all day.",
        material: "Diamond-look stones",
        bestFor: "Gifting, daily wear",
        care: "Store away from other jewellery"
    },
    "Silver Bangles": {
        desc: "Classic silver bangles with a smooth finish that go well with any dress.",
        material: "Silver",
        bestFor: "Daily wear, festivals",
        care: "Clean with a soft cloth"
    },
    "Wedding Necklace": {
        desc: "A grand necklace designed for weddings and big celebrations, made to stand out.",
        material: "Gold finish with stones",
        bestFor: "Weddings, bridal wear",
        care: "Keep in a box, avoid water"
    },
    "Royal Pearl Drop Earrings": {
        desc: "Elegant pearl earrings with a modern and graceful design that add a royal touch.",
        material: "Pearl",
        bestFor: "Parties, weddings",
        care: "Keep away from perfume"
    },
    "Gorgeous Bridal Gold Necklace Designs": {
        desc: "A beautiful golden bridal necklace designed for a rich and luxurious look.",
        material: "Gold",
        bestFor: "Bridal wear, weddings",
        care: "Store in a soft pouch"
    },
    "Elegant Emerald Ring": {
        desc: "A graceful ring with a green emerald stone and a timeless royal appearance.",
        material: "Gold with emerald",
        bestFor: "Gifting, special days",
        care: "Avoid hard knocks"
    },
    "Pendants": {
        desc: "Light and pretty pendants that go well with any neckline, from daily wear to parties.",
        material: "Gold finish with stones",
        bestFor: "Daily wear, gifting",
        care: "Keep dry, store in a pouch"
    },
    "Diamond Jewellery Combo": {
        desc: "A full matching set with a bright diamond-look sparkle, made for weddings and big days.",
        material: "Diamond-look stones",
        bestFor: "Weddings, functions",
        care: "Store each piece separately"
    },
    "Real Pearl Jewelry Sets": {
        desc: "A soft and classy pearl set with a smooth shine that suits both traditional and modern looks.",
        material: "Pearl",
        bestFor: "Functions, gifting",
        care: "Keep away from perfume and water"
    },
    "Diamond ring": {
        desc: "A shining ring with a diamond look, simple enough for daily wear and special enough for gifting.",
        material: "Gold finish with diamond-look stone",
        bestFor: "Engagement, gifting",
        care: "Wipe with a soft cloth"
    },
    "Gold Earrings": {
        desc: "Traditional gold earrings with a rich design that give a royal look to any outfit.",
        material: "Gold",
        bestFor: "Festivals, weddings",
        care: "Store in a soft box"
    },
    "Gold Bracelet": {
        desc: "A neat and strong gold bracelet with a smooth finish for everyday style.",
        material: "Gold",
        bestFor: "Daily wear, gifting",
        care: "Avoid water and perfume"
    },
    "Ankle bracelet charm infinity gold": {
        desc: "A cute anklet with a gold infinity charm, light and comfortable to wear all day.",
        material: "Gold",
        bestFor: "Daily wear, gifting",
        care: "Keep dry after use"
    },
    "Golden Blossom Gold Plated Plain Haram": {
        desc: "A long plain haram with a flower-style design and a gold-plated shine for traditional outfits.",
        material: "Gold plated",
        bestFor: "Festivals, weddings",
        care: "Store in a box, keep dry"
    },
    "Royal Meenakari Maharani Heritage Set": {
        desc: "A heritage set with colourful meenakari work that gives a royal, traditional look.",
        material: "Meenakari work",
        bestFor: "Weddings, festivals",
        care: "Keep away from water"
    },
    "Rose Gold Charm Bracelet": {
        desc: "A delicate bracelet with a soft rose-gold finish and cute charms.",
        material: "Rose gold finish",
        bestFor: "Daily wear, gifting",
        care: "Keep dry after use"
    }
};


// find the details of a product by its name (capital/small letters do not matter)
function findDetails(name) {
    var wanted = name.toLowerCase().trim();

    for (var key in productDetails) {
        if (key.toLowerCase() == wanted) {
            return productDetails[key];
        }
    }
    return undefined;
}

var modal = document.getElementById("detailsModal");
var modalBox = document.querySelector(".modal-box");
var modalImg = document.getElementById("modalImg");
var modalTag = document.getElementById("modalTag");
var modalTitle = document.getElementById("modalTitle");
var modalPrice = document.getElementById("modalPrice");
var modalDesc = document.getElementById("modalDesc");
var modalMaterial = document.getElementById("modalMaterial");
var modalBestFor = document.getElementById("modalBestFor");
var modalCare = document.getElementById("modalCare");

// open the popup and fill it with the product's data
function openDetails(card) {
    var name = card.querySelector("h3").textContent;
    var allP = card.querySelectorAll("p");
    var price = allP[allP.length - 1].textContent;     // last <p> is the price

    // default text, in case a product is not in productDetails
    var details = findDetails(name);
    if (details == undefined) {
        details = {
            desc: "Beautiful jewellery from Aura Jewels.",
            material: "-",
            bestFor: "-",
            care: "-"
        };
    }

    modalImg.src = card.querySelector("img").src;
    modalImg.alt = name;
    modalTitle.textContent = name;
    modalPrice.textContent = price;
    modalDesc.textContent = details.desc;
    modalMaterial.textContent = details.material;
    modalBestFor.textContent = details.bestFor;
    modalCare.textContent = details.care;

    // show NEW tag for new arrivals
    if (card.querySelector(".new") != null) {
        modalTag.textContent = "NEW";
    } else {
        modalTag.textContent = "COLLECTION";
    }

    // --- animation: the popup grows out of the product you clicked ---
    var rect = card.getBoundingClientRect();                            // position of the product on screen
    var fromX = rect.left + rect.width / 2 - window.innerWidth / 2;     // distance from the screen centre
    var fromY = rect.top + rect.height / 2 - window.innerHeight / 2;

    modalBox.style.transition = "none";                                 // jump to the start position
    modalBox.style.setProperty("--from-x", fromX + "px");
    modalBox.style.setProperty("--from-y", fromY + "px");
    modalBox.offsetWidth;                                               // let the browser apply it
    modalBox.style.transition = "";                                     // switch the animation back on

    modal.classList.add("open");
    document.body.style.overflow = "hidden";           // stop page scrolling behind
}

function closeDetails() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
}

// every "View Details" button
var detailButtons = document.querySelectorAll(".view-details");

for (var i = 0; i < detailButtons.length; i++) {
    detailButtons[i].addEventListener("click", function () {
        var card = this.parentElement;                 // the product box
        openDetails(card);
    });
}

// ways to close the popup
document.getElementById("modalClose").addEventListener("click", closeDetails);
document.getElementById("modalContinue").addEventListener("click", closeDetails);
document.getElementById("modalEnquire").addEventListener("click", closeDetails);

// click on the dark background
modal.addEventListener("click", function (event) {
    if (event.target == modal) {
        closeDetails();
    }
});

// press Esc key
document.addEventListener("keydown", function (event) {
    if (event.key == "Escape") {
        closeDetails();
    }
});



/* ---------- 3. PRODUCT SLIDER (left / right arrows) ---------- */

var grid = document.querySelector(".collection-grid");
var prevBtn = document.getElementById("slidePrev");
var nextBtn = document.getElementById("slideNext");

// how far to move: one card + the gap between cards
function slideAmount() {
    var card = grid.querySelector(".productcard:not(.is-hidden)");

    if (card == null) {
        return 300;
    }
    return card.offsetWidth + 24;
}

// hide the arrow at the start and at the end of the row
function updateArrows() {
    if (grid == null || prevBtn == null || nextBtn == null) {
        return;
    }
    prevBtn.classList.toggle("off", grid.scrollLeft < 5);
    nextBtn.classList.toggle("off", grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 5);
}

// go back to the first product (used after a search)
function resetSlider() {
    if (grid == null) {
        return;
    }
    grid.scrollLeft = 0;
    updateArrows();
}

if (grid != null && prevBtn != null && nextBtn != null) {

    prevBtn.addEventListener("click", function () {
        grid.scrollBy({ left: -slideAmount(), behavior: "smooth" });
    });

    nextBtn.addEventListener("click", function () {
        grid.scrollBy({ left: slideAmount(), behavior: "smooth" });
    });

    grid.addEventListener("scroll", updateArrows);   // while scrolling or swiping
    window.addEventListener("resize", updateArrows);
    window.addEventListener("load", updateArrows);   // after the pictures are loaded
    updateArrows();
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
