// ============================================
// Cookie World - Application Logic
// ============================================

// --- Cookie Data ---
const cookies = [
  {
    id: 1,
    name: "Matcha Mochi Cookie",
    origin: "Japan",
    flag: "🇯🇵",
    continent: "asia",
    emoji: "🍵",
    bg: "linear-gradient(135deg, #A8E6A3, #7BC97F)",
    price: 14.99,
    unit: "box of 6",
    description: "Chewy mochi center wrapped in earthy matcha dough, dusted with ceremonial-grade green tea powder.",
    tags: ["Chewy", "Matcha", "Mochi"],
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "Churro Snickerdoodle",
    origin: "Mexico",
    flag: "🇲🇽",
    continent: "americas",
    emoji: "🌮",
    bg: "linear-gradient(135deg, #FFD4A8, #FFB366)",
    price: 12.99,
    unit: "box of 8",
    description: "Cinnamon-sugar coated cookie with a crispy exterior and soft, buttery center. Just like abuela makes.",
    tags: ["Cinnamon", "Buttery", "Crispy"],
    badge: null,
  },
  {
    id: 3,
    name: "Lavender Macaron Cookie",
    origin: "France",
    flag: "🇫🇷",
    continent: "europe",
    emoji: "💜",
    bg: "linear-gradient(135deg, #D8B4FE, #C084FC)",
    price: 16.99,
    unit: "box of 6",
    description: "Delicate almond-flour cookie infused with Provençal lavender, sandwiched with vanilla buttercream.",
    tags: ["Floral", "Delicate", "Almond"],
    badge: "New",
  },
  {
    id: 4,
    name: "Cardamom Chai Cookie",
    origin: "India",
    flag: "🇮🇳",
    continent: "asia",
    emoji: "☕",
    bg: "linear-gradient(135deg, #FED7AA, #FDBA74)",
    price: 13.99,
    unit: "box of 8",
    description: "Warm spiced cookie with cardamom, cinnamon, and ginger, topped with a chai-infused white chocolate drizzle.",
    tags: ["Spiced", "Warm", "Chai"],
    badge: null,
  },
  {
    id: 5,
    name: "Tiramisu Biscotti",
    origin: "Italy",
    flag: "🇮🇹",
    continent: "europe",
    emoji: "☕",
    bg: "linear-gradient(135deg, #D4A574, #B8956A)",
    price: 15.99,
    unit: "box of 6",
    description: "Twice-baked espresso cookie layered with mascarpone cream and dusted with cocoa. Perfect with coffee.",
    tags: ["Coffee", "Crunchy", "Cocoa"],
    badge: null,
  },
  {
    id: 6,
    name: "Brigadeiro Chocolate",
    origin: "Brazil",
    flag: "🇧🇷",
    continent: "americas",
    emoji: "🍫",
    bg: "linear-gradient(135deg, #92400E, #78350F)",
    price: 14.99,
    unit: "box of 6",
    description: "Rich condensed milk chocolate cookie rolled in chocolate sprinkles. Brazil's favorite sweet, reimagined.",
    tags: ["Chocolate", "Rich", "Sweet"],
    badge: "Fan Favorite",
  },
  {
    id: 7,
    name: "Turkish Delight Rose",
    origin: "Turkey",
    flag: "🇹🇷",
    continent: "europe",
    emoji: "🌹",
    bg: "linear-gradient(135deg, #FDA4AF, #FB7185)",
    price: 15.99,
    unit: "box of 6",
    description: "Rose-water scented cookie with chewy Turkish delight pieces and crushed pistachios on top.",
    tags: ["Floral", "Pistachio", "Rose"],
    badge: null,
  },
  {
    id: 8,
    name: "NYC Classic Choc Chip",
    origin: "United States",
    flag: "🇺🇸",
    continent: "americas",
    emoji: "🍪",
    bg: "linear-gradient(135deg, #FDE68A, #FCD34D)",
    price: 11.99,
    unit: "box of 8",
    description: "The classic American cookie perfected: brown butter, sea salt, three types of chocolate. Thick and gooey.",
    tags: ["Classic", "Gooey", "Chocolate"],
    badge: null,
  },
  {
    id: 9,
    name: "Speculoos Spice",
    origin: "Belgium",
    flag: "🇧🇪",
    continent: "europe",
    emoji: "🧇",
    bg: "linear-gradient(135deg, #D97706, #B45309)",
    price: 13.99,
    unit: "box of 8",
    description: "Crunchy caramelized cookie with a blend of cinnamon, nutmeg, clove, and ginger. A Belgian tradition.",
    tags: ["Crunchy", "Spiced", "Caramel"],
    badge: null,
  },
  {
    id: 10,
    name: "Lamington Cookie",
    origin: "Australia",
    flag: "🇦🇺",
    continent: "oceania",
    emoji: "🦘",
    bg: "linear-gradient(135deg, #86EFAC, #4ADE80)",
    price: 14.99,
    unit: "box of 6",
    description: "Sponge-cake inspired cookie coated in chocolate and rolled in desiccated coconut. A true Aussie icon.",
    tags: ["Coconut", "Chocolate", "Cake-like"],
    badge: "New",
  },
  {
    id: 11,
    name: "Baklava Crunch Cookie",
    origin: "Lebanon",
    flag: "🇱🇧",
    continent: "asia",
    emoji: "🥜",
    bg: "linear-gradient(135deg, #FDE68A, #D97706)",
    price: 16.99,
    unit: "box of 6",
    description: "Honey-soaked cookie with layers of crushed phyllo, walnuts, and pistachios. Crispy, nutty, heavenly.",
    tags: ["Honey", "Nutty", "Crunchy"],
    badge: null,
  },
  {
    id: 12,
    name: "Biltong & Dark Choc",
    origin: "South Africa",
    flag: "🇿🇦",
    continent: "africa",
    emoji: "🦁",
    bg: "linear-gradient(135deg, #92400E, #451A03)",
    price: 15.99,
    unit: "box of 6",
    description: "Bold dark chocolate cookie with smoky biltong pieces and a hint of chili. Sweet-savory perfection.",
    tags: ["Bold", "Savory", "Dark Choc"],
    badge: "Adventurous",
  },
];

// --- State ---
let cart = [];
let activeFilter = "all";
let currentReview = 0;

// --- DOM Elements ---
const cookieGrid = document.getElementById("cookieGrid");
const cartBtn = document.getElementById("cartBtn");
const cartSidebar = document.getElementById("cartSidebar");
const cartOverlay = document.getElementById("cartOverlay");
const cartClose = document.getElementById("cartClose");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartFooter = document.getElementById("cartFooter");
const cartTotal = document.getElementById("cartTotal");
const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");
const navbar = document.getElementById("navbar");
const newsletterForm = document.getElementById("newsletterForm");
const reviewsCarousel = document.getElementById("reviewsCarousel");
const carouselDots = document.getElementById("carouselDots");

// --- Initialize ---
document.addEventListener("DOMContentLoaded", () => {
  renderCookies();
  setupFilters();
  setupCart();
  setupScrollEffects();
  setupReviewCarousel();
  setupPassport();
  setupNewsletterForm();
  createCookieCrumbs();
  animateStats();
});

// --- Cookie Crumbs Background ---
function createCookieCrumbs() {
  const container = document.getElementById("cookieCrumbs");
  const crumbEmojis = ["🍪", "🥠", "🥮", "🍩", "🥐"];
  const CRUMB_COUNT = 15; // WHY: Enough for ambiance, not so many it hurts performance

  for (let i = 0; i < CRUMB_COUNT; i++) {
    const crumb = document.createElement("span");
    crumb.className = "crumb";
    crumb.textContent = crumbEmojis[Math.floor(Math.random() * crumbEmojis.length)];
    crumb.style.left = Math.random() * 100 + "%";
    crumb.style.fontSize = (Math.random() * 1.5 + 0.8) + "rem";
    crumb.style.animationDuration = (Math.random() * 20 + 15) + "s";
    crumb.style.animationDelay = (Math.random() * 20) + "s";
    container.appendChild(crumb);
  }
}

// --- Render Cookie Cards ---
function renderCookies(filter = "all") {
  const filtered = filter === "all"
    ? cookies
    : cookies.filter(c => c.continent === filter);

  cookieGrid.innerHTML = filtered.map((cookie, i) => `
    <div class="cookie-card" style="animation-delay: ${i * 0.08}s">
      <div class="cookie-card-image" style="background: ${cookie.bg}">
        <span>${cookie.emoji}</span>
        ${cookie.badge ? `<span class="cookie-card-badge">${cookie.badge}</span>` : ""}
      </div>
      <div class="cookie-card-body">
        <div class="cookie-card-origin">${cookie.flag} ${cookie.origin}</div>
        <h3 class="cookie-card-name">${cookie.name}</h3>
        <div class="cookie-card-tags">
          ${cookie.tags.map(t => `<span class="flavor-tag">${t}</span>`).join("")}
        </div>
        <p class="cookie-card-desc">${cookie.description}</p>
        <div class="cookie-card-footer">
          <span class="cookie-card-price">$${cookie.price.toFixed(2)} <small>/ ${cookie.unit}</small></span>
          <button class="add-to-cart-btn" data-id="${cookie.id}" aria-label="Add ${cookie.name} to cart">+</button>
        </div>
      </div>
    </div>
  `).join("");

  // Attach add-to-cart handlers
  document.querySelectorAll(".add-to-cart-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      addToCart(parseInt(btn.dataset.id));
    });
  });
}

// --- Filters ---
function setupFilters() {
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.filter;
      renderCookies(activeFilter);
    });
  });
}

// --- Cart ---
function setupCart() {
  cartBtn.addEventListener("click", openCart);
  cartOverlay.addEventListener("click", closeCart);
  cartClose.addEventListener("click", closeCart);

  document.getElementById("checkoutBtn").addEventListener("click", () => {
    showToast("Checkout coming soon! Thanks for exploring CookieWorld 🌍");
  });
}

function openCart() {
  cartSidebar.classList.add("open");
  cartOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  cartSidebar.classList.remove("open");
  cartOverlay.classList.remove("open");
  document.body.style.overflow = "";
}

function addToCart(cookieId) {
  const cookie = cookies.find(c => c.id === cookieId);
  if (!cookie) return;

  const existing = cart.find(item => item.id === cookieId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...cookie, qty: 1 });
  }

  updateCartUI();
  showToast(`${cookie.name} added to your bag!`);

  // Fun: animate the cart button
  cartBtn.style.transform = "scale(1.2)";
  setTimeout(() => cartBtn.style.transform = "scale(1)", 300);
}

function removeFromCart(cookieId) {
  cart = cart.filter(item => item.id !== cookieId);
  updateCartUI();
}

function changeQty(cookieId, delta) {
  const item = cart.find(i => i.id === cookieId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(cookieId);
    return;
  }
  updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCount.textContent = totalItems;

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <span class="cart-empty-icon">🍪</span>
        <p>Your bag is empty!</p>
        <p class="cart-empty-sub">Time to explore the world of cookies.</p>
      </div>
    `;
    cartFooter.style.display = "none";
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-emoji" style="background: ${item.bg}">${item.emoji}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.flag} ${item.name}</div>
          <div class="cart-item-origin">${item.unit}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
          </div>
        </div>
        <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
      </div>
    `).join("");
    cartFooter.style.display = "block";
    cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
  }
}

// --- Toast ---
function showToast(message) {
  toastMessage.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}

// --- Scroll Effects ---
function setupScrollEffects() {
  window.addEventListener("scroll", () => {
    // Navbar background on scroll
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Intersection Observer for scroll-triggered animations
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(".step-card, .section-header").forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.6s ease";
    observer.observe(el);
  });
}

// --- Animate Stats ---
function animateStats() {
  const statNumbers = document.querySelectorAll(".stat-number");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.target);
          animateNumber(el, target);
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  statNumbers.forEach(el => observer.observe(el));
}

function animateNumber(el, target) {
  const DURATION_MS = 2000;
  const INCREMENT_INTERVAL_MS = 30; // WHY: ~33fps is smooth enough for number counting
  const steps = DURATION_MS / INCREMENT_INTERVAL_MS;
  const increment = target / steps;
  let current = 0;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }

    if (target >= 1000) {
      el.textContent = Math.floor(current).toLocaleString() + "+";
    } else {
      el.textContent = Math.floor(current);
    }
  }, INCREMENT_INTERVAL_MS);
}

// --- Review Carousel ---
function setupReviewCarousel() {
  const cards = reviewsCarousel.querySelectorAll(".review-card");

  // Create dots
  cards.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.className = `carousel-dot ${i === 0 ? "active" : ""}`;
    dot.setAttribute("aria-label", `Review ${i + 1}`);
    dot.addEventListener("click", () => goToReview(i));
    carouselDots.appendChild(dot);
  });

  // Auto-rotate every 5 seconds
  const CAROUSEL_INTERVAL_MS = 5000; // WHY: 5s gives enough reading time for longer reviews
  setInterval(() => {
    goToReview((currentReview + 1) % cards.length);
  }, CAROUSEL_INTERVAL_MS);
}

function goToReview(index) {
  const cards = reviewsCarousel.querySelectorAll(".review-card");
  const dots = carouselDots.querySelectorAll(".carousel-dot");

  cards[currentReview].classList.remove("active");
  dots[currentReview].classList.remove("active");

  currentReview = index;

  cards[currentReview].classList.add("active");
  dots[currentReview].classList.add("active");
}

// --- Passport ---
function setupPassport() {
  const stamps = document.querySelectorAll(".stamp");
  let collected = 0;

  stamps.forEach(stamp => {
    stamp.addEventListener("click", () => {
      if (stamp.classList.contains("collected")) return;

      stamp.classList.add("collected");
      collected++;

      const progress = document.getElementById("passportProgress");
      const TOTAL_CONTINENTS = 7;
      progress.style.width = `${(collected / TOTAL_CONTINENTS) * 100}%`;

      const label = document.querySelector(".progress-label");
      label.textContent = `${collected} / ${TOTAL_CONTINENTS} continents collected`;

      if (collected === TOTAL_CONTINENTS) {
        showToast("You unlocked the legendary World Cookie Box! 🌍🍪🎉");
      } else {
        showToast(`${stamp.querySelector(".stamp-label").textContent} stamp collected!`);
      }
    });
  });
}

// --- Newsletter Form ---
function setupNewsletterForm() {
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = newsletterForm.querySelector("input[type='email']").value;
    if (email) {
      showToast("Welcome to CookieWorld! Check your email for your passport 🛂");
      newsletterForm.reset();
    }
  });
}
