/* ==========================================================
   Aura Jewels - script.js
   Simple, minimal JavaScript shared by index.html & profile.html
   ========================================================== */

// Add class so scroll-reveal elements fade in when JavaScript runs
document.body.classList.add("js-ready");


/* ================= 1. PRELOADER (LOADING SCREEN) ================= */

const preloader = document.getElementById("preloader");

// Hide the loading screen smoothly
function hidePreloader() {
    if (preloader != null) {
        preloader.classList.add("hide");
    }
}

window.addEventListener("load", function () {
    setTimeout(hidePreloader, 350);
});

setTimeout(hidePreloader, 2500);


/* ================= 2. DARK MODE / LIGHT MODE TOGGLE ================= */

const themeToggleBtn = document.getElementById("themeToggle");

const moonIconSvg = '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
const sunIconSvg = '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';

// Swap the theme toggle icon between moon and sun
function updateThemeIcon() {
    if (themeToggleBtn == null) {
        return;
    }

    if (document.body.classList.contains("dark-mode")) {
        themeToggleBtn.innerHTML = sunIconSvg;
    } else {
        themeToggleBtn.innerHTML = moonIconSvg;
    }
}

// Apply the theme saved earlier in localStorage
function loadSavedTheme() {
    if (localStorage.getItem("auraTheme") === "dark") {
        document.body.classList.add("dark-mode");
    }
    updateThemeIcon();
}

// Toggle dark mode on body and save the choice in localStorage
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("auraTheme", "dark");
    } else {
        localStorage.setItem("auraTheme", "light");
    }

    updateThemeIcon();
}

loadSavedTheme();

if (themeToggleBtn != null) {
    themeToggleBtn.addEventListener("click", toggleDarkMode);
}


/* ================= 3. MOBILE HAMBURGER MENU ================= */

const menuToggleBtn = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");

// Open or close the mobile menu drawer
function toggleMobileMenu() {
    navMenu.classList.toggle("open");
    menuToggleBtn.classList.toggle("open");
}

// Close the mobile menu when a link is clicked
function closeMobileMenu() {
    navMenu.classList.remove("open");
    menuToggleBtn.classList.remove("open");
}

if (menuToggleBtn != null && navMenu != null) {
    menuToggleBtn.addEventListener("click", toggleMobileMenu);

    for (let i = 0; i < navLinks.length; i++) {
        navLinks[i].addEventListener("click", closeMobileMenu);
    }
}


/* ================= 4. HERO TYPING TEXT EFFECT ================= */

const typingElement = document.getElementById("typingText");
const typingPhrases = [
    "Royal Bridal Trousseau",
    "22K Heritage Gold",
    "Sparkling Diamond Solitaires",
    "Timeless Everyday Elegance"
];
let phraseIndex = 0;
let letterIndex = 0;
let isDeleting = false;

// Type and erase phrases one character at a time in the hero section
function typeTextEffect() {
    const currentPhrase = typingPhrases[phraseIndex];
    let typingSpeed = 95;

    if (isDeleting) {
        letterIndex = letterIndex - 1;
        typingSpeed = 45;
    } else {
        letterIndex = letterIndex + 1;
    }

    typingElement.textContent = currentPhrase.slice(0, letterIndex);

    if (!isDeleting && letterIndex === currentPhrase.length) {
        isDeleting = true;
        typingSpeed = 1400;
    } else if (isDeleting && letterIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % typingPhrases.length;
        typingSpeed = 350;
    }

    setTimeout(typeTextEffect, typingSpeed);
}

if (typingElement != null) {
    typeTextEffect();
}


/* ================= 5. COLLECTION FILTER, SEARCH & LOOKBOOK ================= */

const filterButtons = document.querySelectorAll(".filter-btn");
const lookbookCards = document.querySelectorAll(".lookbook-card");
const searchInput = document.getElementById("searchInput");
const collectionCards = document.querySelectorAll(".collection-card");
const filterMessage = document.getElementById("filterMessage");
let activeCategory = "all";

// Show only products matching the selected category and search text
function filterProducts() {
    let searchText = searchInput.value.toLowerCase().trim();

    if (searchText.length > 3 && searchText.endsWith("s")) {
        searchText = searchText.slice(0, -1);
    }

    let visibleCount = 0;

    for (let i = 0; i < collectionCards.length; i++) {
        const card = collectionCards[i];
        const category = card.getAttribute("data-category");
        const title = card.querySelector("h3").textContent.toLowerCase();

        const matchesCategory = (activeCategory === "all" || category === activeCategory);
        const matchesSearch = (title.includes(searchText) || category.includes(searchText));

        if (matchesCategory && matchesSearch) {
            card.classList.remove("hidden");
            visibleCount = visibleCount + 1;
        } else {
            card.classList.add("hidden");
        }
    }

    if (visibleCount === 0) {
        filterMessage.textContent = "No jewellery pieces found. Try another category or word.";
    } else {
        filterMessage.textContent = "Showing " + visibleCount + " jewellery piece(s)";
    }
}

// Highlight the chosen category tab and refresh the visible products
function applyCategoryFilter(categoryName) {
    activeCategory = categoryName;

    for (let i = 0; i < filterButtons.length; i++) {
        if (filterButtons[i].getAttribute("data-category") === categoryName) {
            filterButtons[i].classList.add("active");
        } else {
            filterButtons[i].classList.remove("active");
        }
    }

    filterProducts();
}

// Handle category filter button clicks
function handleCategoryClick() {
    applyCategoryFilter(this.getAttribute("data-category"));
}

// Handle Lookbook card clicks by filtering that collection
function handleLookbookClick() {
    applyCategoryFilter(this.getAttribute("data-filter"));
}

if (searchInput != null && collectionCards.length > 0) {
    for (let i = 0; i < filterButtons.length; i++) {
        filterButtons[i].addEventListener("click", handleCategoryClick);
    }

    for (let j = 0; j < lookbookCards.length; j++) {
        lookbookCards[j].addEventListener("click", handleLookbookClick);
    }

    searchInput.addEventListener("input", filterProducts);
}


/* ================= 6. PRODUCT DETAILS MODAL & WISHLIST SAVE ================= */

const detailsModal = document.getElementById("detailsModal");
const modalImg = document.getElementById("modalImg");
const modalTag = document.getElementById("modalTag");
const modalTitle = document.getElementById("modalTitle");
const modalPrice = document.getElementById("modalPrice");
const modalDesc = document.getElementById("modalDesc");
const modalMaterial = document.getElementById("modalMaterial");
const modalBestFor = document.getElementById("modalBestFor");
const modalCare = document.getElementById("modalCare");
const saveWishlistBtn = document.getElementById("saveWishlistBtn");
const wishlistFeedback = document.getElementById("wishlistFeedback");
const detailButtons = document.querySelectorAll(".view-details");

// Read saved wishlist items from localStorage
function getSavedWishlist() {
    const raw = localStorage.getItem("auraWishlist");
    if (raw == null) {
        return [
            { title: "Maharaja Emerald Halo Ring", price: "₹82,400", image: "images/ring-emerald-halo.jpg" },
            { title: "Jaipur Maharani Meenakari Set", price: "₹3,45,000", image: "images/bridal-meenakari-set.jpg" }
        ];
    }
    return JSON.parse(raw);
}

// Open the details popup for the selected product card
function openDetailsModal(card) {
    const image = card.querySelector("img");
    const title = card.querySelector("h3").textContent;
    const price = card.querySelector(".price").textContent;

    modalImg.src = image.src;
    modalImg.alt = title;
    modalTitle.textContent = title;
    modalPrice.textContent = price;
    modalTag.textContent = card.getAttribute("data-tag");
    modalDesc.textContent = card.getAttribute("data-desc");
    modalMaterial.textContent = card.getAttribute("data-material");
    modalBestFor.textContent = card.getAttribute("data-best");
    modalCare.textContent = card.getAttribute("data-care");
    wishlistFeedback.textContent = "";

    detailsModal.classList.add("open");
    document.body.style.overflow = "hidden";
}

// Close the details popup
function closeDetailsModal() {
    detailsModal.classList.remove("open");
    document.body.style.overflow = "";
}

// Open the modal when any "View Details" button is clicked
function handleViewDetailsClick() {
    const card = this.closest(".product-card");
    openDetailsModal(card);
}

// Save the currently opened item into the user's Profile wishlist
function saveCurrentToWishlist() {
    const list = getSavedWishlist();
    const title = modalTitle.textContent;
    let alreadySaved = false;

    for (let i = 0; i < list.length; i++) {
        if (list[i].title === title) {
            alreadySaved = true;
        }
    }

    if (alreadySaved) {
        wishlistFeedback.textContent = "This piece is already saved in your Profile.";
        return;
    }

    list.push({
        title: title,
        price: modalPrice.textContent,
        image: modalImg.getAttribute("src")
    });

    localStorage.setItem("auraWishlist", JSON.stringify(list));
    wishlistFeedback.textContent = "Saved to your Royal Profile wishlist.";
}

if (detailsModal != null) {
    for (let i = 0; i < detailButtons.length; i++) {
        detailButtons[i].addEventListener("click", handleViewDetailsClick);
    }

    document.getElementById("modalClose").addEventListener("click", closeDetailsModal);
    document.getElementById("modalEnquire").addEventListener("click", closeDetailsModal);
    saveWishlistBtn.addEventListener("click", saveCurrentToWishlist);

    detailsModal.addEventListener("click", function (event) {
        if (event.target === detailsModal) {
            closeDetailsModal();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeDetailsModal();
        }
    });
}


/* ================= 7. SCROLL EFFECTS (NAVBAR, ACTIVE LINK, REVEAL, COUNTERS, TOP BTN) ================= */

const navbar = document.getElementById("navbar");
const scrollTopBtn = document.getElementById("scrollTopBtn");
const pageSections = document.querySelectorAll("section[id]");
const revealElements = document.querySelectorAll(".reveal");
const statsSection = document.getElementById("statsSection");
const counterElements = document.querySelectorAll(".counter");
let countersStarted = false;

// Add shadow and dark velvet background to navbar after scrolling
function updateNavbarStyle() {
    if (navbar == null) {
        return;
    }

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
}

// Show or hide the scroll-to-top button
function toggleScrollTopButton() {
    if (scrollTopBtn == null) {
        return;
    }

    if (window.scrollY > 300) {
        scrollTopBtn.classList.add("visible");
    } else {
        scrollTopBtn.classList.remove("visible");
    }
}

// Highlight the navbar link matching the section currently in view
function highlightActiveNavLink() {
    if (pageSections.length === 0) {
        return;
    }

    const scrollPosition = window.scrollY + 140;
    let activeId = "home";

    for (let i = 0; i < pageSections.length; i++) {
        const top = pageSections[i].offsetTop;
        const height = pageSections[i].offsetHeight;

        if (scrollPosition >= top && scrollPosition < top + height) {
            activeId = pageSections[i].getAttribute("id");
        }
    }

    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 20) {
        activeId = "contact";
    }

    for (let j = 0; j < navLinks.length; j++) {
        if (navLinks[j].getAttribute("href") === "#" + activeId) {
            navLinks[j].classList.add("active");
        } else {
            navLinks[j].classList.remove("active");
        }
    }
}

// Fade in elements as they enter the screen
function revealOnScroll() {
    for (let i = 0; i < revealElements.length; i++) {
        const elementTop = revealElements[i].getBoundingClientRect().top;

        if (elementTop < window.innerHeight - 60) {
            revealElements[i].classList.add("show");
        }
    }
}

// Animate a single stat counter from 0 to its target number
function animateCounter(counterEl) {
    const target = Number(counterEl.getAttribute("data-target"));
    const step = Math.ceil(target / 50);
    let current = 0;

    const timer = setInterval(function () {
        current = current + step;

        if (current >= target) {
            counterEl.textContent = target;
            clearInterval(timer);
        } else {
            counterEl.textContent = current;
        }
    }, 30);
}

// Start counting numbers once when the stats strip becomes visible
function startCountersIfVisible() {
    if (countersStarted || statsSection == null) {
        return;
    }

    const statsTop = statsSection.getBoundingClientRect().top;

    if (statsTop < window.innerHeight - 60) {
        countersStarted = true;

        for (let i = 0; i < counterElements.length; i++) {
            animateCounter(counterElements[i]);
        }
    }
}

// Run all scroll updates together
function handleScroll() {
    updateNavbarStyle();
    toggleScrollTopButton();
    highlightActiveNavLink();
    revealOnScroll();
    startCountersIfVisible();
}

// Smoothly scroll back to the top of the page
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

window.addEventListener("scroll", handleScroll);
window.addEventListener("load", handleScroll);

if (scrollTopBtn != null) {
    scrollTopBtn.addEventListener("click", scrollToTop);
}

handleScroll();


/* ================= 8. FORM VALIDATION HELPERS & CONTACT FORM ================= */

const contactCard = document.querySelector(".contact-card");
const contactForm = document.getElementById("contactForm");
const contactName = document.getElementById("contactName");
const contactEmail = document.getElementById("contactEmail");
const contactPhone = document.getElementById("contactPhone");
const contactMessage = document.getElementById("contactMessage");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const messageError = document.getElementById("messageError");
const successText = document.getElementById("successText");
const sendAnotherBtn = document.getElementById("sendAnotherBtn");

// Show an error message below an input field
function showFieldError(inputEl, errorEl, message) {
    inputEl.classList.add("invalid");
    errorEl.textContent = message;
}

// Clear the error message from an input field
function clearFieldError(inputEl, errorEl) {
    inputEl.classList.remove("invalid");
    errorEl.textContent = "";
}

// Check if an email address contains "@" and "." in valid positions
function isValidEmail(email) {
    const atIndex = email.indexOf("@");
    const dotIndex = email.lastIndexOf(".");

    if (atIndex > 0 && dotIndex > atIndex + 1 && dotIndex < email.length - 1) {
        return true;
    }
    return false;
}

// Count numeric digits in a phone number string
function countDigits(text) {
    let digits = 0;

    for (let i = 0; i < text.length; i++) {
        if (text[i] >= "0" && text[i] <= "9") {
            digits = digits + 1;
        }
    }
    return digits;
}

// Validate the Name input
function validateName() {
    if (contactName.value.trim().length < 2) {
        showFieldError(contactName, nameError, "Please enter your name (at least 2 characters).");
        return false;
    }
    clearFieldError(contactName, nameError);
    return true;
}

// Validate the Email input
function validateEmail() {
    if (!isValidEmail(contactEmail.value.trim())) {
        showFieldError(contactEmail, emailError, "Please enter a valid email address.");
        return false;
    }
    clearFieldError(contactEmail, emailError);
    return true;
}

// Validate optional Phone input
function validatePhone() {
    const phoneVal = contactPhone.value.trim();

    if (phoneVal !== "" && countDigits(phoneVal) < 10) {
        showFieldError(contactPhone, phoneError, "Please enter at least 10 digits.");
        return false;
    }
    clearFieldError(contactPhone, phoneError);
    return true;
}

// Validate the Message input
function validateMessage() {
    if (contactMessage.value.trim().length < 10) {
        showFieldError(contactMessage, messageError, "Please write at least 10 characters.");
        return false;
    }
    clearFieldError(contactMessage, messageError);
    return true;
}

// Validate all fields on Contact form submission
function handleContactSubmit(event) {
    event.preventDefault();

    const okName = validateName();
    const okEmail = validateEmail();
    const okPhone = validatePhone();
    const okMessage = validateMessage();

    if (okName && okEmail && okPhone && okMessage) {
        successText.textContent = "Thank you, " + contactName.value.trim() + "! We have received your enquiry.";
        contactCard.classList.add("sent");
    }
}

// Reset the contact form to allow another enquiry
function resetContactForm() {
    contactForm.reset();
    clearFieldError(contactName, nameError);
    clearFieldError(contactEmail, emailError);
    clearFieldError(contactPhone, phoneError);
    clearFieldError(contactMessage, messageError);
    contactCard.classList.remove("sent");
}

if (contactForm != null) {
    contactName.addEventListener("input", validateName);
    contactEmail.addEventListener("input", validateEmail);
    contactPhone.addEventListener("input", validatePhone);
    contactMessage.addEventListener("input", validateMessage);
    contactForm.addEventListener("submit", handleContactSubmit);
    sendAnotherBtn.addEventListener("click", resetContactForm);
}


/* ================= 9. PROFILE PAGE (EDIT DETAILS & WISHLIST) ================= */

const profileInfoView = document.getElementById("profileInfoView");
const editProfileForm = document.getElementById("editProfileForm");
const editProfileBtn = document.getElementById("editProfileBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");
const wishlistContainer = document.getElementById("wishlistContainer");

// Build 2-letter initials from the patron's full name
function getInitials(fullName) {
    const parts = fullName.trim().split(" ");
    if (parts.length >= 2) {
        return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return fullName.slice(0, 2).toUpperCase();
}

// Update profile labels and edit inputs with stored user data
function applyProfileToScreen(data) {
    document.getElementById("profileGreetingName").textContent = data.name;
    document.getElementById("displayFullName").textContent = data.name;
    document.getElementById("displayCityTop").textContent = data.city;
    document.getElementById("profileAvatar").textContent = getInitials(data.name);

    document.getElementById("viewName").textContent = data.name;
    document.getElementById("viewEmail").textContent = data.email;
    document.getElementById("viewPhone").textContent = data.phone;
    document.getElementById("viewCity").textContent = data.city;
    document.getElementById("viewPref").textContent = data.pref;

    document.getElementById("editName").value = data.name;
    document.getElementById("editEmail").value = data.email;
    document.getElementById("editPhone").value = data.phone;
    document.getElementById("editCity").value = data.city;
    document.getElementById("editPref").value = data.pref;
}

// Load saved profile details from localStorage
function loadSavedProfile() {
    const raw = localStorage.getItem("auraProfile");
    if (raw == null) {
        return;
    }
    applyProfileToScreen(JSON.parse(raw));
}

// Toggle between profile view mode and edit form mode
function toggleProfileEdit(showForm) {
    if (showForm) {
        profileInfoView.classList.add("hidden");
        editProfileForm.classList.remove("hidden");
    } else {
        editProfileForm.classList.add("hidden");
        profileInfoView.classList.remove("hidden");
    }
}

// Save edited profile fields into localStorage
function handleProfileSave(event) {
    event.preventDefault();

    const nameVal = document.getElementById("editName").value.trim();
    const emailVal = document.getElementById("editEmail").value.trim();
    const phoneVal = document.getElementById("editPhone").value.trim();
    const cityVal = document.getElementById("editCity").value.trim();
    const prefVal = document.getElementById("editPref").value.trim();
    const errorEl = document.getElementById("profileFormError");

    if (nameVal.length < 2 || !isValidEmail(emailVal)) {
        errorEl.textContent = "Please enter a valid name and email address.";
        return;
    }

    errorEl.textContent = "";
    const updatedProfile = {
        name: nameVal,
        email: emailVal,
        phone: phoneVal,
        city: cityVal,
        pref: prefVal
    };

    localStorage.setItem("auraProfile", JSON.stringify(updatedProfile));
    applyProfileToScreen(updatedProfile);
    toggleProfileEdit(false);
}

// Remove an item from the wishlist by index
function removeWishlistItem(indexToRemove) {
    const list = getSavedWishlist();
    list.splice(indexToRemove, 1);
    localStorage.setItem("auraWishlist", JSON.stringify(list));
    renderWishlist();
}

// Display saved jewellery pieces on the Profile page
function renderWishlist() {
    const list = getSavedWishlist();
    wishlistContainer.innerHTML = "";

    if (list.length === 0) {
        wishlistContainer.innerHTML = '<p class="profile-location">No saved pieces yet. Click "View Details" on any piece to save it here.</p>';
        return;
    }

    for (let i = 0; i < list.length; i++) {
        const item = list[i];
        const row = document.createElement("div");
        row.className = "wishlist-item";

        const img = document.createElement("img");
        img.className = "wishlist-thumb";
        img.src = item.image;
        img.alt = item.title;

        const info = document.createElement("div");
        info.className = "wishlist-info";

        const titleEl = document.createElement("h4");
        titleEl.textContent = item.title;

        const priceEl = document.createElement("p");
        priceEl.textContent = item.price;

        info.appendChild(titleEl);
        info.appendChild(priceEl);

        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "wishlist-remove";
        removeBtn.textContent = "Remove";
        removeBtn.setAttribute("data-index", i);
        removeBtn.addEventListener("click", function () {
            removeWishlistItem(Number(this.getAttribute("data-index")));
        });

        row.appendChild(img);
        row.appendChild(info);
        row.appendChild(removeBtn);
        wishlistContainer.appendChild(row);
    }
}

if (editProfileForm != null) {
    loadSavedProfile();
    renderWishlist();

    editProfileBtn.addEventListener("click", function () {
        toggleProfileEdit(true);
    });
    cancelEditBtn.addEventListener("click", function () {
        toggleProfileEdit(false);
    });
    editProfileForm.addEventListener("submit", handleProfileSave);
}


/* ================= 10. NEWSLETTER & FOOTER YEAR ================= */

const newsletterForm = document.getElementById("newsletterForm");
const newsletterEmail = document.getElementById("newsletterEmail");
const newsletterMsg = document.getElementById("newsletterMsg");

// Validate footer newsletter email and show inline feedback
function handleNewsletterSubmit(event) {
    event.preventDefault();
    const email = newsletterEmail.value.trim();

    if (isValidEmail(email)) {
        newsletterMsg.textContent = "Thank you for joining the Aura Jewels private preview list.";
        newsletterForm.reset();
    } else {
        newsletterMsg.textContent = "Please enter a valid email address.";
    }
}

// Set current year automatically in the footer
function updateFooterYear() {
    const yearElement = document.getElementById("currentYear");
    if (yearElement != null) {
        yearElement.textContent = new Date().getFullYear();
    }
}

if (newsletterForm != null) {
    newsletterForm.addEventListener("submit", handleNewsletterSubmit);
}

updateFooterYear();
