// ==================== NAVBAR & MOBILE MENU ====================
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn ? menuBtn.querySelector("i") : null;

if (menuBtn && navLinks && menuBtnIcon) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("open");
        const isOpen = navLinks.classList.contains("open");
        menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-3-line");
    });

    navLinks.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtnIcon.setAttribute("class", "ri-menu-3-line");
    });
}

// ==================== SWIPER SLIDER ====================
const swiper = new Swiper(".swiper", {
    slidesPerView: 3,
    spaceBetween: 16,
    loop: true,
    breakpoints: {
        0: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 }
    }
});

// ==================== SCROLL REVEAL ====================
if (typeof ScrollReveal === "function") {
    const sr = ScrollReveal({
        distance: "36px",
        origin: "bottom",
        duration: 750,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        clear: true
    });

    sr.reveal(".header_image img", { origin: "right", interval: 180 });
    sr.reveal(".header_content h1", { delay: 200 });
    sr.reveal(".header_content .section_description", { origin: "right", delay: 320 });
    sr.reveal(".header_content form", { origin: "right", delay: 440 });

    sr.reveal(".choose_image img", { origin: "left" });
    sr.reveal(".choose_content .section_subheader", { delay: 140 });
    sr.reveal(".choose_content .section_header", { delay: 240 });
    sr.reveal(".choose_list li", { delay: 320, interval: 160 });

    sr.reveal(".popular_bg", { origin: "left", duration: 1200, opacity: 0.25 });

    sr.reveal(".explore_image img", { origin: "right" });
    sr.reveal(".explore_content .section_subheader", { delay: 140 });
    sr.reveal(".explore_content .section_header", { delay: 240 });
    sr.reveal(".explore_content .section_description", { delay: 340 });
    sr.reveal(".explore_content .explore_btn", { delay: 420 });
    sr.reveal(".explore_grid div", { delay: 480, interval: 140 });

    sr.reveal(".client_bg", { origin: "left", duration: 1200, opacity: 0.2 });

    sr.reveal(".subscribe_container .section_header", { origin: "right" });
    sr.reveal(".subscribe_container .section_description", { delay: 180 });
    sr.reveal(".subscribe_container form", { delay: 300 });
}

// ==================== CLIENT TESTIMONIALS ====================
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const clientCards = Array.from(document.querySelectorAll(".client_card"));
let activeClientIndex = Math.max(0, clientCards.findIndex((card) => card.classList.contains("active")));

function showTestimonial(index) {
    if (!clientCards.length) return;
    activeClientIndex = (index + clientCards.length) % clientCards.length;
    clientCards.forEach((card, i) => {
        card.classList.toggle("active", i === activeClientIndex);
    });
}

nextBtn?.addEventListener("click", () => showTestimonial(activeClientIndex + 1));
prevBtn?.addEventListener("click", () => showTestimonial(activeClientIndex - 1));

// ==================== TOAST HELPER ====================
const toastEl = document.getElementById("toast");
let toastTimer;

function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2800);
}

// ==================== MODAL HELPERS ====================
const registerModal = document.getElementById("register-modal");
const packageModal = document.getElementById("package-modal");
const wishlistModal = document.getElementById("wishlist-modal");

function openModal(modal) {
    if (!modal) return;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
}

function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
}

document.getElementById("register-btn")?.addEventListener("click", () => openModal(registerModal));
document.getElementById("close-register")?.addEventListener("click", () => closeModal(registerModal));
document.getElementById("close-package")?.addEventListener("click", () => closeModal(packageModal));
document.getElementById("close-wishlist")?.addEventListener("click", () => closeModal(wishlistModal));

[registerModal, packageModal, wishlistModal].forEach((modal) => {
    modal?.addEventListener("click", (e) => {
        if (e.target === modal) closeModal(modal);
    });
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        [registerModal, packageModal, wishlistModal].forEach(closeModal);
    }
});

const registerForm = document.getElementById("register-form");
registerForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("reg-name")?.value.trim() || "Traveller";
    const dest = document.getElementById("reg-dest")?.value.trim();
    showToast(dest ? `Enquiry received for ${name} (${dest})!` : `Thanks ${name}, we received your enquiry!`);
    registerForm.reset();
    closeModal(registerModal);
});

// ==================== WISHLIST (LOCALSTORAGE) ====================
const WISHLIST_KEY = "nexttoor_wishlist_v1";
const wishlistCountEl = document.getElementById("wishlist-count");
const wishlistItemsEl = document.getElementById("wishlist-items");
const popularCards = Array.from(document.querySelectorAll(".popular_card"));

function loadWishlist() {
    try {
        const parsed = JSON.parse(localStorage.getItem(WISHLIST_KEY) || "[]");
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

let wishlist = loadWishlist();

function saveWishlist() {
    try {
        localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
        // Ignore storage quota errors in restricted modes
    }
}

function getCardData(card) {
    return {
        id: card.dataset.id,
        name: card.dataset.name,
        price: card.dataset.price,
        duration: card.dataset.duration,
        rating: card.dataset.rating,
        img: card.dataset.img,
        highlights: (card.dataset.highlights || "").split(",").map((s) => s.trim()).filter(Boolean)
    };
}

function syncWishlistUI() {
    const savedIds = new Set(wishlist.map((item) => item.id));
    if (wishlistCountEl) wishlistCountEl.textContent = String(wishlist.length);

    popularCards.forEach((card) => {
        const btn = card.querySelector(".wishlist_btn");
        const icon = btn?.querySelector("i");
        const isSaved = savedIds.has(card.dataset.id);
        btn?.classList.toggle("saved", isSaved);
        if (icon) icon.className = isSaved ? "ri-heart-3-fill" : "ri-heart-3-line";
    });

    if (!wishlistItemsEl) return;
    if (!wishlist.length) {
        wishlistItemsEl.innerHTML = `<p class="wishlist_empty">No destinations saved yet. Tap the heart icon on any package.</p>`;
        return;
    }

    wishlistItemsEl.innerHTML = wishlist
        .map(
            (item) => `
            <div class="wishlist_item">
                <img src="${item.img}" alt="${item.name}">
                <div class="wishlist_item_info">
                    <h4>${item.name}</h4>
                    <p>${item.price} · ${item.duration}</p>
                </div>
                <button type="button" class="wishlist_remove_btn" data-remove-id="${item.id}" aria-label="Remove ${item.name}">
                    <i class="ri-delete-bin-line"></i>
                </button>
            </div>
        `
        )
        .join("");
}

function toggleWishlist(data) {
    const exists = wishlist.some((item) => item.id === data.id);
    if (exists) {
        wishlist = wishlist.filter((item) => item.id !== data.id);
        showToast(`Removed ${data.name} from wishlist`);
    } else {
        wishlist.push(data);
        showToast(`Saved ${data.name} to wishlist`);
    }
    saveWishlist();
    syncWishlistUI();
}

document.getElementById("wishlist-nav-btn")?.addEventListener("click", () => {
    syncWishlistUI();
    openModal(wishlistModal);
});

wishlistItemsEl?.addEventListener("click", (e) => {
    const removeBtn = e.target.closest("[data-remove-id]");
    if (!removeBtn) return;
    const id = removeBtn.dataset.removeId;
    wishlist = wishlist.filter((item) => item.id !== id);
    saveWishlist();
    syncWishlistUI();
    showToast("Removed from wishlist");
});

// ==================== PACKAGE DETAILS MODAL (NO IMAGE) ====================
const pkgDetailsMap = {
    lakshadweep: {
        tagline: "Crystal-clear lagoons, coral reefs, and quiet tropical beaches.",
        bestTime: "Oct – May",
        places: ["Agatti Island", "Bangaram Atoll", "Kavaratti Beach", "Kalpeni"]
    },
    assam: {
        tagline: "Lush tea gardens, wildlife safaris, and mighty river cruises.",
        bestTime: "Nov – Apr",
        places: ["Kaziranga National Park", "Majuli Island", "Guwahati", "Sivasagar"]
    },
    kashmir: {
        tagline: "Snow-capped valleys, serene lakes, and iconic houseboat stays.",
        bestTime: "Mar – Oct",
        places: ["Srinagar Dal Lake", "Gulmarg", "Pahalgam", "Sonamarg"]
    },
    maharashtra: {
        tagline: "Historic forts, misty Sahyadri hills, and scenic Konkan shores.",
        bestTime: "Oct – Mar",
        places: ["Raigad Fort", "Lonavala", "Mahabaleshwar", "Alibaug"]
    },
    rajasthan: {
        tagline: "Royal palaces, golden desert dunes, and vibrant folk culture.",
        bestTime: "Oct – Mar",
        places: ["Jaipur Amber Fort", "Jaisalmer Dunes", "Udaipur Lakes", "Jodhpur"]
    },
    odisha: {
        tagline: "Ancient temple architecture, golden beaches, and coastal lagoons.",
        bestTime: "Oct – Mar",
        places: ["Puri Jagannath Temple", "Konark Sun Temple", "Chilika Lake", "Bhubaneswar"]
    },
    punjab: {
        tagline: "Warm hospitality, sacred landmarks, and unforgettable Punjabi food.",
        bestTime: "Oct – Mar",
        places: ["Golden Temple", "Wagah Border", "Jallianwala Bagh", "Chandigarh"]
    },
    "uttar-pradesh": {
        tagline: "Timeless heritage, sacred river ghats, and architectural wonders.",
        bestTime: "Oct – Mar",
        places: ["Taj Mahal Agra", "Varanasi Ghats", "Sarnath", "Ayodhya"]
    },
    kanyakumari: {
        tagline: "Where three oceans meet beneath dramatic sunrises and sunsets.",
        bestTime: "Oct – Mar",
        places: ["Vivekananda Rock", "Thiruvalluvar Statue", "Triveni Sangam", "Padmanabhapuram"]
    },
    karnataka: {
        tagline: "Royal heritage palaces, misty coffee estates, and ancient ruins.",
        bestTime: "Oct – Apr",
        places: ["Mysore Palace", "Coorg", "Hampi", "Gokarna"]
    }
};

const pkgTitleEl = document.getElementById("pkg-modal-title");
const pkgRatingEl = document.getElementById("pkg-modal-rating");
const pkgTaglineEl = document.getElementById("pkg-modal-tagline");
const pkgPriceEl = document.getElementById("pkg-modal-price");
const pkgDurationEl = document.getElementById("pkg-modal-duration");
const pkgBestTimeEl = document.getElementById("pkg-modal-besttime");
const pkgPlacesEl = document.getElementById("pkg-modal-places");
const pkgHighlightsEl = document.getElementById("pkg-modal-highlights");
const pkgBookBtn = document.getElementById("pkg-book-btn");
let selectedPackageName = "";

popularCards.forEach((card) => {
    const wishBtn = card.querySelector(".wishlist_btn");
    wishBtn?.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleWishlist(getCardData(card));
    });

    card.addEventListener("click", () => {
        const data = getCardData(card);
        const extra = pkgDetailsMap[data.id] || {
            tagline: "Curated journey across scenic landscapes & local culture.",
            bestTime: "Oct – Mar",
            places: [data.name]
        };

        selectedPackageName = data.name;
        if (pkgTitleEl) pkgTitleEl.textContent = data.name;
        if (pkgRatingEl) pkgRatingEl.textContent = `★ ${data.rating}`;
        if (pkgTaglineEl) pkgTaglineEl.textContent = extra.tagline;
        if (pkgPriceEl) pkgPriceEl.textContent = data.price;
        if (pkgDurationEl) pkgDurationEl.textContent = data.duration;
        if (pkgBestTimeEl) pkgBestTimeEl.textContent = extra.bestTime;

        if (pkgPlacesEl) {
            pkgPlacesEl.innerHTML = extra.places.map((place) => `<span>${place}</span>`).join("");
        }

        if (pkgHighlightsEl) {
            pkgHighlightsEl.innerHTML = data.highlights
                .map((point) => `<li><i class="ri-checkbox-circle-fill"></i>${point}</li>`)
                .join("");
        }

        openModal(packageModal);
    });
});

pkgBookBtn?.addEventListener("click", () => {
    closeModal(packageModal);
    const destInput = document.getElementById("reg-dest");
    if (destInput && selectedPackageName) destInput.value = selectedPackageName;
    openModal(registerModal);
});

syncWishlistUI();
// ==================== SEARCH & SUBSCRIBE FORMS ====================
const searchForm = document.getElementById("search-form");
searchForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const query = (document.getElementById("location")?.value || "").trim().toLowerCase();
    const rawBudget = (document.getElementById("price")?.value || "").replace(/[^0-9]/g, "");
    const maxBudget = rawBudget ? Number(rawBudget) : Infinity;

    const matchIndex = popularCards.findIndex((card) => {
        const name = (card.dataset.name || "").toLowerCase();
        const priceNum = Number((card.dataset.price || "").replace(/[^0-9]/g, "")) || Infinity;
        const nameMatches = !query || name.includes(query);
        return nameMatches && priceNum <= maxBudget;
    });

    document.getElementById("package")?.scrollIntoView({ behavior: "smooth" });

    if (matchIndex >= 0) {
        swiper.slideToLoop(matchIndex);
        showToast(`Showing ${popularCards[matchIndex].dataset.name} package`);
    } else {
        showToast("No exact match found — browsing all destinations");
    }
});

const subscribeForm = document.getElementById("subscribe-form");
subscribeForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const emailInput = document.getElementById("subscribe-email");
    const email = emailInput?.value.trim();
    if (!email) return;
    showToast(`Subscribed ${email} for NextToor deals!`);
    subscribeForm.reset();
});
