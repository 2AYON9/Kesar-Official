// ==============================
// DYNAMIC PRODUCT CATALOGUE
// ==============================

const productGrid = document.getElementById("productGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

// Display Products

function displayProducts(category = "all", search = "") {

    productGrid.innerHTML = "";

    const filteredProducts = products.filter(product => {

    const matchesCategory =
        category === "all" ||
        product.category === category;

    const matchesSearch =
        product.name.toLowerCase()
        .includes(search.trim().toLowerCase());

    return matchesCategory && matchesSearch;

});

// Search Results Status

const searchStatus = document.getElementById("searchStatus");
const searchResultText = document.getElementById("searchResultText");

if (searchStatus && searchResultText) {

    if (search.trim() !== "") {

        searchStatus.hidden = false;

        const count = filteredProducts.length;

        searchResultText.textContent =
            `${count} ${count === 1 ? "result" : "results"} for “${search.trim()}”`;

    } else {

        searchStatus.hidden = true;

    }

}

    if (filteredProducts.length === 0) {
        productGrid.textContent = search.trim()
    ? "No products found."
    : "Coming soon!";
        return;
    }

    filteredProducts.forEach(product => {

        const card = document.createElement("article");

        card.className = "catalogue-card";

        card.tabIndex = 0;

card.setAttribute("role", "button");
card.setAttribute("aria-haspopup", "dialog");

card.addEventListener("click", () => {
    openProductModal(product);
});

card.addEventListener("keydown", event => {

    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openProductModal(product);
    }

});

        card.innerHTML = `
            <div class="catalogue-image"
                 style="background-color: ${product.color}">

                <img src="${product.image}"
                     alt="${product.name}"
                     loading="lazy">

            </div>

            <div class="catalogue-info">

                <h3>${product.name}</h3>

                <div class="catalogue-details">

                    <span class="catalogue-quantity">
                        ${product.quantity}
                    </span>

                    <span class="catalogue-price">
                        ₹${product.price}
                    </span>

                </div>

            </div>
        `;

        productGrid.appendChild(card);

    });

}

// Category Filtering

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

       displayProducts(
    button.dataset.category,
    document.getElementById("productSearch")?.value || ""
);

    });

});

// Initial Display

if (productGrid) {
    displayProducts();
}
// Mobile Navigation

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        menuToggle.classList.toggle("active");
        navLinks.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            navLinks.classList.contains("active")
        );

    });

}
// ==========================
// CATEGORY SCROLL NAVIGATION
// ==========================

const categoryRow = document.querySelector(".category-filters");
const prevArrow = document.querySelector(".filter-prev");
const nextArrow = document.querySelector(".filter-next");

if (categoryRow && prevArrow && nextArrow) {

    function updateArrows() {

        const maxScroll =
            categoryRow.scrollWidth - categoryRow.clientWidth;

        prevArrow.hidden = categoryRow.scrollLeft <= 2;

        nextArrow.hidden =
            categoryRow.scrollLeft >= maxScroll - 2;
    }

    nextArrow.addEventListener("click", () => {
        categoryRow.scrollBy({
            left: 180,
            behavior: "smooth"
        });
    });

    prevArrow.addEventListener("click", () => {
        categoryRow.scrollBy({
            left: -180,
            behavior: "smooth"
        });
    });

    categoryRow.addEventListener("scroll", updateArrows);

    window.addEventListener("resize", updateArrows);
    window.addEventListener("load", updateArrows);

    updateArrows();
}
// ==========================
// PRODUCT SEARCH
// ==========================

const searchContainer = document.querySelector(".product-search");
const searchToggle = document.querySelector(".search-toggle");
const searchInput = document.getElementById("productSearch");

if (searchContainer && searchToggle && searchInput && productGrid) {

    function searchProducts() {

        const activeCategory =
            document.querySelector(".filter-btn.active")
            ?.dataset.category || "all";

        displayProducts(activeCategory, searchInput.value);
    }

    searchToggle.addEventListener("click", () => {

        const isOpen = searchContainer.classList.toggle("open");

        searchToggle.setAttribute("aria-expanded", isOpen);

        searchToggle.setAttribute(
            "aria-label",
            isOpen ? "Close search" : "Open search"
        );

        if (isOpen) {
            searchInput.focus();
        } else {
            searchInput.value = "";
            searchProducts();
        }

    });

    searchInput.addEventListener("input", searchProducts);

    searchInput.addEventListener("keydown", event => {

        if (event.key === "Enter") {

            event.preventDefault();
            searchInput.blur();

            document.getElementById("catalogue")
                .scrollIntoView({ behavior: "smooth" });

        }

        if (event.key === "Escape") {
            searchToggle.click();
        }

    });

}
// Close search when clicking outside

document.addEventListener("click", (event) => {

    if (
        searchContainer &&
        searchToggle &&
        searchContainer.classList.contains("open") &&
        !searchContainer.contains(event.target)
    ) {
        searchContainer.classList.remove("open");

searchToggle.setAttribute("aria-expanded", "false");
searchToggle.setAttribute("aria-label", "Open search");

searchInput?.blur();

if (suggestionsBox) {
    suggestionsBox.hidden = true;
}
    }

});
// ==============================
// LIVE SEARCH SUGGESTIONS
// ==============================

const suggestionsBox =
    document.getElementById("searchSuggestions");

if (searchInput && suggestionsBox && searchContainer) {

    function showSuggestions() {

        const query = searchInput.value
            .trim()
            .toLowerCase();

        suggestionsBox.replaceChildren();

        if (!query) {
            suggestionsBox.hidden = true;
            return;
        }

        const activeCategory =
            document.querySelector(".filter-btn.active")
            ?.dataset.category || "all";

        const matches = products.filter(product => {

            const matchesName =
                product.name.toLowerCase().includes(query);

            const matchesCategory =
                activeCategory === "all" ||
                product.category === activeCategory;

            return matchesName && matchesCategory;
        });

        suggestionsBox.hidden = false;

        // No matching products

        if (matches.length === 0) {

            suggestionsBox.innerHTML = `
                <div class="suggestion-empty">
                    No products found.
                </div>
            `;

            return;
        }

        // Heading

        suggestionsBox.innerHTML = `
            <div class="suggestion-heading">
                Product Suggestions
            </div>
        `;

        // Display maximum four products

        matches.slice(0, 4).forEach(product => {

            const item = document.createElement("button");

            item.type = "button";
            item.className = "suggestion-item";

            item.innerHTML = `

                <div class="suggestion-image"
                     style="background-color: ${product.color}">

                    <img src="${product.image}"
                         alt="">

                </div>

                <div class="suggestion-info">

                    <span class="suggestion-name">
                        ${product.name}
                    </span>

                    <span class="suggestion-category">
                        ${product.category.replaceAll("-", " ")}
                        · ${product.quantity}
                    </span>

                </div>

                <svg class="suggestion-arrow"
                     viewBox="0 0 24 24"
                     fill="none"
                     stroke="currentColor"
                     stroke-width="1.8"
                     stroke-linecap="round"
                     stroke-linejoin="round">

                    <path d="M7 17L17 7"/>
                    <path d="M7 7H17V17"/>

                </svg>
            `;

           item.addEventListener("click", (event) => {

    event.stopPropagation();

    openProductModal(product);

});

            suggestionsBox.appendChild(item);

        });

        // View All Results

        const viewAll = document.createElement("button");

        viewAll.type = "button";
        viewAll.className = "suggestion-view-all";

        viewAll.textContent =
            `View all results (${matches.length}) →`;

        viewAll.addEventListener("click", (event) => {

            event.stopPropagation();

            suggestionsBox.hidden = true;

            searchInput.blur();

            document.getElementById("catalogue")
                .scrollIntoView({
                    behavior: "smooth"
                });

        });

        suggestionsBox.appendChild(viewAll);

    }

    // Show suggestions while typing

    searchInput.addEventListener(
        "input",
        showSuggestions
    );

    searchInput.addEventListener(
        "focus",
        showSuggestions
    );

    // Hide suggestions

    searchInput.addEventListener("keydown", event => {

        if (event.key === "Enter" ||
            event.key === "Escape") {

            suggestionsBox.hidden = true;
        }

    });

    searchToggle.addEventListener("click", () => {

        if (!searchContainer.classList.contains("open")) {
            suggestionsBox.hidden = true;
        }

    });

    document.addEventListener("click", event => {

        if (!searchContainer.contains(event.target)) {
            suggestionsBox.hidden = true;
        }

    });

}
// ==============================
// CLOSE SEARCH ON PAGE SCROLL
// ==============================

let lastSearchScroll = window.scrollY;

window.addEventListener("scroll", () => {

    if (
        searchContainer &&
        searchToggle &&
        searchInput &&
        searchContainer.classList.contains("open") &&
        Math.abs(window.scrollY - lastSearchScroll) > 15
    ) {

        searchContainer.classList.remove("open");

        searchToggle.setAttribute("aria-expanded", "false");
        searchToggle.setAttribute("aria-label", "Open search");

        if (suggestionsBox) {
            suggestionsBox.hidden = true;
        }

        searchInput.blur();

    }

    if (!searchContainer?.classList.contains("open")) {
        lastSearchScroll = window.scrollY;
    }

}, { passive: true });

searchToggle?.addEventListener("click", () => {
    lastSearchScroll = window.scrollY;
});
// ==============================
// PRODUCT DETAILS POPUP
// ==============================

const productModal = document.getElementById("productModal");
const modalClose = document.getElementById("modalClose");
const modalImageArea = document.getElementById("modalImageArea");

function openProductModal(product) {

    if (!productModal || !product) return;

    const image = document.getElementById("modalImage");

    image.src = product.image;
    image.alt = product.name;

    modalImageArea.style.backgroundColor = product.color;

    document.getElementById("modalName").textContent =
        product.name;

    document.getElementById("modalCategory").textContent =
        product.category.replaceAll("-", " ") + " Collection";

    document.getElementById("modalQuantity").textContent =
        product.quantity;

    document.getElementById("modalPrice").textContent =
        "₹" + product.price;

    document.getElementById("modalDescription").textContent =
        product.description || "";

    // Hide search without clearing filtered results

    searchContainer?.classList.remove("open");

    searchToggle?.setAttribute("aria-expanded", "false");
    searchToggle?.setAttribute("aria-label", "Open search");

    if (suggestionsBox) {
        suggestionsBox.hidden = true;
    }

    searchInput?.blur();

    // Reset popup height

    productModal.style.removeProperty("height");

    productModal.showModal();

    productModal.querySelector(".modal-details").scrollTop = 0;
}

// Close popup

function closeProductModal() {

    productModal?.close();

}

if (productModal && modalClose) {

    modalClose.addEventListener("click", closeProductModal);

    // Close when clicking outside

    productModal.addEventListener("click", event => {

        if (event.target === productModal) {
            closeProductModal();
        }

    });

}
// ==============================
// DRAGGABLE MOBILE BOTTOM SHEET
// ==============================

if (productModal && modalImageArea) {

    let startY = 0;
    let startHeight = 0;
    let dragging = false;
    let pointerId = null;
    let startTime = 0;

    modalImageArea.addEventListener("pointerdown", event => {

        if (window.innerWidth > 768) return;

        if (event.target.closest(".modal-close")) return;

        if (!event.isPrimary || event.button !== 0) return;

        startY = event.clientY;
        startHeight = productModal.offsetHeight;
        startTime = performance.now();

        dragging = true;
        pointerId = event.pointerId;

        modalImageArea.setPointerCapture(pointerId);

        productModal.classList.add("dragging");

    });

    modalImageArea.addEventListener("pointermove", event => {

        if (!dragging || event.pointerId !== pointerId) return;

        const difference = startY - event.clientY;

        const newHeight = startHeight + difference;

        const maximumHeight = window.innerHeight * 0.95;

        productModal.style.height =
            Math.max(80, Math.min(newHeight, maximumHeight))
            + "px";

    });

    function finishDrag(event) {

        if (!dragging || event.pointerId !== pointerId) return;

        dragging = false;

        productModal.classList.remove("dragging");

        const height = productModal.offsetHeight;
        const screenHeight = window.innerHeight;

        const distance = event.clientY - startY;
        const duration = performance.now() - startTime;

        const fastSwipe =
            distance > 80 && duration < 250;

        if (event.type === "pointercancel") {

            productModal.style.height = "80dvh";

        } else if (height < screenHeight * 0.2 || fastSwipe) {

            closeProductModal();

        } else if (height < screenHeight * 0.55) {

            productModal.style.height = "30dvh";

        } else if (height > screenHeight * 0.875) {

            productModal.style.height = "95dvh";

        } else {

            productModal.style.height = "80dvh";

        }

        pointerId = null;

    }

    modalImageArea.addEventListener("pointerup", finishDrag);

    modalImageArea.addEventListener("pointercancel", finishDrag);

    productModal.addEventListener("close", () => {

        dragging = false;
        pointerId = null;

        productModal.classList.remove("dragging");

        productModal.style.removeProperty("height");

    });

    window.addEventListener("resize", () => {

        if (window.innerWidth > 768) {
            productModal.style.removeProperty("height");
        }

    });

}
// ==============================
// CLEAR SEARCH BUTTON
// ==============================

const clearSearchBtn = document.getElementById("clearSearch");

if (clearSearchBtn && searchInput) {

    clearSearchBtn.addEventListener("click", () => {

        searchInput.value = "";

        if (suggestionsBox) {
            suggestionsBox.hidden = true;
        }

        const activeCategory =
            document.querySelector(".filter-btn.active")
            ?.dataset.category || "all";

        displayProducts(activeCategory);

    });

}