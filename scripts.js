const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const input = document.getElementById("searchInput");
const searchBtnMobile = document.getElementById("searchBtnMobile");
const searchInputMobile = document.getElementById("searchInputMobile");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");
const navbar = document.querySelector(".navbar");
const products = [
  {
    name: "Printed Tape",
    price: "4 AED",
    image: "assets/products/MPT.jpg"
  },
  {
    name: "Bubble Roll",
    price: "4 AED",
    image: "assets/products/Bubble-Roll.jpg"
  },
  {
    name: "Cargo Packing",
    price: "4 AED",
    image: "assets/products/PP-Sack.jpg"
  },
  {
    name: "Marker",
    price: "4 AED",
    image: "assets/products/Pilot-Marker.jpg"
  }
];

// Desktop search (existing behavior)
if (searchBtn && searchInput) {
  searchBtn.addEventListener("click", () => {
    // only toggle inline input on larger viewports
    if (window.innerWidth > 900) {
      searchInput.style.display =
        searchInput.style.display === "block" ? "none" : "block";
      if (searchInput.style.display === "block") searchInput.focus();
    }
  });
}


// Mobile search button (shows search row under navbar)
if (searchBtnMobile && searchInputMobile && navbar) {
  searchBtnMobile.addEventListener("click", () => {
    // toggle navbar class which shows the mobile search row via CSS
    navbar.classList.toggle("search-open");
    // ensure nav menu is closed when search opens
    navLinks.classList.remove("mobile-open");
    if (navbar.classList.contains("search-open")) {
      // small delay to ensure element is visible before focusing
      setTimeout(() => searchInputMobile.focus(), 50);
    }
  });
}

// Menu toggle for mobile
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("mobile-open");
    // if menu opens, close search row
    navbar.classList.remove("search-open");
  });
}

// Close mobile menu/search when resizing to desktop
window.addEventListener("resize", () => {
  if (window.innerWidth > 900) {
    // ensure mobile-only classes removed
    navLinks.classList.remove("mobile-open");
    navbar.classList.remove("search-open");
    // hide any inline desktop search input
    if (searchInput) searchInput.style.display = "none";
  }
});

//CARD rendering function
const productList = [...products, ...products, ...products, ...products];
function renderProducts(list) {
  const grid = document.querySelector(".product-grid");
  if (!grid) return;

  grid.innerHTML = "";

  list.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <div class="card-image">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="card-info">
        <span class="product-name">${product.name}</span>
        <span class="product-price">${product.price}</span>
      </div>
    `;

    grid.appendChild(card);
  });
}


function filterProducts(query) {
  const q = query.toLowerCase();

  if (!q) return productList;

  return productList
    .map(product => {
      const name = product.name.toLowerCase();
      const index = name.indexOf(q);
      return { ...product, index };
    })
    .filter(p => p.index !== -1)
    .sort((a, b) => {
      if (a.index !== b.index) return a.index - b.index;
      return a.name.localeCompare(b.name);
    });
}

function setupNavbarSearch(inputElement) {
  if (!inputElement) return;

  inputElement.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const query = inputElement.value.trim();

      if (query) {
        window.location.href = `products.html?search=${encodeURIComponent(query)}`;
      }
    }
  });
}

const navbarInputDesktop = document.getElementById("searchInput");
const navbarInputMobile = document.getElementById("searchInputMobile");

setupNavbarSearch(navbarInputDesktop);
setupNavbarSearch(navbarInputMobile);

function getSearchQuery() {
  const params = new URLSearchParams(window.location.search);
  return params.get("search") || "";
}


const productSearchInput = document.querySelector(".product-search input");

if (productSearchInput) {
  // Initial render
  renderProducts(productList);

  // Check if redirected from navbar
  const initialQuery = getSearchQuery();

  if (initialQuery) {
    productSearchInput.value = initialQuery;
    const filtered = filterProducts(initialQuery);
    renderProducts(filtered);
  }

  // Live search typing
  productSearchInput.addEventListener("input", () => {
    const query = productSearchInput.value;
    const filtered = filterProducts(query);
    renderProducts(filtered);
  });
}