/* ============================================
   Aura Jewels - script.js
   Simple JavaScript: search, details popup, footer
   ============================================ */


/* ---------- 1. SEARCH BAR ---------- */

var searchForm = document.getElementById("searchForm");
var searchInput = document.getElementById("searchInput");
var searchInfo = document.getElementById("searchInfo");
var products = document.querySelectorAll(".same-page-product");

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

        if (name.includes(text)) {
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
    "Rose Gold Charm Bracelet": {
        desc: "A delicate bracelet with a soft rose-gold finish and cute charms.",
        material: "Rose gold finish",
        bestFor: "Daily wear, gifting",
        care: "Keep dry after use"
    }
};

var modal = document.getElementById("detailsModal");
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
    var details = productDetails[name];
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


/* ---------- 3. FOOTER ---------- */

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
