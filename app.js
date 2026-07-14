/* ==========================================================================
   LARA'S LUXURY CANDLES - DYNAMIC FRONTEND APPLICATION ENGINE
   ========================================================================== */

// 1. MOCK DATABASE & STATE MANAGEMENT
const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: "Sandalwood & Amber Wood",
    price: 65.00,
    originalPrice: 75.00,
    collection: "Signature",
    scentFamily: "Woody",
    description: "A deep, meditative blend of rich Mysore sandalwood and dark amber resin, enriched with notes of smoked vetiver and cedarwood. Crafted to instill tranquility and ground your space.",
    notes: ["Sandalwood", "Amber Wood", "Smoked Vetiver", "Cedarwood"],
    wax: "100% Coconut Soy Wax",
    burnTime: "60 Hours",
    size: "8.5 oz / 240g",
    rating: 4.8,
    reviews: [
      { author: "Evelyn R.", rating: 5, date: "2026-06-12", text: "The scent throw is incredible! It fills my entire living room with a warm, comforting woody note without being overpowering." },
      { author: "Michael T.", rating: 4, date: "2026-07-02", text: "Smells expensive and burns very clean. Packaging is top-tier." }
    ],
    stock: 14,
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=600&q=80",
    badge: "Best Seller"
  },
  {
    id: 2,
    name: "French Lavender & Vanilla Noir",
    price: 58.00,
    originalPrice: 58.00,
    collection: "Wellness",
    scentFamily: "Floral",
    description: "Soothing French lavender flowers paired with dark Madagascar vanilla bean and a touch of sweet chamomile. Designed to promote deep relaxation and restful sleep.",
    notes: ["French Lavender", "Vanilla Bean", "Chamomile", "White Musk"],
    wax: "100% Natural Soy Wax",
    burnTime: "55 Hours",
    size: "8.0 oz / 225g",
    rating: 4.9,
    reviews: [
      { author: "Sophia G.", rating: 5, date: "2026-05-18", text: "My go-to candle for my evening bath. It immediately signals my brain that it's time to wind down. Absolutely divine." }
    ],
    stock: 22,
    image: "https://images.unsplash.com/photo-1508747703725-719ae2c23a50?auto=format&fit=crop&w=600&q=80",
    badge: "Wellness"
  },
  {
    id: 3,
    name: "Emerald Fig & Forest Fern",
    price: 72.00,
    originalPrice: 72.00,
    collection: "Luxury",
    scentFamily: "Fresh",
    description: "Sun-ripened green figs, wild climbing ivy, crushed leaves, and damp forest loam. A crisp, green fragrance that captures the essence of a serene morning woodland stroll.",
    notes: ["Green Fig", "Ivy Leaves", "Moss", "Sandalwood"],
    wax: "Signature Coconut Wax Blend",
    burnTime: "65 Hours",
    size: "9.0 oz / 250g",
    rating: 4.7,
    reviews: [
      { author: "Liam K.", rating: 5, date: "2026-06-25", text: "Incredibly fresh and unique. It actually smells like crushed green leaves. I get compliments from everyone who visits." }
    ],
    stock: 8,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80",
    badge: "Limited Edition"
  },
  {
    id: 4,
    name: "Seville Citrus & Neroli Bloom",
    price: 60.00,
    originalPrice: 68.00,
    collection: "Seasonal",
    scentFamily: "Citrus",
    description: "Bright Seville orange peel, white neroli blossom, Italian bergamot, and a whisper of green rosemary. An uplifting, sparkling citrus candle that brings Mediterranean sunshine indoors.",
    notes: ["Orange Peel", "Neroli Blossom", "Bergamot", "Rosemary"],
    wax: "100% Coconut Soy Wax",
    burnTime: "58 Hours",
    size: "8.5 oz / 240g",
    rating: 4.6,
    reviews: [
      { author: "Claire B.", rating: 4, date: "2026-07-08", text: "Very bright and refreshing. Perfect for summer mornings. Burns very evenly." }
    ],
    stock: 18,
    image: "https://images.unsplash.com/photo-1596435764223-4d5dc583d724?auto=format&fit=crop&w=600&q=80",
    badge: "Sale"
  },
  {
    id: 5,
    name: "Spiced Cinnamon & Winter Clove",
    price: 65.00,
    originalPrice: 65.00,
    collection: "Festive",
    scentFamily: "Spice",
    description: "Cinnamon bark, freshly grated nutmeg, dry clove buds, and warm baked apple. Infused with natural essential oils to fill your home with the cozy aroma of festive celebrations.",
    notes: ["Cinnamon Bark", "Nutmeg", "Clove Bud", "Baked Apple"],
    wax: "100% Natural Soy Wax",
    burnTime: "60 Hours",
    size: "8.5 oz / 240g",
    rating: 4.9,
    reviews: [
      { author: "Jonathan P.", rating: 5, date: "2026-06-01", text: "Reminds me of winter holidays at my grandmother's house. Warm, spicy, and perfectly nostalgic." }
    ],
    stock: 0,
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=600&q=80",
    badge: "Out of Stock"
  },
  {
    id: 6,
    name: "Amber Resin & Smoked Musk",
    price: 85.00,
    originalPrice: 85.00,
    collection: "Limited Edition",
    scentFamily: "Amber",
    description: "Rich amber resin, smoked birchwood, dark musk, and a subtle trace of dry vanilla orchid. A warm, sensuous, high-intensity luxury fragrance for the discerning connoisseur.",
    notes: ["Amber Resin", "Smoked Birch", "Dark Musk", "Vanilla Orchid"],
    wax: "Signature Coconut Wax Blend",
    burnTime: "75 Hours",
    size: "10.0 oz / 280g",
    rating: 5.0,
    reviews: [
      { author: "Diana W.", rating: 5, date: "2026-07-11", text: "Absolutely stunning candle. The matte black glass looks so elegant, and the scent throw is unmatched. Worth every penny." }
    ],
    stock: 6,
    image: "https://images.unsplash.com/photo-1522036062725-419ab05240ab?auto=format&fit=crop&w=600&q=80",
    badge: "Signature Exclusive"
  }
];

const DEFAULT_COUPONS = [
  { code: "LARA10", type: "percent", value: 10, description: "10% Off Entire Selection" },
  { code: "WELCOME20", type: "percent", value: 20, description: "20% Off for New Arrivals" },
  { code: "LUXEGIFT", type: "fixed", value: 25, description: "$25 Off Orders over $100" }
];

const DEFAULT_ORDERS = [
  {
    id: "LARA-10294",
    date: "2026-07-10",
    customer: { name: "Alexandra Thorne", email: "alexandra.t@luxury.com", phone: "+1 555-0192" },
    items: [
      { productId: 1, name: "Sandalwood & Amber Wood", qty: 2, price: 65.00 }
    ],
    shipping: 0.00,
    tax: 6.50,
    discount: 13.00,
    total: 123.50,
    status: "Shipped",
    timeline: [
      { status: "Pending", date: "2026-07-10 09:12" },
      { status: "Confirmed", date: "2026-07-10 11:30" },
      { status: "Packed", date: "2026-07-10 16:45" },
      { status: "Shipped", date: "2026-07-11 10:00" }
    ],
    giftWrap: true,
    giftMessage: "Happy Birthday! Wishing you warmth and luxury."
  }
];

class Database {
  constructor() {
    this.init();
  }

  init() {
    if (!localStorage.getItem("laras_products")) {
      localStorage.setItem("laras_products", JSON.stringify(DEFAULT_PRODUCTS));
    }
    if (!localStorage.getItem("laras_coupons")) {
      localStorage.setItem("laras_coupons", JSON.stringify(DEFAULT_COUPONS));
    }
    if (!localStorage.getItem("laras_orders")) {
      localStorage.setItem("laras_orders", JSON.stringify(DEFAULT_ORDERS));
    }
    if (!localStorage.getItem("laras_user")) {
      localStorage.setItem("laras_user", JSON.stringify({
        name: "Valued Customer",
        email: "guest@laras.com",
        phone: "",
        addresses: {
          shipping: { street: "", city: "", state: "", zip: "", country: "" },
          billing: { street: "", city: "", state: "", zip: "", country: "" }
        },
        wishlist: [],
        cart: [],
        giftWrap: false
      }));
    }
  }

  getProducts() { return JSON.parse(localStorage.getItem("laras_products")); }
  saveProducts(data) { localStorage.setItem("laras_products", JSON.stringify(data)); }

  getCoupons() { return JSON.parse(localStorage.getItem("laras_coupons")); }
  saveCoupons(data) { localStorage.setItem("laras_coupons", JSON.stringify(data)); }

  getOrders() { return JSON.parse(localStorage.getItem("laras_orders")); }
  saveOrders(data) { localStorage.setItem("laras_orders", JSON.stringify(data)); }

  getUser() { return JSON.parse(localStorage.getItem("laras_user")); }
  saveUser(data) {
    localStorage.setItem("laras_user", JSON.stringify(data));
    updateBadges();
  }
}

const db = new Database();

// 2. APP STATE & GLOBAL VARIABLES
let activeCoupon = null;

// Initialize app when DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  initUIEvents();
  routePage();
  window.addEventListener("hashchange", routePage);
  updateBadges();
});

// Update Header Badges (Cart, Wishlist)
function updateBadges() {
  const user = db.getUser();
  
  const cartBadge = document.getElementById("cart-badge");
  const cartCountTitle = document.getElementById("cart-count-title");
  const cartTotalQty = user.cart.reduce((sum, item) => sum + item.qty, 0);
  if (cartBadge) cartBadge.textContent = cartTotalQty;
  if (cartCountTitle) cartCountTitle.textContent = cartTotalQty;

  const wishlistBadge = document.getElementById("wishlist-badge");
  const wishlistCountTitle = document.getElementById("wishlist-count-title");
  const wishlistCount = user.wishlist.length;
  if (wishlistBadge) wishlistBadge.textContent = wishlistCount;
  if (wishlistCountTitle) wishlistCountTitle.textContent = wishlistCount;
}

// Show Premium Toast Notification
function showNotification(message, iconName = "check") {
  const container = document.getElementById("notification-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "notification-toast";
  toast.innerHTML = `
    <i data-lucide="${iconName}"></i>
    <span>${message}</span>
  `;
  container.appendChild(toast);
  lucide.createIcons();

  // Trigger animation
  setTimeout(() => toast.classList.add("show"), 50);

  // Remove toast
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

// 3. UI EVENT LISTENERS (Header drawers, search overlays)
function initUIEvents() {
  // Mobile nav toggles
  const mobileNavToggle = document.getElementById("mobile-nav-toggle");
  const mobileNavClose = document.getElementById("mobile-nav-close");
  const navMenu = document.getElementById("nav-menu");

  if (mobileNavToggle && navMenu) {
    mobileNavToggle.addEventListener("click", () => navMenu.classList.add("active"));
  }
  if (mobileNavClose && navMenu) {
    mobileNavClose.addEventListener("click", () => navMenu.classList.remove("active"));
  }

  // Close mobile nav on link click
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      if (navMenu) navMenu.classList.remove("active");
    });
  });

  // Drawer Cart toggles
  const cartToggleBtn = document.getElementById("cart-toggle-btn");
  const closeCartBtn = document.getElementById("close-cart-btn");
  const cartDrawer = document.getElementById("cart-drawer");
  const cartDrawerOverlay = document.getElementById("cart-drawer-overlay");
  const checkoutBtn = document.getElementById("checkout-btn");

  const toggleCart = () => {
    cartDrawer.classList.toggle("active");
    cartDrawerOverlay.classList.toggle("active");
    if (cartDrawer.classList.contains("active")) {
      renderCartDrawerItems();
    }
  };

  if (cartToggleBtn) cartToggleBtn.addEventListener("click", toggleCart);
  if (closeCartBtn) closeCartBtn.addEventListener("click", toggleCart);
  if (cartDrawerOverlay) cartDrawerOverlay.addEventListener("click", toggleCart);

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      toggleCart();
      window.location.hash = "#/checkout";
    });
  }

  // Drawer Wishlist toggles
  const wishlistToggleBtn = document.getElementById("wishlist-toggle-btn");
  const closeWishlistBtn = document.getElementById("close-wishlist-btn");
  const wishlistDrawer = document.getElementById("wishlist-drawer");
  const wishlistDrawerOverlay = document.getElementById("wishlist-drawer-overlay");

  const toggleWishlist = () => {
    wishlistDrawer.classList.toggle("active");
    wishlistDrawerOverlay.classList.toggle("active");
    if (wishlistDrawer.classList.contains("active")) {
      renderWishlistDrawerItems();
    }
  };

  if (wishlistToggleBtn) wishlistToggleBtn.addEventListener("click", toggleWishlist);
  if (closeWishlistBtn) closeWishlistBtn.addEventListener("click", toggleWishlist);
  if (wishlistDrawerOverlay) wishlistDrawerOverlay.addEventListener("click", toggleWishlist);

  // Search overlay toggle
  const searchToggleBtn = document.getElementById("search-toggle-btn");
  const closeSearchBtn = document.getElementById("close-search-btn");
  const searchOverlay = document.getElementById("search-overlay");
  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("search-input");

  const toggleSearch = () => {
    searchOverlay.classList.toggle("active");
    if (searchOverlay.classList.contains("active") && searchInput) {
      setTimeout(() => searchInput.focus(), 300);
    }
  };

  if (searchToggleBtn) searchToggleBtn.addEventListener("click", toggleSearch);
  if (closeSearchBtn) closeSearchBtn.addEventListener("click", toggleSearch);

  if (searchForm && searchInput) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const query = searchInput.value.trim();
      toggleSearch();
      window.location.hash = `#/shop?search=${encodeURIComponent(query)}`;
    });
  }

  // Newsletter form submission
  const newsletterForm = document.getElementById("footer-newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector("input[type='email']");
      showNotification(`Thank you for subscribing, ${emailInput.value}!`, "mail");
      emailInput.value = "";
    });
  }

  // Scroll Header Effect
  window.addEventListener("scroll", () => {
    const header = document.getElementById("main-header");
    if (header) {
      if (window.scrollY > 50) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    }
  });

  // Gift wrap listener in Cart drawer
  const giftWrapCheckbox = document.getElementById("cart-gift-wrap");
  if (giftWrapCheckbox) {
    giftWrapCheckbox.addEventListener("change", (e) => {
      const user = db.getUser();
      user.giftWrap = e.target.checked;
      db.saveUser(user);
      renderCartDrawerItems();
    });
  }
}

// 4. CLIENT SIDE ROUTER
function routePage() {
  const hash = window.location.hash || "#/";
  const contentDiv = document.getElementById("app-content");
  if (!contentDiv) return;

  // Track page active states in navigation
  document.querySelectorAll(".nav-link").forEach(link => {
    const linkHash = link.getAttribute("href");
    if (linkHash === hash || (hash.startsWith("#/shop") && linkHash === "#/shop")) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  // Route parser
  if (hash === "#/" || hash === "") {
    renderHome(contentDiv);
  } else if (hash.startsWith("#/shop")) {
    renderShop(contentDiv, hash);
  } else if (hash.startsWith("#/detail/")) {
    const id = parseInt(hash.replace("#/detail/", "").split("?")[0]);
    renderProductDetail(contentDiv, id);
  } else if (hash === "#/checkout") {
    renderCheckout(contentDiv);
  } else if (hash.startsWith("#/account")) {
    renderAccount(contentDiv);
  } else if (hash.startsWith("#/admin")) {
    renderAdmin(contentDiv);
  } else if (hash === "#/fragrance") {
    renderFragranceGuide(contentDiv);
  } else if (hash === "#/about") {
    renderAbout(contentDiv);
  } else if (hash === "#/blog") {
    renderBlog(contentDiv);
  } else if (hash === "#/contact") {
    renderContact(contentDiv);
  } else {
    // 404 page
    contentDiv.innerHTML = `
      <div class="section-padding" style="text-align: center;">
        <h2 class="section-title">Page Not Found</h2>
        <p style="margin-bottom: 30px;">The luxury you seek has been moved or does not exist.</p>
        <a href="#/" class="btn btn-primary">Return Home</a>
      </div>
    `;
  }

  // Scroll to top on page navigation
  window.scrollTo(0, 0);
  lucide.createIcons();
}

// 5. RENDER PAGES & LOGIC

// RENDER: HOMEPAGE
function renderHome(container) {
  const products = db.getProducts().slice(0, 3); // Get first 3 featured products
  
  container.innerHTML = `
    <!-- Hero Banner -->
    <section class="hero-section">
      <div class="hero-overlay"></div>
      <img src="https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1600&q=80" alt="LaRa's Premium Luxury Candles" class="hero-bg-media">
      <div class="hero-content">
        <h1 class="hero-title">Illuminate Luxury. Experience LaRa's.</h1>
        <p class="hero-subheading">"Handcrafted premium candles made with the finest waxes, exquisite fragrances, and timeless elegance."</p>
        <div class="hero-buttons">
          <a href="#/shop" class="btn btn-gold">Shop Collection</a>
          <a href="#/about" class="btn btn-secondary" style="color: white; border-color: white;">Explore Luxury</a>
        </div>
      </div>
    </section>

    <!-- Collections Grid -->
    <section class="section-padding">
      <div class="section-header">
        <span class="section-subtitle">Curated Creations</span>
        <h2 class="section-title">The Collections</h2>
        <div class="section-divider"></div>
      </div>
      <div class="collections-grid">
        <div class="collection-card" onclick="window.location.hash='#/shop?collection=Signature'">
          <img src="https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=400&q=80" class="collection-img" alt="Signature Collection">
          <div class="collection-card-overlay">
            <h3 class="collection-title">Signature Collection</h3>
            <p class="collection-desc">Timeless classics, crafted with our hallmark olfactory profiles.</p>
            <span class="collection-link">Explore <i data-lucide="arrow-right"></i></span>
          </div>
        </div>
        <div class="collection-card" onclick="window.location.hash='#/shop?collection=Luxury'">
          <img src="https://images.unsplash.com/photo-1522036062725-419ab05240ab?auto=format&fit=crop&w=400&q=80" class="collection-img" alt="Luxury Collection">
          <div class="collection-card-overlay">
            <h3 class="collection-title">Luxury Collection</h3>
            <p class="collection-desc">Votive masterpieces designed for elevated luxury sensory journeys.</p>
            <span class="collection-link">Explore <i data-lucide="arrow-right"></i></span>
          </div>
        </div>
        <div class="collection-card" onclick="window.location.hash='#/shop?collection=Wellness'">
          <img src="https://images.unsplash.com/photo-1508747703725-719ae2c23a50?auto=format&fit=crop&w=400&q=80" class="collection-img" alt="Wellness Collection">
          <div class="collection-card-overlay">
            <h3 class="collection-title">Wellness Collection</h3>
            <p class="collection-desc">Enriched with natural essential oils to restore emotional equilibrium.</p>
            <span class="collection-link">Explore <i data-lucide="arrow-right"></i></span>
          </div>
        </div>
        <div class="collection-card" onclick="window.location.hash='#/shop?collection=Limited Edition'">
          <img src="https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=400&q=80" class="collection-img" alt="Limited Edition">
          <div class="collection-card-overlay">
            <h3 class="collection-title">Limited Edition</h3>
            <p class="collection-desc">Rare seasonal blends poured in exclusive custom vessels.</p>
            <span class="collection-link">Explore <i data-lucide="arrow-right"></i></span>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Products Section -->
    <section class="section-padding featured-products">
      <div class="product-list-container">
        <div class="section-header">
          <span class="section-subtitle">Exquisite Craftsmanship</span>
          <h2 class="section-title">New Arrivals</h2>
          <div class="section-divider"></div>
        </div>
        <div class="products-grid" id="home-featured-products">
          <!-- Injected via JavaScript -->
        </div>
      </div>
    </section>

    <!-- Brand Story Promo -->
    <section class="story-promo-section">
      <div class="story-promo-text">
        <span class="section-subtitle" style="text-align: left;">Artisanal Heritage</span>
        <h2>The Story of LaRa's</h2>
        <div class="story-quote">
          "LaRa's creates handcrafted luxury candles inspired by timeless elegance, fine fragrances, and artisan craftsmanship. Every candle is thoughtfully designed to transform everyday spaces into extraordinary experiences."
        </div>
        <p class="story-body">
          Our soy and coconut waxes are sourced from sustainable, organic plantations, poured by hand in microscopic batches to secure optimal scent throw. We partner with master French perfumers to blend complex olfactory symphonies that bloom beautifully in your sanctuary.
        </p>
        <div>
          <a href="#/about" class="btn btn-gold">Discover Our Journey</a>
        </div>
      </div>
      <div class="story-promo-img-container">
        <img src="https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80" alt="LaRa's Candles Workshop">
        <div class="story-image-glow"></div>
      </div>
    </section>

    <!-- Testimonials Section -->
    <section class="section-padding">
      <div class="section-header">
        <span class="section-subtitle">Voted Luxury Excellence</span>
        <h2 class="section-title">Sensory Appreciations</h2>
        <div class="section-divider"></div>
      </div>
      <div style="max-width: 800px; margin: 0 auto; text-align: center;" id="testimonials-carousel">
        <p class="story-quote" style="border: none; padding: 0; font-size: 1.5rem;" id="testimonial-text">
          "The scent of the Sandalwood & Amber Wood candle is absolutely intoxicating. It burns beautifully without black soot, and the container is a work of art on my vanity."
        </p>
        <h4 style="margin-top: 20px; font-size: 0.9rem;" id="testimonial-author">&mdash; Charlotte Sterling, Paris</h4>
      </div>
    </section>

    <!-- Instagram Gallery Section -->
    <section class="section-padding" style="background-color: var(--color-cream); border-top: 1px solid var(--color-border-light);">
      <div class="product-list-container">
        <div class="section-header">
          <span class="section-subtitle">Visual Sanctuary</span>
          <h2 class="section-title">LaRa's on Instagram</h2>
          <p style="font-size:0.85rem; color:var(--color-text-muted); margin-top:10px;">Follow our journey of light and shadow &bull; @laras.candles</p>
          <div class="section-divider"></div>
        </div>
        <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap: 15px;">
          <div class="collection-card" style="height:250px;">
            <img src="https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=400&q=80" style="width:100%; height:100%; object-fit:cover;" alt="Instagram 1">
          </div>
          <div class="collection-card" style="height:250px;">
            <img src="https://images.unsplash.com/photo-1522036062725-419ab05240ab?auto=format&fit=crop&w=400&q=80" style="width:100%; height:100%; object-fit:cover;" alt="Instagram 2">
          </div>
          <div class="collection-card" style="height:250px;">
            <img src="https://images.unsplash.com/photo-1508747703725-719ae2c23a50?auto=format&fit=crop&w=400&q=80" style="width:100%; height:100%; object-fit:cover;" alt="Instagram 3">
          </div>
          <div class="collection-card" style="height:250px;">
            <img src="https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=400&q=80" style="width:100%; height:100%; object-fit:cover;" alt="Instagram 4">
          </div>
        </div>
      </div>
    </section>
  `;

  // Render home featured products
  const productContainer = document.getElementById("home-featured-products");
  if (productContainer) {
    products.forEach(prod => {
      productContainer.appendChild(createProductCard(prod));
    });
  }

  // Active rotating testimonials
  const testimonials = [
    { text: `"The scent of the Sandalwood & Amber Wood candle is absolutely intoxicating. It burns beautifully without black soot, and the container is a work of art on my vanity."`, author: "&mdash; Charlotte Sterling, Paris" },
    { text: `"French Lavender & Vanilla is my absolute favorite. It fills my bedroom with a sense of peace that is essential after long business days. Incredible luxury."`, author: "&mdash; Dr. Adrian Mercer, New York" },
    { text: `"LaRa's captures true scent fidelity. The Seville Neroli smells exactly like fresh citrus groves in spring. An absolute masterpiece of craftsmanship."`, author: "&mdash; Isabella Rossi, Milan" }
  ];
  let currentTestimonialIndex = 0;
  const tText = document.getElementById("testimonial-text");
  const tAuthor = document.getElementById("testimonial-author");

  const intervalId = setInterval(() => {
    if (!document.getElementById("testimonials-carousel")) {
      clearInterval(intervalId);
      return;
    }
    currentTestimonialIndex = (currentTestimonialIndex + 1) % testimonials.length;
    if (tText && tAuthor) {
      tText.style.opacity = 0;
      tAuthor.style.opacity = 0;
      setTimeout(() => {
        tText.innerHTML = testimonials[currentTestimonialIndex].text;
        tAuthor.innerHTML = testimonials[currentTestimonialIndex].author;
        tText.style.opacity = 1;
        tAuthor.style.opacity = 1;
      }, 400);
    }
  }, 6000);
}

// RENDER: SHOP PAGE
function renderShop(container, hash) {
  // Parse query parameters
  const params = {};
  if (hash.includes("?")) {
    const queryStr = hash.split("?")[1];
    queryStr.split("&").forEach(param => {
      const parts = param.split("=");
      params[parts[0]] = decodeURIComponent(parts[1] || "");
    });
  }

  let products = db.getProducts();

  // Render layout structure
  container.innerHTML = `
    <div class="section-padding" style="padding-top: 50px; padding-bottom: 20px; text-align: center;">
      <span class="section-subtitle">Exquisite Selection</span>
      <h1 class="section-title">The Catalog</h1>
      <div class="section-divider" style="margin-bottom: 30px;"></div>
    </div>

    <div class="shop-container">
      <!-- Filter Sidebar -->
      <aside class="filters-sidebar">
        <div class="filter-widget">
          <h3 class="filter-title">Collections</h3>
          <ul class="filter-list">
            <li><label class="custom-checkbox"><input type="checkbox" class="collection-filter" value="Signature" ${params.collection === 'Signature' ? 'checked' : ''}><span class="checkmark"></span> Signature</label></li>
            <li><label class="custom-checkbox"><input type="checkbox" class="collection-filter" value="Luxury" ${params.collection === 'Luxury' ? 'checked' : ''}><span class="checkmark"></span> Luxury</label></li>
            <li><label class="custom-checkbox"><input type="checkbox" class="collection-filter" value="Wellness" ${params.collection === 'Wellness' ? 'checked' : ''}><span class="checkmark"></span> Wellness</label></li>
            <li><label class="custom-checkbox"><input type="checkbox" class="collection-filter" value="Seasonal" ${params.collection === 'Seasonal' ? 'checked' : ''}><span class="checkmark"></span> Seasonal</label></li>
            <li><label class="custom-checkbox"><input type="checkbox" class="collection-filter" value="Festive" ${params.collection === 'Festive' ? 'checked' : ''}><span class="checkmark"></span> Festive</label></li>
            <li><label class="custom-checkbox"><input type="checkbox" class="collection-filter" value="Limited Edition" ${params.collection === 'Limited Edition' ? 'checked' : ''}><span class="checkmark"></span> Limited Edition</label></li>
          </ul>
        </div>

        <div class="filter-widget">
          <h3 class="filter-title">Fragrance Families</h3>
          <ul class="filter-list">
            <li><label class="custom-checkbox"><input type="checkbox" class="scent-filter" value="Woody" ${params.scent === 'Woody' ? 'checked' : ''}><span class="checkmark"></span> Woody</label></li>
            <li><label class="custom-checkbox"><input type="checkbox" class="scent-filter" value="Floral" ${params.scent === 'Floral' ? 'checked' : ''}><span class="checkmark"></span> Floral</label></li>
            <li><label class="custom-checkbox"><input type="checkbox" class="scent-filter" value="Fresh" ${params.scent === 'Fresh' ? 'checked' : ''}><span class="checkmark"></span> Fresh</label></li>
            <li><label class="custom-checkbox"><input type="checkbox" class="scent-filter" value="Citrus" ${params.scent === 'Citrus' ? 'checked' : ''}><span class="checkmark"></span> Citrus</label></li>
            <li><label class="custom-checkbox"><input type="checkbox" class="scent-filter" value="Spice" ${params.scent === 'Spice' ? 'checked' : ''}><span class="checkmark"></span> Spice/Oriental</label></li>
          </ul>
        </div>

        <div class="filter-widget">
          <h3 class="filter-title">Price Range</h3>
          <div class="price-range-slider">
            <input type="range" class="price-slider-input" id="price-slider" min="30" max="150" value="150">
            <div class="price-range-label">
              <span>Min: $30</span>
              <span id="price-slider-value">Max: $150</span>
            </div>
          </div>
        </div>

        <button class="btn btn-secondary btn-block" id="clear-filters-btn" style="padding: 10px 0;">Clear Filters</button>
      </aside>

      <!-- Products Grid -->
      <div class="shop-main-panel">
        <div class="shop-utility-bar">
          <span class="results-count" id="results-count">Showing all products</span>
          <select class="sort-select" id="sort-select">
            <option value="featured">Featured Selection</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>

        <!-- Active tags list -->
        <div class="active-filter-tags" id="active-tags-list"></div>

        <div class="products-grid" id="shop-products-grid">
          <!-- Injected dynamically -->
        </div>
      </div>
    </div>
  `;

  // Attach search query if present
  if (params.search) {
    const searchInput = document.getElementById("search-input");
    if (searchInput) searchInput.value = params.search;
  }

  // Filter application function
  const applyFilters = () => {
    let filtered = db.getProducts();

    // 1. Filter by Search Query
    const searchVal = params.search || "";
    if (searchVal) {
      const q = searchVal.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) || 
        p.scentFamily.toLowerCase().includes(q) ||
        p.notes.some(n => n.toLowerCase().includes(q))
      );
    }

    // 2. Filter by Checked Collections
    const checkedCollections = Array.from(document.querySelectorAll(".collection-filter:checked")).map(cb => cb.value);
    if (checkedCollections.length > 0) {
      filtered = filtered.filter(p => checkedCollections.includes(p.collection));
    }

    // 3. Filter by Checked Scents
    const checkedScents = Array.from(document.querySelectorAll(".scent-filter:checked")).map(cb => cb.value);
    if (checkedScents.length > 0) {
      filtered = filtered.filter(p => checkedScents.includes(p.scentFamily));
    }

    // 4. Filter by Price
    const maxPrice = parseFloat(document.getElementById("price-slider").value);
    filtered = filtered.filter(p => p.price <= maxPrice);

    // 5. Sorting
    const sortVal = document.getElementById("sort-select").value;
    if (sortVal === "price-low") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortVal === "price-high") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortVal === "rating") {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    // Render results
    const grid = document.getElementById("shop-products-grid");
    const countLabel = document.getElementById("results-count");
    if (grid) {
      grid.innerHTML = "";
      if (filtered.length === 0) {
        grid.innerHTML = `
          <div style="grid-column: span 3; text-align: center; padding: 60px 0;">
            <p>No luxury candles match your active filter selections.</p>
          </div>
        `;
      } else {
        filtered.forEach(p => grid.appendChild(createProductCard(p)));
      }
    }
    if (countLabel) {
      countLabel.textContent = `Showing ${filtered.length} of ${db.getProducts().length} creations`;
    }
    lucide.createIcons();
  };

  // Add event listeners to filters
  document.querySelectorAll(".collection-filter, .scent-filter").forEach(cb => {
    cb.addEventListener("change", applyFilters);
  });

  const slider = document.getElementById("price-slider");
  const sliderVal = document.getElementById("price-slider-value");
  if (slider && sliderVal) {
    slider.addEventListener("input", (e) => {
      sliderVal.textContent = `Max: $${e.target.value}`;
      applyFilters();
    });
  }

  const sortSelect = document.getElementById("sort-select");
  if (sortSelect) sortSelect.addEventListener("change", applyFilters);

  const clearBtn = document.getElementById("clear-filters-btn");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      document.querySelectorAll(".collection-filter, .scent-filter").forEach(cb => cb.checked = false);
      if (slider) {
        slider.value = 150;
        sliderVal.textContent = "Max: $150";
      }
      params.search = "";
      applyFilters();
    });
  }

  // Initial filter run
  applyFilters();
}

// helper to create a dynamic product card node
function createProductCard(product) {
  const card = document.createElement("div");
  card.className = "product-card";
  card.setAttribute("data-id", product.id);

  const user = db.getUser();
  const isWishlisted = user.wishlist.includes(product.id);

  const originalPriceHtml = product.originalPrice > product.price 
    ? `<span class="product-card-original-price">$${product.originalPrice.toFixed(2)}</span>` 
    : "";

  const discountClass = product.originalPrice > product.price ? "discounted" : "";
  const statusBadge = product.stock === 0 ? "Out of Stock" : product.badge;
  const badgeHtml = statusBadge ? `<span class="product-badge">${statusBadge}</span>` : "";

  card.innerHTML = `
    <div class="product-media-wrapper">
      ${badgeHtml}
      <button class="product-wishlist-btn ${isWishlisted ? 'active' : ''}" aria-label="Add to Wishlist" onclick="toggleProductWishlist(event, ${product.id})">
        <i data-lucide="heart"></i>
      </button>
      <img src="${product.image}" class="product-card-img" alt="${product.name}">
      <button class="product-quick-view" onclick="window.location.hash='#/detail/${product.id}'">Quick View</button>
    </div>
    <div class="product-card-details">
      <div class="product-card-meta">
        <span>${product.collection}</span>
        <span>${product.scentFamily}</span>
      </div>
      <h3 class="product-card-title"><a href="#/detail/${product.id}">${product.name}</a></h3>
      <p class="product-card-notes">${product.notes.join(" &bull; ")}</p>
      <div class="product-card-specs">
        <span><i data-lucide="hourglass" style="width:12px; height:12px; vertical-align:middle; margin-right:3px;"></i> ${product.burnTime}</span>
        <span><i data-lucide="package" style="width:12px; height:12px; vertical-align:middle; margin-right:3px;"></i> ${product.size}</span>
      </div>
      <div class="product-card-rating">
        <i data-lucide="star" style="fill:#ffb400; width:12px; height:12px;"></i>
        <span>${product.rating.toFixed(1)}</span>
        <span class="rating-count">(${product.reviews.length} reviews)</span>
      </div>
      <div class="product-card-bottom">
        <span class="product-card-price ${discountClass}">$${product.price.toFixed(2)}${originalPriceHtml}</span>
        <div class="card-action-btns">
          <button class="card-add-btn" aria-label="Add to Cart" onclick="addProductToCart(event, ${product.id})">
            <i data-lucide="shopping-bag"></i>
          </button>
        </div>
      </div>
    </div>
  `;
  return card;
}

// RENDER: PRODUCT DETAIL PAGE
function renderProductDetail(container, productId) {
  const product = db.getProducts().find(p => p.id === productId);
  if (!product) {
    container.innerHTML = `
      <div class="section-padding" style="text-align: center;">
        <h2>Product Not Found</h2>
        <p>The exquisite creation you seek has vanished.</p>
        <a href="#/shop" class="btn btn-primary" style="margin-top: 20px;">Explore Collection</a>
      </div>
    `;
    return;
  }

  const originalPriceHtml = product.originalPrice > product.price 
    ? `<span class="product-card-original-price" style="font-size: 1.2rem; margin-left: 10px;">$${product.originalPrice.toFixed(2)}</span>` 
    : "";
  
  const discountClass = product.originalPrice > product.price ? "discounted" : "";

  container.innerHTML = `
    <div class="detail-container">
      <div class="detail-grid">
        <!-- Gallery -->
        <div class="detail-gallery">
          <div class="detail-main-img-wrapper" id="detail-zoom-wrapper">
            <img src="${product.image}" id="detail-main-image" class="detail-main-img" alt="${product.name}">
          </div>
          <div class="detail-thumbnails">
            <button class="thumbnail-btn active"><img src="${product.image}" alt="View 1"></button>
            <button class="thumbnail-btn"><img src="https://images.unsplash.com/photo-1572726710708-2189400d336e?auto=format&fit=crop&w=400&q=80" alt="View 2"></button>
            <button class="thumbnail-btn"><img src="https://images.unsplash.com/photo-1522036062725-419ab05240ab?auto=format&fit=crop&w=400&q=80" alt="View 3"></button>
          </div>
        </div>

        <!-- Product Info -->
        <div class="detail-info-panel">
          <div class="detail-breadcrumb">
            <a href="#/">Home</a> / <a href="#/shop">Shop</a> / <span>${product.name}</span>
          </div>

          <h1 class="detail-title">${product.name}</h1>
          
          <div class="detail-meta-row">
            <div class="product-card-rating" style="margin-bottom: 0;">
              <i data-lucide="star" style="fill:#ffb400; width:14px; height:14px;"></i>
              <span style="font-weight:600; font-size:0.9rem;">${product.rating.toFixed(1)}</span>
              <span class="rating-count">(${product.reviews.length} reviews) &bull; ${product.collection} Collection</span>
            </div>
          </div>

          <div class="detail-price-wrapper">
            <span class="detail-price ${discountClass}">$${product.price.toFixed(2)}</span>
            ${originalPriceHtml}
          </div>

          <p class="detail-desc">${product.description}</p>

          <div class="candle-specs-box">
            <div class="spec-item">
              <span class="spec-label">Scent Family</span>
              <span class="spec-value">${product.scentFamily}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Burn Time</span>
              <span class="spec-value">${product.burnTime}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Wax Composition</span>
              <span class="spec-value">${product.wax}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Net Weight</span>
              <span class="spec-value">${product.size}</span>
            </div>
          </div>

          <!-- Quantity Selector & Action Button -->
          <div class="detail-actions-box">
            <div>
              <span class="qty-label">Quantity Selection</span>
              <div class="qty-selectors">
                <button class="qty-btn" id="qty-minus-btn"><i data-lucide="minus" style="width:16px;"></i></button>
                <input type="text" class="qty-input" id="detail-qty-input" value="1" readonly>
                <button class="qty-btn" id="qty-plus-btn"><i data-lucide="plus" style="width:16px;"></i></button>
              </div>
            </div>

            <div class="action-row">
              <button class="btn btn-primary" id="detail-add-cart-btn" ${product.stock === 0 ? 'disabled' : ''}>
                ${product.stock === 0 ? 'Out of Stock' : 'Add to Selection'}
              </button>
              <button class="btn btn-gold" id="detail-buy-now-btn" ${product.stock === 0 ? 'disabled' : ''}>Buy Now</button>
            </div>

            <div class="wishlist-share-row">
              <button class="wishlist-share-btn" onclick="toggleProductWishlist(event, ${product.id})">
                <i data-lucide="heart" style="width: 16px;"></i> Wishlist
              </button>
              <button class="wishlist-share-btn" onclick="navigator.clipboard.writeText(window.location.href); showNotification('Product link copied!', 'copy')">
                <i data-lucide="share" style="width: 16px;"></i> Share Product
              </button>
            </div>
          </div>

          <!-- Tabs Information -->
          <div class="detail-tabs">
            <ul class="tab-nav">
              <li class="tab-link active" data-tab="tab-fragrance">Fragrance Profile</li>
              <li class="tab-link" data-tab="tab-care">Care Guide</li>
              <li class="tab-line" data-tab="tab-safety">Safety Warnings</li>
            </ul>

            <div class="tab-content">
              <div class="tab-pane active" id="tab-fragrance">
                <p><strong>Primary Scent Notes:</strong> ${product.notes.join(", ")}</p>
                <p style="margin-top: 10px;">Formulated with natural botanical essential oils and synthetic olfactory accords, free of parabens, phthalates, and formaldehyde. Creates a rich scent profile that blossoms fully as the wax pool reaches the container edge.</p>
              </div>
              <div class="tab-pane" id="tab-care">
                <p>Follow these care principles to maximize the life of your luxury candle:</p>
                <ul>
                  <li>Trim the wick to 1/4 inch before every single burn.</li>
                  <li>Ensure the first burn lasts 2-3 hours until the top layer is completely liquefied, avoiding tunneling.</li>
                  <li>Do not burn your candle for more than 4 consecutive hours.</li>
                  <li>Keep the wax pool free of wick trimmings and match debris.</li>
                </ul>
              </div>
              <div class="tab-pane" id="tab-safety">
                <p>Please handle with caution to prevent fires and physical injuries:</p>
                <ul>
                  <li>Never leave a burning candle unattended.</li>
                  <li>Burn only on a level, heat-resistant surface.</li>
                  <li>Keep out of reach of children, pets, and flammable substances.</li>
                  <li>Extinguish the candle when only 1/2 inch of wax remains.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Customer Reviews -->
      <div class="reviews-section">
        <div class="reviews-header">
          <h2>Sensory Reviews</h2>
          <div class="reviews-summary">
            <span class="average-rating">${product.rating.toFixed(1)}</span>
            <div class="reviews-summary-right">
              <div class="product-card-rating" style="margin-bottom:0; color:#ffb400;">
                <i data-lucide="star" style="fill:#ffb400; width:16px;"></i>
                <i data-lucide="star" style="fill:#ffb400; width:16px;"></i>
                <i data-lucide="star" style="fill:#ffb400; width:16px;"></i>
                <i data-lucide="star" style="fill:#ffb400; width:16px;"></i>
                <i data-lucide="star" style="fill:#ffb400; width:16px;"></i>
              </div>
              <span class="rating-count" style="margin-left:0;">Based on ${product.reviews.length} reviews</span>
            </div>
          </div>
        </div>

        <!-- Add Review Form -->
        <div class="review-form-box">
          <h3 style="margin-bottom: 20px; font-size: 1.1rem;">Leave your Appreciation</h3>
          <form id="add-review-form">
            <div class="form-row">
              <div class="form-group">
                <label>Your Name</label>
                <input type="text" class="form-control" id="review-author" required>
              </div>
              <div class="form-group">
                <label>Scent Rating</label>
                <div class="stars-selector" id="review-stars">
                  <i data-lucide="star" class="active" data-val="1"></i>
                  <i data-lucide="star" class="active" data-val="2"></i>
                  <i data-lucide="star" class="active" data-val="3"></i>
                  <i data-lucide="star" class="active" data-val="4"></i>
                  <i data-lucide="star" class="active" data-val="5"></i>
                </div>
              </div>
            </div>
            <div class="form-group">
              <label>Review details</label>
              <textarea class="form-control" rows="4" id="review-text" required placeholder="Describe your sensory experience with this candle..."></textarea>
            </div>
            <button type="submit" class="btn btn-primary">Submit Review</button>
          </form>
        </div>

        <!-- Review list -->
        <div class="review-list" id="detail-reviews-list">
          <!-- Injected dynamically -->
        </div>
      </div>

      <!-- Related Products -->
      <div class="section-padding" style="padding-bottom: 0;">
        <div class="section-header">
          <span class="section-subtitle">Odoriferous Harmony</span>
          <h2 class="section-title">Related Creations</h2>
          <div class="section-divider"></div>
        </div>
        <div class="products-grid" id="detail-related-products">
          <!-- Injected dynamically -->
        </div>
      </div>
    </div>
  `;

  // Image Zoom Script
  const zoomWrapper = document.getElementById("detail-zoom-wrapper");
  const mainImage = document.getElementById("detail-main-image");
  if (zoomWrapper && mainImage) {
    zoomWrapper.addEventListener("mousemove", (e) => {
      const { left, top, width, height } = zoomWrapper.getBoundingClientRect();
      const x = ((e.clientX - left) / width) * 100;
      const y = ((e.clientY - top) / height) * 100;
      mainImage.style.transformOrigin = `${x}% ${y}%`;
      mainImage.style.transform = "scale(1.8)";
    });

    zoomWrapper.addEventListener("mouseleave", () => {
      mainImage.style.transform = "scale(1)";
    });
  }

  // Thumbnails toggling
  document.querySelectorAll(".thumbnail-btn").forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".thumbnail-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const clickedImgSrc = btn.querySelector("img").src;
      if (mainImage) mainImage.src = clickedImgSrc;
    });
  });

  // Quantity controllers
  const qtyInput = document.getElementById("detail-qty-input");
  const plusBtn = document.getElementById("qty-plus-btn");
  const minusBtn = document.getElementById("qty-minus-btn");
  
  if (qtyInput && plusBtn && minusBtn) {
    plusBtn.addEventListener("click", () => {
      let qty = parseInt(qtyInput.value) || 1;
      qtyInput.value = qty + 1;
    });
    
    minusBtn.addEventListener("click", () => {
      let qty = parseInt(qtyInput.value) || 1;
      if (qty > 1) qtyInput.value = qty - 1;
    });
  }

  // Add to cart buttons
  const addCartBtn = document.getElementById("detail-add-cart-btn");
  if (addCartBtn) {
    addCartBtn.addEventListener("click", () => {
      const user = db.getUser();
      const qty = parseInt(qtyInput.value) || 1;
      
      const itemIdx = user.cart.findIndex(i => i.productId === productId);
      if (itemIdx >= 0) {
        user.cart[itemIdx].qty += qty;
      } else {
        user.cart.push({ productId, name: product.name, qty, price: product.price });
      }
      db.saveUser(user);
      showNotification(`Added ${qty} &times; ${product.name} to selection.`, "shopping-bag");
    });
  }

  const buyNowBtn = document.getElementById("detail-buy-now-btn");
  if (buyNowBtn) {
    buyNowBtn.addEventListener("click", () => {
      const user = db.getUser();
      const qty = parseInt(qtyInput.value) || 1;
      
      const itemIdx = user.cart.findIndex(i => i.productId === productId);
      if (itemIdx >= 0) {
        user.cart[itemIdx].qty = qty;
      } else {
        user.cart.push({ productId, name: product.name, qty, price: product.price });
      }
      db.saveUser(user);
      window.location.hash = "#/checkout";
    });
  }

  // Tabs toggling
  document.querySelectorAll(".tab-link").forEach(link => {
    link.addEventListener("click", () => {
      document.querySelectorAll(".tab-link").forEach(l => l.classList.remove("active"));
      document.querySelectorAll(".tab-pane").forEach(p => p.classList.remove("active"));
      
      link.classList.add("active");
      const targetId = link.getAttribute("data-tab");
      const targetPane = document.getElementById(targetId);
      if (targetPane) targetPane.classList.add("active");
    });
  });

  // Review Form Star Selector
  let selectedStars = 5;
  const starIcons = document.querySelectorAll("#review-stars i");
  starIcons.forEach(star => {
    star.addEventListener("click", () => {
      selectedStars = parseInt(star.getAttribute("data-val"));
      starIcons.forEach((s, idx) => {
        if (idx < selectedStars) {
          s.classList.add("active");
          s.style.fill = "#ffb400";
        } else {
          s.classList.remove("active");
          s.style.fill = "none";
        }
      });
    });
  });

  // Review Form Submission
  const reviewForm = document.getElementById("add-review-form");
  if (reviewForm) {
    reviewForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const author = document.getElementById("review-author").value;
      const text = document.getElementById("review-text").value;
      const date = new Date().toISOString().split("T")[0];

      // Add to reviews database
      const products = db.getProducts();
      const pIdx = products.findIndex(p => p.id === productId);
      if (pIdx >= 0) {
        products[pIdx].reviews.push({ author, rating: selectedStars, date, text });
        
        // Recalculate average rating
        const totalRating = products[pIdx].reviews.reduce((sum, r) => sum + r.rating, 0);
        products[pIdx].rating = totalRating / products[pIdx].reviews.length;
        
        db.saveProducts(products);
        showNotification("Thank you for your appreciation!", "check-circle");
        
        // Reload detail page content to show review
        renderProductDetail(container, productId);
      }
    });
  }

  // Load reviews list
  const reviewsList = document.getElementById("detail-reviews-list");
  if (reviewsList) {
    if (product.reviews.length === 0) {
      reviewsList.innerHTML = `<p style="text-align: center; color: #888;">No reviews yet. Be the first to appreciate this fragrance.</p>`;
    } else {
      product.reviews.forEach(rev => {
        let starsHtml = "";
        for (let i = 1; i <= 5; i++) {
          starsHtml += `<i data-lucide="star" style="width:12px; height:12px; fill: ${i <= rev.rating ? '#ffb400' : 'none'}; color: ${i <= rev.rating ? '#ffb400' : '#ccc'}"></i>`;
        }
        reviewsList.innerHTML += `
          <div class="review-item">
            <div class="review-item-header">
              <div>
                <span class="reviewer-name">${rev.author}</span>
                <div style="display:flex; gap:2px; margin-top:2px;">${starsHtml}</div>
              </div>
              <span class="review-date">${rev.date}</span>
            </div>
            <p class="review-text">${rev.text}</p>
          </div>
        `;
      });
    }
  }

  // Load Related Products (same collection or scent family, excluding self)
  const relatedGrid = document.getElementById("detail-related-products");
  if (relatedGrid) {
    const related = db.getProducts()
      .filter(p => p.id !== productId && (p.collection === product.collection || p.scentFamily === product.scentFamily))
      .slice(0, 3);
    related.forEach(p => relatedGrid.appendChild(createProductCard(p)));
  }

  lucide.createIcons();
}

// RENDER: SHOPPING CART SIDE DRAWER CONTROLLER
function renderCartDrawerItems() {
  const user = db.getUser();
  const itemsContainer = document.getElementById("cart-drawer-items");
  const subtotalLabel = document.getElementById("cart-subtotal");
  const giftWrapCheckbox = document.getElementById("cart-gift-wrap");

  if (!itemsContainer) return;

  if (giftWrapCheckbox) {
    giftWrapCheckbox.checked = user.giftWrap;
  }

  if (user.cart.length === 0) {
    itemsContainer.innerHTML = `
      <div class="empty-cart-message">
        <i data-lucide="shopping-bag" class="empty-cart-icon"></i>
        <p>Your selection is currently empty.</p>
        <a href="#/shop" class="btn btn-primary" id="start-shopping-btn" onclick="document.getElementById('cart-drawer').classList.remove('active'); document.getElementById('cart-drawer-overlay').classList.remove('active');">Explore Collection</a>
      </div>
    `;
    if (subtotalLabel) subtotalLabel.textContent = "$0.00";
    lucide.createIcons();
    return;
  }

  itemsContainer.innerHTML = "";
  let subtotal = 0;

  user.cart.forEach(item => {
    const prod = db.getProducts().find(p => p.id === item.productId);
    if (!prod) return;

    const price = prod.price;
    const itemTotal = price * item.qty;
    subtotal += itemTotal;

    itemsContainer.innerHTML += `
      <div class="cart-item">
        <img src="${prod.image}" class="cart-item-img" alt="${prod.name}">
        <div class="cart-item-info">
          <h4 class="cart-item-title">${prod.name}</h4>
          <span class="cart-item-meta">${prod.size} &bull; ${prod.wax}</span>
          <div class="cart-item-price-qty">
            <span class="cart-item-price">$${price.toFixed(2)}</span>
            <div class="qty-selectors" style="height:28px;">
              <button class="qty-btn" style="width:25px; height:25px;" onclick="adjustCartQty(${item.productId}, -1)"><i data-lucide="minus" style="width:12px;"></i></button>
              <input type="text" class="qty-input" style="width:28px; border:none; font-size:0.75rem;" value="${item.qty}" readonly>
              <button class="qty-btn" style="width:25px; height:25px;" onclick="adjustCartQty(${item.productId}, 1)"><i data-lucide="plus" style="width:12px;"></i></button>
            </div>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeCartItem(${item.productId})" aria-label="Remove item"><i data-lucide="trash-2" style="width:16px;"></i></button>
      </div>
    `;
  });

  if (user.giftWrap) {
    subtotal += 5.00;
  }

  if (subtotalLabel) {
    subtotalLabel.textContent = `$${subtotal.toFixed(2)}`;
  }

  lucide.createIcons();
}

// Adjust Cart Quantity from UI
window.adjustCartQty = function(productId, direction) {
  const user = db.getUser();
  const idx = user.cart.findIndex(i => i.productId === productId);
  if (idx >= 0) {
    user.cart[idx].qty += direction;
    if (user.cart[idx].qty <= 0) {
      user.cart.splice(idx, 1);
    }
    db.saveUser(user);
    renderCartDrawerItems();
  }
};

// Remove item from Cart
window.removeCartItem = function(productId) {
  const user = db.getUser();
  const idx = user.cart.findIndex(i => i.productId === productId);
  if (idx >= 0) {
    user.cart.splice(idx, 1);
    db.saveUser(user);
    renderCartDrawerItems();
    showNotification("Item removed from selection.", "trash");
  }
};

// RENDER: WISHLIST SIDE DRAWER
function renderWishlistDrawerItems() {
  const user = db.getUser();
  const itemsContainer = document.getElementById("wishlist-drawer-items");
  if (!itemsContainer) return;

  if (user.wishlist.length === 0) {
    itemsContainer.innerHTML = `
      <div class="empty-cart-message">
        <i data-lucide="heart" class="empty-cart-icon" style="color:var(--color-border-light)"></i>
        <p>Your wishlist is empty.</p>
        <a href="#/shop" class="btn btn-primary" onclick="document.getElementById('wishlist-drawer').classList.remove('active'); document.getElementById('wishlist-drawer-overlay').classList.remove('active');">Explore Products</a>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  itemsContainer.innerHTML = "";
  user.wishlist.forEach(productId => {
    const prod = db.getProducts().find(p => p.id === productId);
    if (!prod) return;

    itemsContainer.innerHTML += `
      <div class="cart-item" style="grid-template-columns: 80px 1fr 30px;">
        <img src="${prod.image}" class="cart-item-img" alt="${prod.name}">
        <div class="cart-item-info">
          <h4 class="cart-item-title">${prod.name}</h4>
          <span class="cart-item-meta">$${prod.price.toFixed(2)}</span>
          <button class="btn btn-gold" style="padding:6px 12px; font-size:0.65rem; width:fit-content; margin-top:8px;" onclick="moveWishlistToCart(${prod.id})">Add to Cart</button>
        </div>
        <button class="cart-item-remove" onclick="removeWishlistItem(${prod.id})" aria-label="Remove wishlist item"><i data-lucide="trash-2" style="width:16px;"></i></button>
      </div>
    `;
  });
  lucide.createIcons();
}

window.moveWishlistToCart = function(productId) {
  const user = db.getUser();
  // Add to cart
  const itemIdx = user.cart.findIndex(i => i.productId === productId);
  if (itemIdx >= 0) {
    user.cart[itemIdx].qty += 1;
  } else {
    const prod = db.getProducts().find(p => p.id === productId);
    user.cart.push({ productId, name: prod.name, qty: 1, price: prod.price });
  }
  // Remove from wishlist
  const wIdx = user.wishlist.indexOf(productId);
  if (wIdx >= 0) user.wishlist.splice(wIdx, 1);

  db.saveUser(user);
  renderWishlistDrawerItems();
  showNotification("Moved item to shopping bag.", "shopping-bag");
};

window.removeWishlistItem = function(productId) {
  const user = db.getUser();
  const wIdx = user.wishlist.indexOf(productId);
  if (wIdx >= 0) user.wishlist.splice(wIdx, 1);
  db.saveUser(user);
  renderWishlistDrawerItems();
  showNotification("Removed item from wishlist.", "trash");
};

// Global function to toggle wishlist on cards/detail
window.toggleProductWishlist = function(event, productId) {
  event.stopPropagation();
  event.preventDefault();
  const user = db.getUser();
  const idx = user.wishlist.indexOf(productId);
  
  if (idx >= 0) {
    user.wishlist.splice(idx, 1);
    showNotification("Removed from wishlist.", "heart-off");
  } else {
    user.wishlist.push(productId);
    showNotification("Added to your wishlist.", "heart");
  }
  db.saveUser(user);
  
  // Toggle UI class if button in viewport
  const btn = event.currentTarget;
  if (btn) btn.classList.toggle("active");
};

// Global function to add product to cart from catalog card
window.addProductToCart = function(event, productId) {
  event.stopPropagation();
  event.preventDefault();
  const user = db.getUser();
  const prod = db.getProducts().find(p => p.id === productId);
  if (!prod) return;

  if (prod.stock <= 0) {
    showNotification("We are sorry, this product is currently out of stock.", "info");
    return;
  }

  const idx = user.cart.findIndex(item => item.productId === productId);
  if (idx >= 0) {
    user.cart[idx].qty += 1;
  } else {
    user.cart.push({ productId, name: prod.name, qty: 1, price: prod.price });
  }
  db.saveUser(user);
  showNotification(`Added ${prod.name} to selection.`, "shopping-bag");
};

// RENDER: CHECKOUT VIEW
function renderCheckout(container) {
  const user = db.getUser();
  if (user.cart.length === 0) {
    container.innerHTML = `
      <div class="section-padding" style="text-align: center; grid-column: span 2;">
        <h2 class="section-title">Your Selection is Empty</h2>
        <p>Please select luxury candles from the shop first.</p>
        <a href="#/shop" class="btn btn-primary" style="margin-top: 20px;">Explore Products</a>
      </div>
    `;
    return;
  }

  let subtotal = 0;
  user.cart.forEach(item => {
    const prod = db.getProducts().find(p => p.id === item.productId);
    if (prod) subtotal += prod.price * item.qty;
  });

  const giftWrapCost = user.giftWrap ? 5.00 : 0.00;
  const shippingCost = subtotal >= 150 ? 0.00 : 15.00;
  const taxRate = 0.18; // 18% GST Support
  
  // Apply coupon calculations
  let discountAmount = 0;
  if (activeCoupon) {
    if (activeCoupon.type === "percent") {
      discountAmount = subtotal * (activeCoupon.value / 100);
    } else if (activeCoupon.type === "fixed") {
      discountAmount = activeCoupon.value;
    }
  }

  const taxableAmount = subtotal - discountAmount + giftWrapCost;
  const calculatedTax = taxableAmount * taxRate;
  const finalTotal = taxableAmount + calculatedTax + shippingCost;

  container.innerHTML = `
    <div class="checkout-container" style="grid-column: span 2;">
      <!-- Billing/Shipping Details -->
      <div class="checkout-card">
        <h2 class="checkout-step-title"><i data-lucide="map-pin"></i> Delivery Destination</h2>
        <form id="checkout-details-form">
          <div class="form-row">
            <div class="form-group">
              <label>Full Name</label>
              <input type="text" class="form-control" id="co-name" value="${user.name === 'Valued Customer' ? '' : user.name}" required>
            </div>
            <div class="form-group">
              <label>Email Address</label>
              <input type="email" class="form-control" id="co-email" value="${user.email === 'guest@laras.com' ? '' : user.email}" required>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Phone Number</label>
              <input type="tel" class="form-control" id="co-phone" value="${user.phone || ''}" required>
            </div>
            <div class="form-group">
              <label>Country</label>
              <input type="text" class="form-control" id="co-country" value="${user.addresses.shipping.country || 'United States'}" required>
            </div>
          </div>
          <div class="form-group">
            <label>Street Address</label>
            <input type="text" class="form-control" id="co-street" value="${user.addresses.shipping.street || ''}" required placeholder="Apartment, suite, unit, building...">
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>City</label>
              <input type="text" class="form-control" id="co-city" value="${user.addresses.shipping.city || ''}" required>
            </div>
            <div class="form-group">
              <label>State / Province</label>
              <input type="text" class="form-control" id="co-state" value="${user.addresses.shipping.state || ''}" required>
            </div>
            <div class="form-group">
              <label>ZIP / PIN Code</label>
              <input type="text" class="form-control" id="co-zip" value="${user.addresses.shipping.zip || ''}" required>
            </div>
          </div>
          
          <div class="form-group" style="margin-top: 15px;">
            <label class="custom-checkbox">
              <input type="checkbox" id="same-billing" checked>
              <span class="checkmark"></span>
              Billing address matches shipping destination
            </label>
          </div>

          <div class="form-group" style="margin-top: 25px;">
            <label>Gift Message (Optional)</label>
            <textarea class="form-control" id="co-gift-message" placeholder="Poured with care. If this is a gift, write a heartfelt message to print on our gold-embossed card..."></textarea>
          </div>

          <h2 class="checkout-step-title" style="margin-top:40px;"><i data-lucide="credit-card"></i> Settlement Method</h2>
          <div class="payment-methods-list">
            <div class="payment-method-item active" data-method="Stripe">
              <input type="radio" name="payment" class="payment-radio" checked>
              <span><strong>Credit Card</strong> (via Stripe Secure checkout)</span>
            </div>
            <div class="payment-method-item" data-method="PayPal">
              <input type="radio" name="payment" class="payment-radio">
              <span><strong>PayPal Gateway</strong> (Instant Express checkout)</span>
            </div>
            <div class="payment-method-item" data-method="UPI">
              <input type="radio" name="payment" class="payment-radio">
              <span><strong>UPI Payment</strong> (Scan QR Code to finish)</span>
            </div>
          </div>

          <button type="submit" class="btn btn-gold btn-block" style="margin-top: 40px; font-size:1rem; padding:15px 0;">Place Order &bull; $${finalTotal.toFixed(2)}</button>
        </form>
      </div>

      <!-- Order Summary Column -->
      <div class="checkout-summary-box">
        <h3 class="filter-title" style="border-bottom: 1px solid var(--color-border-light); padding-bottom: 15px; margin-bottom: 20px;">Order Summary</h3>
        
        <!-- Coupon Code Application -->
        <div class="coupon-section">
          <input type="text" class="form-control" placeholder="Promo / Coupon Code" id="coupon-input" value="${activeCoupon ? activeCoupon.code : ''}">
          <button class="btn btn-primary" id="apply-coupon-btn" style="padding: 10px 20px;">Apply</button>
        </div>
        <div id="coupon-feedback" style="margin-top: -15px; margin-bottom: 15px; font-size:0.75rem;">
          ${activeCoupon ? `<span style="color:#2e7d32;">Coupon applied: ${activeCoupon.description}</span>` : ''}
        </div>

        <div style="display:flex; flex-direction:column; gap:15px; max-height:280px; overflow-y:auto; padding-right:10px;">
          ${user.cart.map(item => {
            const prod = db.getProducts().find(p => p.id === item.productId);
            if (!prod) return '';
            return `
              <div style="display:grid; grid-template-columns:50px 1fr auto; gap:12px; align-items:center;">
                <img src="${prod.image}" style="width:50px; height:50px; object-fit:cover; border-radius:4px;" alt="${prod.name}">
                <div>
                  <span style="font-size:0.8rem; font-weight:600; display:block;">${prod.name}</span>
                  <span style="font-size:0.7rem; color:var(--color-text-muted)">Qty: ${item.qty} &bull; ${prod.size}</span>
                </div>
                <span style="font-size:0.85rem; font-weight:600;">$${(prod.price * item.qty).toFixed(2)}</span>
              </div>
            `;
          }).join('')}
        </div>

        <div class="checkout-totals">
          <div class="total-row">
            <span>Subtotal</span>
            <span>$${subtotal.toFixed(2)}</span>
          </div>
          ${activeCoupon ? `
            <div class="total-row" style="color:#c62828;">
              <span>Discount (${activeCoupon.code})</span>
              <span>- $${discountAmount.toFixed(2)}</span>
            </div>
          ` : ''}
          <div class="total-row">
            <span>Signature Gift Wrap</span>
            <span>$${giftWrapCost.toFixed(2)}</span>
          </div>
          <div class="total-row">
            <span>Estimated Shipping</span>
            <span>${shippingCost === 0 ? '<span style="color:#2e7d32;">FREE</span>' : `$${shippingCost.toFixed(2)}`}</span>
          </div>
          <div class="total-row">
            <span>GST / Sales Tax (18%)</span>
            <span>$${calculatedTax.toFixed(2)}</span>
          </div>
          <div class="total-row grand-total">
            <span>Grand Total</span>
            <span>$${finalTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  `;

  // Settlement selection toggles
  document.querySelectorAll(".payment-method-item").forEach(item => {
    item.addEventListener("click", () => {
      document.querySelectorAll(".payment-method-item").forEach(b => b.classList.remove("active"));
      item.classList.add("active");
      item.querySelector("input").checked = true;
    });
  });

  // Apply Coupon Event
  const applyCouponBtn = document.getElementById("apply-coupon-btn");
  const couponInput = document.getElementById("coupon-input");
  const couponFeedback = document.getElementById("coupon-feedback");

  if (applyCouponBtn && couponInput && couponFeedback) {
    applyCouponBtn.addEventListener("click", () => {
      const code = couponInput.value.trim().toUpperCase();
      if (!code) return;

      const coupon = db.getCoupons().find(c => c.code === code);
      if (coupon) {
        activeCoupon = coupon;
        showNotification(`Coupon ${code} applied successfully!`, "check-circle");
        renderCheckout(container);
      } else {
        couponFeedback.innerHTML = `<span style="color:#c62828;">Invalid Coupon Code. Try LARA10 or WELCOME20</span>`;
      }
    });
  }

  // Order Submission Form
  const detailsForm = document.getElementById("checkout-details-form");
  if (detailsForm) {
    detailsForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const name = document.getElementById("co-name").value;
      const email = document.getElementById("co-email").value;
      const phone = document.getElementById("co-phone").value;
      const country = document.getElementById("co-country").value;
      const street = document.getElementById("co-street").value;
      const city = document.getElementById("co-city").value;
      const state = document.getElementById("co-state").value;
      const zip = document.getElementById("co-zip").value;
      const giftMsg = document.getElementById("co-gift-message").value;

      // Update user details
      user.name = name;
      user.email = email;
      user.phone = phone;
      user.addresses.shipping = { street, city, state, zip, country };
      db.saveUser(user);

      // Create new order
      const orderId = "LARA-" + Math.floor(10000 + Math.random() * 90000);
      const today = new Date().toISOString().split("T")[0];
      
      const activeMethod = document.querySelector(".payment-method-item.active").getAttribute("data-method");

      const newOrder = {
        id: orderId,
        date: today,
        customer: { name, email, phone },
        items: user.cart.map(c => ({
          productId: c.productId,
          name: c.name,
          qty: c.qty,
          price: c.price
        })),
        shipping: shippingCost,
        tax: calculatedTax,
        discount: discountAmount,
        total: finalTotal,
        status: "Pending",
        timeline: [
          { status: "Pending", date: `${today} ${new Date().toTimeString().slice(0, 5)}` }
        ],
        giftWrap: user.giftWrap,
        giftMessage: giftMsg,
        paymentMethod: activeMethod
      };

      // Subtract inventory stock
      const products = db.getProducts();
      user.cart.forEach(cartItem => {
        const pIdx = products.findIndex(p => p.id === cartItem.productId);
        if (pIdx >= 0) {
          products[pIdx].stock = Math.max(0, products[pIdx].stock - cartItem.qty);
        }
      });
      db.saveProducts(products);

      // Save order to history
      const orders = db.getOrders();
      orders.unshift(newOrder); // Add to beginning
      db.saveOrders(orders);

      // Reset cart
      user.cart = [];
      user.giftWrap = false;
      db.saveUser(user);
      activeCoupon = null;

      showNotification(`Order ${orderId} created! Processing payment...`, "shield-alert");

      // Redirect to account dashboard
      setTimeout(() => {
        window.location.hash = `#/account?orderId=${orderId}`;
      }, 1500);
    });
  }

  lucide.createIcons();
}

// RENDER: CUSTOMER ACCOUNT PAGE
function renderAccount(container) {
  const user = db.getUser();
  const orders = db.getOrders();

  // Get active panel tab
  let activeTab = "profile";
  const hash = window.location.hash;
  if (hash.includes("?")) {
    const parts = hash.split("?")[1].split("&");
    parts.forEach(p => {
      const k = p.split("=")[0];
      const v = p.split("=")[1];
      if (k === "tab") activeTab = v;
    });
  }

  // Parse active order for tracking visualization
  let trackOrderId = "";
  if (hash.includes("?")) {
    const parts = hash.split("?")[1].split("&");
    parts.forEach(p => {
      const k = p.split("=")[0];
      const v = p.split("=")[1];
      if (k === "orderId") {
        trackOrderId = v;
        activeTab = "orders";
      }
    });
  }

  container.innerHTML = `
    <div class="account-container">
      <div class="section-padding" style="padding-top: 20px; padding-bottom: 30px; text-align: center;">
        <span class="section-subtitle">Your Sanctuary</span>
        <h1 class="section-title">My Account</h1>
        <div class="section-divider"></div>
      </div>

      <div class="account-grid">
        <!-- Sidebar -->
        <aside class="account-sidebar">
          <div class="account-user-card">
            <div class="user-avatar-placeholder">${user.name.split(' ').map(n=>n[0]).join('') || 'VC'}</div>
            <h3 style="font-size:1.1rem; margin-bottom:5px;">${user.name}</h3>
            <p style="font-size:0.75rem; color:var(--color-text-muted);">${user.email}</p>
          </div>
          <ul class="account-nav">
            <li><button class="account-nav-btn ${activeTab === 'profile' ? 'active' : ''}" onclick="window.location.hash='#/account?tab=profile'"><i data-lucide="user"></i> Profile</button></li>
            <li><button class="account-nav-btn ${activeTab === 'orders' ? 'active' : ''}" onclick="window.location.hash='#/account?tab=orders'"><i data-lucide="package"></i> Order History</button></li>
            <li><button class="account-nav-btn ${activeTab === 'wishlist' ? 'active' : ''}" onclick="window.location.hash='#/account?tab=wishlist'"><i data-lucide="heart"></i> Wishlist</button></li>
            <li><button class="account-nav-btn" onclick="logoutUser()"><i data-lucide="log-out"></i> Logout</button></li>
          </ul>
        </aside>

        <!-- Dynamic Panels -->
        <div class="account-panels-container">
          <!-- Profile View -->
          <div class="account-panel ${activeTab === 'profile' ? 'active' : ''}" id="panel-profile">
            <h2 style="font-size: 1.4rem; margin-bottom: 25px; text-transform: uppercase;">Profile Information</h2>
            <form id="profile-edit-form">
              <div class="form-row">
                <div class="form-group">
                  <label>Full Name</label>
                  <input type="text" class="form-control" id="prof-name" value="${user.name}" required>
                </div>
                <div class="form-group">
                  <label>Email Address</label>
                  <input type="email" class="form-control" id="prof-email" value="${user.email}" required>
                </div>
              </div>
              <div class="form-group">
                <label>Phone Number</label>
                <input type="tel" class="form-control" id="prof-phone" value="${user.phone || ''}" placeholder="Enter telephone...">
              </div>
              
              <h3 style="font-size: 1.1rem; margin-top:40px; margin-bottom:20px; text-transform: uppercase; border-bottom: 1px solid var(--color-border-light); padding-bottom:10px;">Saved Address</h3>
              <div class="form-group">
                <label>Street Address</label>
                <input type="text" class="form-control" id="prof-street" value="${user.addresses.shipping.street || ''}">
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label>City</label>
                  <input type="text" class="form-control" id="prof-city" value="${user.addresses.shipping.city || ''}">
                </div>
                <div class="form-group">
                  <label>State</label>
                  <input type="text" class="form-control" id="prof-state" value="${user.addresses.shipping.state || ''}">
                </div>
                <div class="form-group">
                  <label>ZIP / PIN Code</label>
                  <input type="text" class="form-control" id="prof-zip" value="${user.addresses.shipping.zip || ''}">
                </div>
              </div>
              <div class="form-group">
                <label>Country</label>
                <input type="text" class="form-control" id="prof-country" value="${user.addresses.shipping.country || ''}">
              </div>
              <button type="submit" class="btn btn-primary" style="margin-top:20px;">Save Profile Updates</button>
            </form>
          </div>

          <!-- Orders View -->
          <div class="account-panel ${activeTab === 'orders' ? 'active' : ''}" id="panel-orders">
            <h2 style="font-size: 1.4rem; margin-bottom: 25px; text-transform: uppercase;">Your Orders</h2>
            
            <!-- Order details tracking active order if requested -->
            <div id="active-tracking-box">
              ${trackOrderId ? renderOrderTrackerHTML(trackOrderId) : ''}
            </div>

            <div class="orders-list">
              ${orders.length === 0 ? `
                <p style="color:#888; text-align:center; padding: 40px 0;">No order history found. Begin your journey with LaRa's today!</p>
              ` : orders.map(ord => `
                <div class="order-card" style="border: 1px solid var(--color-border-light); margin-bottom:20px; border-radius:8px;">
                  <div class="order-card-header" style="display:flex; justify-content:space-between; background-color:var(--color-warm-beige); padding:15px; border-radius:8px 8px 0 0;">
                    <div>
                      <span style="font-weight:600; display:block;">Order ID: ${ord.id}</span>
                      <span style="font-size:0.75rem; color:#666;">Placed: ${ord.date}</span>
                    </div>
                    <div style="text-align:right;">
                      <span style="font-weight:600; display:block;">Total: $${ord.total.toFixed(2)}</span>
                      <span class="status-pill ${ord.status.toLowerCase()}">${ord.status}</span>
                    </div>
                  </div>
                  <div style="padding:20px;">
                    <div style="display:flex; flex-direction:column; gap:10px;">
                      ${ord.items.map(item => `
                        <div style="display:flex; justify-content:space-between; font-size:0.85rem;">
                          <span>${item.name} &times; ${item.qty}</span>
                          <span>$${(item.price * item.qty).toFixed(2)}</span>
                        </div>
                      `).join('')}
                    </div>
                    <div style="display:flex; justify-content:space-between; margin-top:20px; border-top:1px solid #eee; padding-top:15px;">
                      <button class="btn btn-secondary" style="font-size:0.7rem; padding:8px 16px;" onclick="window.location.hash='#/account?orderId=${ord.id}'"><i data-lucide="truck" style="width:12px; margin-right:3px;"></i> Track Order</button>
                      <button class="btn btn-gold" style="font-size:0.7rem; padding:8px 16px;" onclick="downloadInvoicePDF('${ord.id}')"><i data-lucide="download" style="width:12px; margin-right:3px;"></i> Invoice PDF</button>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Wishlist View -->
          <div class="account-panel ${activeTab === 'wishlist' ? 'active' : ''}" id="panel-wishlist">
            <h2 style="font-size: 1.4rem; margin-bottom: 25px; text-transform: uppercase;">Your Wishlist</h2>
            <div class="products-grid" id="account-wishlist-grid">
              <!-- Injected dynamically -->
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Render profile save listener
  const profForm = document.getElementById("profile-edit-form");
  if (profForm) {
    profForm.addEventListener("submit", (e) => {
      e.preventDefault();
      user.name = document.getElementById("prof-name").value;
      user.email = document.getElementById("prof-email").value;
      user.phone = document.getElementById("prof-phone").value;
      
      user.addresses.shipping.street = document.getElementById("prof-street").value;
      user.addresses.shipping.city = document.getElementById("prof-city").value;
      user.addresses.shipping.state = document.getElementById("prof-state").value;
      user.addresses.shipping.zip = document.getElementById("prof-zip").value;
      user.addresses.shipping.country = document.getElementById("prof-country").value;
      
      db.saveUser(user);
      showNotification("Profile details saved successfully!", "check-circle");
      renderAccount(container);
    });
  }

  // Load wishlist grid
  const wishlistGrid = document.getElementById("account-wishlist-grid");
  if (wishlistGrid) {
    if (user.wishlist.length === 0) {
      wishlistGrid.innerHTML = `<p style="grid-column:span 2; color:#888; text-align:center;">Your wishlist is empty.</p>`;
    } else {
      user.wishlist.forEach(id => {
        const prod = db.getProducts().find(p => p.id === id);
        if (prod) wishlistGrid.appendChild(createProductCard(prod));
      });
    }
  }

  lucide.createIcons();
}

// Generate Order Tracking UI block
function renderOrderTrackerHTML(orderId) {
  const order = db.getOrders().find(o => o.id === orderId);
  if (!order) return `<p style="color:red;">Order tracking reference not found.</p>`;

  const steps = ["Pending", "Confirmed", "Packed", "Shipped", "Delivered"];
  const currentIdx = steps.indexOf(order.status);
  
  // Custom cancellation check
  if (order.status === "Cancelled") {
    return `
      <div style="background-color:#ffebee; border:1px solid #c62828; border-radius:8px; padding:20px; margin-bottom:30px; text-align:center; color:#c62828;">
        <h3>Order ${orderId} has been Cancelled</h3>
        <p style="margin-top:5px; font-size:0.85rem;">Refund processed if charged. Please contact customer support for further assistance.</p>
      </div>
    `;
  }

  return `
    <div class="order-card" style="border: 2px solid var(--color-champagne-gold); margin-bottom:30px;">
      <h3 style="font-size:1.05rem; border-bottom:1px solid var(--color-border-light); padding-bottom:12px; margin-bottom:20px;">
        Tracking Timeline &bull; Order ${orderId}
      </h3>
      
      <div class="tracker-timeline">
        ${steps.map((st, idx) => {
          let stateClass = "";
          if (idx < currentIdx) stateClass = "completed";
          else if (idx === currentIdx) stateClass = "active";
          
          let icon = "circle";
          if (st === "Pending") icon = "clock";
          else if (st === "Confirmed") icon = "shield-check";
          else if (st === "Packed") icon = "package";
          else if (st === "Shipped") icon = "truck";
          else if (st === "Delivered") icon = "gift";

          return `
            <div class="timeline-step ${stateClass}">
              <div class="step-dot"><i data-lucide="${icon}" style="width:14px; height:14px;"></i></div>
              <span class="step-label">${st}</span>
            </div>
          `;
        }).join('')}
      </div>
      <p style="font-size:0.8rem; color:var(--color-text-muted); text-align:center; margin-top:20px;">
        Current Status: <strong>${order.status}</strong>. Updated: ${order.timeline[order.timeline.length - 1].date}
      </p>
    </div>
  `;
}

// Generate printable HTML invoice and open standard browser print dialog (PDF download trick)
window.downloadInvoicePDF = function(orderId) {
  const order = db.getOrders().find(o => o.id === orderId);
  if (!order) return;

  const invoiceHtml = `
    <html>
    <head>
      <title>Invoice - ${order.id}</title>
      <style>
        body { font-family: 'Montserrat', sans-serif; color: #333; padding: 40px; }
        .invoice-box { max-width: 800px; margin: auto; border: 1px solid #eee; padding: 30px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.15); font-size: 14px; line-height: 24px; }
        .invoice-logo { font-family: 'Cinzel', serif; font-size: 30px; font-weight: bold; letter-spacing: 3px; color: #111; border-bottom: 2px solid #D4AF37; display: inline-block; margin-bottom: 20px; }
        .invoice-table { width: 100%; border-collapse: collapse; margin-top: 30px; }
        .invoice-table th, .invoice-table td { border-bottom: 1px solid #eee; padding: 12px; text-align: left; }
        .invoice-table th { background-color: #f7f7f7; font-weight: bold; text-transform: uppercase; font-size: 11px; }
        .totals-box { margin-top: 30px; width: 300px; float: right; }
        .totals-box table { width: 100%; border-collapse: collapse; }
        .totals-box td { padding: 8px 12px; text-align: right; }
        .grand-total { font-weight: bold; font-size: 16px; border-top: 2px solid #D4AF37; }
        .footer-note { margin-top: 100px; text-align: center; font-size: 11px; color: #999; border-top: 1px solid #eee; padding-top: 20px; clear: both; }
      </style>
    </head>
    <body>
      <div class="invoice-box">
        <div class="invoice-logo">LaRa's</div>
        <p style="float: right; text-align: right;">
          <strong>Invoice Ref:</strong> ${order.id}<br>
          <strong>Date:</strong> ${order.date}<br>
          <strong>Payment Method:</strong> ${order.paymentMethod || 'Stripe Secured Card'}
        </p>
        
        <div style="margin-top: 50px; display: grid; grid-template-columns: 1fr 1fr; gap: 40px;">
          <div>
            <strong>Billing & Shipping Destination:</strong><br>
            ${order.customer.name}<br>
            ${order.customer.email}<br>
            ${order.customer.phone}
          </div>
          <div>
            <strong>Company Details:</strong><br>
            LaRa's Luxury Candles Ltd.<br>
            100 Elegance Avenue, NY 10001<br>
            corporate@laras.com &bull; +1 800-LARA-GLOW
          </div>
        </div>

        <table class="invoice-table">
          <thead>
            <tr>
              <th>Description</th>
              <th>Unit Price</th>
              <th>Qty</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            ${order.items.map(i => `
              <tr>
                <td>${i.name}</td>
                <td>$${i.price.toFixed(2)}</td>
                <td>${i.qty}</td>
                <td>$${(i.price * i.qty).toFixed(2)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>

        <div class="totals-box">
          <table>
            <tr>
              <td>Subtotal:</td>
              <td>$${(order.total - order.tax - order.shipping + order.discount).toFixed(2)}</td>
            </tr>
            ${order.discount > 0 ? `
              <tr style="color:red;">
                <td>Discount applied:</td>
                <td>- $${order.discount.toFixed(2)}</td>
              </tr>
            ` : ''}
            <tr>
              <td>Shipping charges:</td>
              <td>$${order.shipping.toFixed(2)}</td>
            </tr>
            <tr>
              <td>GST / Tax (18%):</td>
              <td>$${order.tax.toFixed(2)}</td>
            </tr>
            <tr class="grand-total">
              <td>Grand Total:</td>
              <td>$${order.total.toFixed(2)}</td>
            </tr>
          </table>
        </div>

        <div class="footer-note">
          Thank you for choosing LaRa's Luxury Candles. Every wick, wax, and fragrance is hand-poured with love.<br>
          &copy; 2026 LaRa's. All rights reserved.
        </div>
      </div>
    </body>
    </html>
  `;

  // Write content to a temporary print window
  const printWindow = window.open("", "_blank");
  printWindow.document.write(invoiceHtml);
  printWindow.document.close();
  
  // Let the browser load resource, then open print
  setTimeout(() => {
    printWindow.print();
  }, 500);
};

window.logoutUser = function() {
  const user = db.getUser();
  user.name = "Valued Customer";
  user.email = "guest@laras.com";
  user.phone = "";
  user.wishlist = [];
  user.cart = [];
  db.saveUser(user);
  showNotification("Logged out successfully.", "log-out");
  window.location.hash = "#/";
};

// RENDER: ADMIN PANEL
function renderAdmin(container) {
  // Check active admin sub-tab
  let activeSub = "dashboard";
  const hash = window.location.hash;
  if (hash.includes("?")) {
    const parts = hash.split("?")[1].split("&");
    parts.forEach(p => {
      const k = p.split("=")[0];
      const v = p.split("=")[1];
      if (k === "sub") activeSub = v;
    });
  }

  const products = db.getProducts();
  const orders = db.getOrders();
  const coupons = db.getCoupons();

  // Statistics calculation for Dashboard view
  const totalSalesVal = orders.filter(o => o.status !== "Cancelled").reduce((sum, o) => sum + o.total, 0);
  const totalOrdersCount = orders.length;
  const productsOutCount = products.filter(p => p.stock === 0).length;
  const totalCustomers = 42; // Simulated count

  container.innerHTML = `
    <div class="admin-container">
      <div class="admin-grid">
        <!-- Sidebar Navigation -->
        <aside class="admin-sidebar">
          <div class="admin-logo">LaRa's Admin</div>
          <ul class="account-nav">
            <li><button class="admin-nav-btn ${activeSub === 'dashboard' ? 'active' : ''}" onclick="window.location.hash='#/admin?sub=dashboard'"><i data-lucide="layout-dashboard"></i> Overview</button></li>
            <li><button class="admin-nav-btn ${activeSub === 'products' ? 'active' : ''}" onclick="window.location.hash='#/admin?sub=products'"><i data-lucide="hourglass"></i> Products CRUD</button></li>
            <li><button class="admin-nav-btn ${activeSub === 'orders' ? 'active' : ''}" onclick="window.location.hash='#/admin?sub=orders'"><i data-lucide="package"></i> Orders List</button></li>
            <li><button class="admin-nav-btn ${activeSub === 'coupons' ? 'active' : ''}" onclick="window.location.hash='#/admin?sub=coupons'"><i data-lucide="ticket"></i> Coupons</button></li>
          </ul>
        </aside>

        <!-- Admin Content Panels -->
        <div class="admin-panels">
          <!-- PANEL: OVERVIEW -->
          <div class="admin-panel ${activeSub === 'dashboard' ? 'active' : ''}">
            <h2 style="font-size:1.4rem; margin-bottom:25px; text-transform:uppercase;">Business Analytics</h2>
            
            <div class="analytics-grid">
              <div class="stat-card">
                <span class="stat-label">Total Revenue</span>
                <div class="stat-value">$${totalSalesVal.toFixed(2)}</div>
                <i data-lucide="dollar-sign" class="stat-icon"></i>
              </div>
              <div class="stat-card">
                <span class="stat-label">Processed Orders</span>
                <div class="stat-value">${totalOrdersCount}</div>
                <i data-lucide="shopping-bag" class="stat-icon"></i>
              </div>
              <div class="stat-card">
                <span class="stat-label">Low / Out Stock</span>
                <div class="stat-value">${productsOutCount}</div>
                <i data-lucide="alert-triangle" class="stat-icon"></i>
              </div>
              <div class="stat-card">
                <span class="stat-label">Customers base</span>
                <div class="stat-value">${totalCustomers}</div>
                <i data-lucide="users" class="stat-icon"></i>
              </div>
            </div>

            <!-- Graphic Sales Analytics via Pure CSS/SVG -->
            <div class="order-card">
              <h3 style="font-size:1rem; margin-bottom:20px;">Sales Chart (Simulated Monthly Performance)</h3>
              <div style="height: 250px; display: flex; align-items: flex-end; justify-content: space-between; border-bottom: 2px solid #ccc; border-left: 2px solid #ccc; padding: 20px 10px 0 20px;">
                <div style="flex:1; margin:0 10px; display:flex; flex-direction:column; align-items:center; height:60%;">
                  <div style="background-color:var(--color-matte-black); width:100%; height:100%; border-radius:4px 4px 0 0; transition: height 0.5s;"></div>
                  <span style="font-size:0.75rem; margin-top:5px;">May</span>
                </div>
                <div style="flex:1; margin:0 10px; display:flex; flex-direction:column; align-items:center; height:85%;">
                  <div style="background-color:var(--color-deep-emerald); width:100%; height:100%; border-radius:4px 4px 0 0;"></div>
                  <span style="font-size:0.75rem; margin-top:5px;">June</span>
                </div>
                <div style="flex:1; margin:0 10px; display:flex; flex-direction:column; align-items:center; height:95%;">
                  <div style="background-color:var(--color-champagne-gold); width:100%; height:100%; border-radius:4px 4px 0 0; box-shadow:0 0 10px rgba(212,175,55,0.3)"></div>
                  <span style="font-size:0.75rem; margin-top:5px;">July (Current)</span>
                </div>
              </div>
            </div>
          </div>

          <!-- PANEL: PRODUCTS CRUD -->
          <div class="admin-panel ${activeSub === 'products' ? 'active' : ''}">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:25px;">
              <h2 style="font-size:1.4rem; text-transform:uppercase;">Manage Products</h2>
              <button class="btn btn-gold" style="font-size:0.75rem; padding:8px 16px;" onclick="toggleAddProductForm()"><i data-lucide="plus" style="width:12px; margin-right:3px;"></i> Add Candle</button>
            </div>

            <!-- Add Product Form Box (collapsible) -->
            <div id="add-product-form-box" style="display:none; background-color:var(--color-warm-beige); padding:25px; border-radius:8px; margin-bottom:30px;">
              <h3 style="font-size:1.05rem; margin-bottom:20px;">New Candle Information</h3>
              <form id="new-product-form">
                <input type="hidden" id="edit-prod-id" value="">
                <div class="form-row">
                  <div class="form-group">
                    <label>Candle Name</label>
                    <input type="text" class="form-control" id="adm-p-name" required>
                  </div>
                  <div class="form-group">
                    <label>Collection Category</label>
                    <select class="form-control" id="adm-p-collection" required>
                      <option value="Signature">Signature</option>
                      <option value="Luxury">Luxury</option>
                      <option value="Wellness">Wellness</option>
                      <option value="Seasonal">Seasonal</option>
                      <option value="Festive">Festive</option>
                      <option value="Limited Edition">Limited Edition</option>
                    </select>
                  </div>
                </div>
                <div class="form-row">
                  <div class="form-group">
                    <label>Price ($)</label>
                    <input type="number" step="0.01" class="form-control" id="adm-p-price" required>
                  </div>
                  <div class="form-group">
                    <label>Original price ($)</label>
                    <input type="number" step="0.01" class="form-control" id="adm-p-orig-price" required>
                  </div>
                  <div class="form-group">
                    <label>Fragrance Family</label>
                    <select class="form-control" id="adm-p-scent" required>
                      <option value="Woody">Woody</option>
                      <option value="Floral">Floral</option>
                      <option value="Fresh">Fresh</option>
                      <option value="Citrus">Citrus</option>
                      <option value="Spice">Spice</option>
                    </select>
                  </div>
                </div>
                <div class="form-row">
                  <div class="form-group">
                    <label>Size / Net Weight</label>
                    <input type="text" class="form-control" id="adm-p-size" placeholder="e.g. 8.5 oz / 240g" required>
                  </div>
                  <div class="form-group">
                    <label>Burn Time</label>
                    <input type="text" class="form-control" id="adm-p-burn" placeholder="e.g. 60 Hours" required>
                  </div>
                  <div class="form-group">
                    <label>Stock Quantity</label>
                    <input type="number" class="form-control" id="adm-p-stock" required>
                  </div>
                </div>
                <div class="form-group">
                  <label>Fragrance Notes (comma separated)</label>
                  <input type="text" class="form-control" id="adm-p-notes" placeholder="e.g. Sandalwood, Oakmoss, Amber, Bergamot" required>
                </div>
                <div class="form-group">
                  <label>Image URL (Unsplash or custom)</label>
                  <input type="url" class="form-control" id="adm-p-image" placeholder="https://images.unsplash.com/..." required>
                </div>
                <div class="form-group">
                  <label>Detailed description</label>
                  <textarea class="form-control" rows="3" id="adm-p-desc" required></textarea>
                </div>
                <div style="display:flex; gap:10px;">
                  <button type="submit" class="btn btn-primary" id="save-candle-btn">Save Candle</button>
                  <button type="button" class="btn btn-secondary" onclick="toggleAddProductForm()">Cancel</button>
                </div>
              </form>
            </div>

            <!-- Product Table -->
            <div class="table-container">
              <table class="admin-table">
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Name</th>
                    <th>Collection</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  ${products.map(p => `
                    <tr>
                      <td><img src="${p.image}" style="width:40px; height:40px; object-fit:cover; border-radius:4px;" alt=""></td>
                      <td><strong>${p.name}</strong></td>
                      <td>${p.collection}</td>
                      <td>$${p.price.toFixed(2)}</td>
                      <td>
                        <span style="font-weight:600; color: ${p.stock === 0 ? 'red' : p.stock < 10 ? 'orange' : 'green'}">
                          ${p.stock} units
                        </span>
                      </td>
                      <td>
                        <button class="action-icon-btn" onclick="editProductAdmin(${p.id})"><i data-lucide="edit-3"></i></button>
                        <button class="action-icon-btn delete-btn" onclick="deleteProductAdmin(${p.id})"><i data-lucide="trash-2"></i></button>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <!-- PANEL: ORDERS LIST -->
          <div class="admin-panel ${activeSub === 'orders' ? 'active' : ''}">
            <h2 style="font-size:1.4rem; margin-bottom:25px; text-transform:uppercase;">Manage Orders</h2>
            
            <div class="table-container">
              <table class="admin-table">
                <thead>
                  <tr>
                    <th>Ref ID</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  ${orders.map(o => `
                    <tr>
                      <td><strong>${o.id}</strong></td>
                      <td>
                        <strong>${o.customer.name}</strong><br>
                        <span style="font-size:0.75rem; color:#888;">${o.customer.email}</span>
                      </td>
                      <td>${o.date}</td>
                      <td>$${o.total.toFixed(2)}</td>
                      <td>
                        <select class="sort-select" style="padding:4px 8px; font-size:0.75rem;" onchange="changeOrderStatusAdmin('${o.id}', this.value)">
                          <option value="Pending" ${o.status === 'Pending' ? 'selected' : ''}>Pending</option>
                          <option value="Confirmed" ${o.status === 'Confirmed' ? 'selected' : ''}>Confirmed</option>
                          <option value="Packed" ${o.status === 'Packed' ? 'selected' : ''}>Packed</option>
                          <option value="Shipped" ${o.status === 'Shipped' ? 'selected' : ''}>Shipped</option>
                          <option value="Delivered" ${o.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
                          <option value="Cancelled" ${o.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
                        </select>
                      </td>
                      <td>
                        <button class="btn btn-secondary" style="font-size:0.65rem; padding:6px 12px;" onclick="downloadInvoicePDF('${o.id}')"><i data-lucide="printer" style="width:12px; margin-right:3px;"></i> Invoice</button>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <!-- PANEL: COUPONS -->
          <div class="admin-panel ${activeSub === 'coupons' ? 'active' : ''}">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:25px;">
              <h2 style="font-size:1.4rem; text-transform:uppercase;">Promo Coupons</h2>
              <button class="btn btn-gold" style="font-size:0.75rem; padding:8px 16px;" onclick="toggleAddCouponForm()"><i data-lucide="plus" style="width:12px; margin-right:3px;"></i> Add Coupon</button>
            </div>

            <!-- Add Coupon Form Box -->
            <div id="add-coupon-form-box" style="display:none; background-color:var(--color-warm-beige); padding:25px; border-radius:8px; margin-bottom:30px;">
              <h3 style="font-size:1.05rem; margin-bottom:20px;">New Discount Code</h3>
              <form id="new-coupon-form">
                <div class="form-row">
                  <div class="form-group">
                    <label>Coupon Code</label>
                    <input type="text" class="form-control" id="adm-c-code" required placeholder="e.g. GOLDEN30">
                  </div>
                  <div class="form-group">
                    <label>Discount Type</label>
                    <select class="form-control" id="adm-c-type" required>
                      <option value="percent">Percentage Off (%)</option>
                      <option value="fixed">Fixed Amount Off ($)</option>
                    </select>
                  </div>
                </div>
                <div class="form-row">
                  <div class="form-group">
                    <label>Value</label>
                    <input type="number" class="form-control" id="adm-c-val" required placeholder="e.g. 10 or 30">
                  </div>
                  <div class="form-group">
                    <label>Detailed Description</label>
                    <input type="text" class="form-control" id="adm-c-desc" required placeholder="e.g. $30 Off on order selection">
                  </div>
                </div>
                <button type="submit" class="btn btn-primary">Create Promo Coupon</button>
              </form>
            </div>

            <div class="table-container">
              <table class="admin-table">
                <thead>
                  <tr>
                    <th>Promo Code</th>
                    <th>Type</th>
                    <th>Value</th>
                    <th>Description</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  ${coupons.map(c => `
                    <tr>
                      <td><span style="font-family:monospace; background:#eee; padding:4px 8px; border-radius:4px; font-weight:600;">${c.code}</span></td>
                      <td>${c.type === 'percent' ? 'Percentage' : 'Fixed Amount'}</td>
                      <td>${c.type === 'percent' ? `${c.value}%` : `$${c.value}`}</td>
                      <td>${c.description}</td>
                      <td>
                        <button class="action-icon-btn delete-btn" onclick="deleteCouponAdmin('${c.code}')"><i data-lucide="trash-2"></i></button>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Submit Product Form listener (CRUD Add / Edit)
  const productForm = document.getElementById("new-product-form");
  if (productForm) {
    productForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const editId = document.getElementById("edit-prod-id").value;
      const name = document.getElementById("adm-p-name").value;
      const collection = document.getElementById("adm-p-collection").value;
      const price = parseFloat(document.getElementById("adm-p-price").value);
      const originalPrice = parseFloat(document.getElementById("adm-p-orig-price").value);
      const scentFamily = document.getElementById("adm-p-scent").value;
      const size = document.getElementById("adm-p-size").value;
      const burnTime = document.getElementById("adm-p-burn").value;
      const stock = parseInt(document.getElementById("adm-p-stock").value);
      const notes = document.getElementById("adm-p-notes").value.split(",").map(n => n.trim());
      const image = document.getElementById("adm-p-image").value;
      const description = document.getElementById("adm-p-desc").value;

      const pList = db.getProducts();

      if (editId) {
        // Edit flow
        const idx = pList.findIndex(p => p.id === parseInt(editId));
        if (idx >= 0) {
          pList[idx] = { ...pList[idx], name, collection, price, originalPrice, scentFamily, size, burnTime, stock, notes, image, description };
          db.saveProducts(pList);
          showNotification("Product updated successfully!", "check-circle");
        }
      } else {
        // Create Flow
        const newId = pList.length > 0 ? Math.max(...pList.map(p => p.id)) + 1 : 1;
        const newProduct = {
          id: newId,
          name, collection, price, originalPrice, scentFamily, size, burnTime, stock, notes, image, description,
          rating: 5.0,
          reviews: [],
          wax: "100% Coconut Soy Wax",
          badge: "New Arrival"
        };
        pList.push(newProduct);
        db.saveProducts(pList);
        showNotification("New luxury candle added to catalog!", "check-circle");
      }

      renderAdmin(container);
    });
  }

  // Submit Coupon Form listener
  const couponForm = document.getElementById("new-coupon-form");
  if (couponForm) {
    couponForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const code = document.getElementById("adm-c-code").value.trim().toUpperCase();
      const type = document.getElementById("adm-c-type").value;
      const value = parseFloat(document.getElementById("adm-c-val").value);
      const desc = document.getElementById("adm-c-desc").value;

      const cList = db.getCoupons();
      cList.push({ code, type, value, description: desc });
      db.saveCoupons(cList);
      showNotification(`Coupon ${code} created!`, "check-circle");
      renderAdmin(container);
    });
  }

  lucide.createIcons();
}

// Collapsible Add product
window.toggleAddProductForm = function() {
  const box = document.getElementById("add-product-form-box");
  if (box) {
    box.style.display = box.style.display === "none" ? "block" : "none";
    // Clear fields
    document.getElementById("new-product-form").reset();
    document.getElementById("edit-prod-id").value = "";
    document.getElementById("save-candle-btn").textContent = "Save Candle";
  }
};

// Edit product from admin table
window.editProductAdmin = function(productId) {
  const prod = db.getProducts().find(p => p.id === productId);
  if (!prod) return;

  const box = document.getElementById("add-product-form-box");
  if (box) {
    box.style.display = "block";
    
    document.getElementById("edit-prod-id").value = prod.id;
    document.getElementById("adm-p-name").value = prod.name;
    document.getElementById("adm-p-collection").value = prod.collection;
    document.getElementById("adm-p-price").value = prod.price;
    document.getElementById("adm-p-orig-price").value = prod.originalPrice;
    document.getElementById("adm-p-scent").value = prod.scentFamily;
    document.getElementById("adm-p-size").value = prod.size;
    document.getElementById("adm-p-burn").value = prod.burnTime;
    document.getElementById("adm-p-stock").value = prod.stock;
    document.getElementById("adm-p-notes").value = prod.notes.join(", ");
    document.getElementById("adm-p-image").value = prod.image;
    document.getElementById("adm-p-desc").value = prod.description;
    
    document.getElementById("save-candle-btn").textContent = "Update Candle";
    window.scrollTo({ top: box.offsetTop - 120, behavior: "smooth" });
  }
};

// Delete Product
window.deleteProductAdmin = function(productId) {
  if (confirm("Are you sure you want to delete this exquisite candle creation?")) {
    const products = db.getProducts().filter(p => p.id !== productId);
    db.saveProducts(products);
    showNotification("Product deleted from database.", "trash");
    routePage(); // Refresh view
  }
};

// Change Order Status
window.changeOrderStatusAdmin = function(orderId, newStatus) {
  const orders = db.getOrders();
  const idx = orders.findIndex(o => o.id === orderId);
  if (idx >= 0) {
    orders[idx].status = newStatus;
    const timeStr = `${new Date().toISOString().split("T")[0]} ${new Date().toTimeString().slice(0, 5)}`;
    orders[idx].timeline.push({ status: newStatus, date: timeStr });
    
    db.saveOrders(orders);
    showNotification(`Order ${orderId} marked as ${newStatus}!`, "truck");
  }
};

// Collapsible Add coupon
window.toggleAddCouponForm = function() {
  const box = document.getElementById("add-coupon-form-box");
  if (box) box.style.display = box.style.display === "none" ? "block" : "none";
};

// Delete coupon
window.deleteCouponAdmin = function(code) {
  if (confirm(`Delete promo coupon ${code}?`)) {
    const coupons = db.getCoupons().filter(c => c.code !== code);
    db.saveCoupons(coupons);
    showNotification(`Coupon ${code} removed.`, "trash");
    routePage();
  }
};

// RENDER: FRAGRANCE GUIDE (Interactive Quiz + Scent families)
function renderFragranceGuide(container) {
  container.innerHTML = `
    <div class="section-padding" style="padding-top: 50px; padding-bottom: 20px; text-align: center;">
      <span class="section-subtitle">Scent Masterclass</span>
      <h1 class="section-title">Fragrance Guide</h1>
      <div class="section-divider" style="margin-bottom: 30px;"></div>
    </div>

    <!-- Scent Families Descriptions -->
    <div class="detail-container" style="padding-top:0;">
      <p style="text-align:center; max-width:800px; margin:0 auto 50px;">
        Fragrances are categorized into olfactory families. Learning to identify notes helps you design appropriate ambiance and select the perfect candle match for your sanctuary.
      </p>

      <div class="fragrance-wheel-display" id="fragrance-wheel">
        <div class="fragrance-family-box" onclick="filterScentFamily('Woody')">
          <i data-lucide="trees" class="family-icon"></i>
          <h3>Woody</h3>
          <p style="font-size:0.8rem; color:#888; margin-top:8px;">Deep notes of cedar, sandalwood, and patchouli. Grounding and comforting.</p>
        </div>
        <div class="fragrance-family-box" onclick="filterScentFamily('Floral')">
          <i data-lucide="flower" class="family-icon"></i>
          <h3>Floral</h3>
          <p style="font-size:0.8rem; color:#888; margin-top:8px;">Blooming lavender, rose, neroli, and gardenia. Elegant and soothing.</p>
        </div>
        <div class="fragrance-family-box" onclick="filterScentFamily('Fresh')">
          <i data-lucide="wind" class="family-icon"></i>
          <h3>Fresh</h3>
          <p style="font-size:0.8rem; color:#888; margin-top:8px;">Lush climbing ivy, dew leaves, and fresh green figs. Crisp and clean.</p>
        </div>
        <div class="fragrance-family-box" onclick="filterScentFamily('Citrus')">
          <i data-lucide="sun" class="family-icon"></i>
          <h3>Citrus</h3>
          <p style="font-size:0.8rem; color:#888; margin-top:8px;">Bergamot, orange peel, and crisp lemon. Sparkling and uplifting.</p>
        </div>
      </div>
    </div>

    <!-- Interactive Fragrance Quiz -->
    <section class="section-padding" style="background-color:var(--color-warm-beige);">
      <div class="quiz-container" id="quiz-block">
        <span class="section-subtitle">Discovery Engine</span>
        <h2 style="font-size:1.8rem; margin-bottom:20px;">Fragrance Finder Quiz</h2>
        <p style="margin-bottom:30px; font-size:0.9rem;">Answer three short questions to let our artificial curator select your bespoke signature scent.</p>
        <button class="btn btn-primary" onclick="startFragranceQuiz()">Start Scent Discovery</button>
      </div>
    </section>
  `;
  lucide.createIcons();
}

window.filterScentFamily = function(family) {
  window.location.hash = `#/shop?scent=${family}`;
};

// Fragrance Finder Quiz Flow
const quizQuestions = [
  {
    q: "Select your preferred atmosphere for relaxation:",
    options: [
      { text: "A quiet study surrounded by leather-bound books", match: "Woody" },
      { text: "A blooming garden path at twilight", match: "Floral" },
      { text: "A fresh forest walk after summer rain", match: "Fresh" },
      { text: "A sunny citrus grove overlooking the Mediterranean", match: "Citrus" }
    ]
  },
  {
    q: "Which fragrance profiles do you find most appealing?",
    options: [
      { text: "Rich, warm, woody, and resinous", match: "Woody" },
      { text: "Soft, sweet, floral, and powdery", match: "Floral" },
      { text: "Crisp, green, earthy, and damp", match: "Fresh" },
      { text: "Zesty, bright, fruity, and energetic", match: "Citrus" }
    ]
  },
  {
    q: "What is your main intention for the candle?",
    options: [
      { text: "To ground and calm a busy workspace", match: "Woody" },
      { text: "To create a comforting sanctuary in the bedroom", match: "Floral" },
      { text: "To refresh the living room and clear the air", match: "Fresh" },
      { text: "To boost energy levels and revitalize the mind", match: "Citrus" }
    ]
  }
];

let quizAnswers = [];
let currentQuestionIndex = 0;

window.startFragranceQuiz = function() {
  quizAnswers = [];
  currentQuestionIndex = 0;
  showQuizQuestion();
};

function showQuizQuestion() {
  const quizBlock = document.getElementById("quiz-block");
  if (!quizBlock) return;

  const currentQ = quizQuestions[currentQuestionIndex];

  quizBlock.innerHTML = `
    <span class="section-subtitle">Question ${currentQuestionIndex + 1} of ${quizQuestions.length}</span>
    <h3 class="quiz-question-title" style="margin-top:10px;">${currentQ.q}</h3>
    
    <div class="quiz-options-list">
      ${currentQ.options.map((opt, idx) => `
        <div class="quiz-option-card" onclick="selectQuizOption('${opt.match}')">
          <p>${opt.text}</p>
        </div>
      `).join('')}
    </div>
  `;
}

window.selectQuizOption = function(matchFamily) {
  quizAnswers.push(matchFamily);
  currentQuestionIndex++;

  if (currentQuestionIndex < quizQuestions.length) {
    showQuizQuestion();
  } else {
    showQuizResults();
  }
};

function showQuizResults() {
  const quizBlock = document.getElementById("quiz-block");
  if (!quizBlock) return;

  // Determine the most common scent family matched
  const counts = {};
  quizAnswers.forEach(ans => counts[ans] = (counts[ans] || 0) + 1);
  
  let recommendedFamily = "Woody"; // Default
  let maxCount = 0;
  for (const family in counts) {
    if (counts[family] > maxCount) {
      maxCount = counts[family];
      recommendedFamily = family;
    }
  }

  // Find a matching product
  const matchProduct = db.getProducts().find(p => p.scentFamily === recommendedFamily) || db.getProducts()[0];

  quizBlock.innerHTML = `
    <span class="section-subtitle">Your Bespoke Selection</span>
    <h2 style="font-size:1.8rem; margin-bottom:15px; color:var(--color-champagne-gold);">Olfactory Profile: ${recommendedFamily}</h2>
    <p style="max-width:600px; margin:0 auto 30px; font-size:0.9rem;">
      Based on your preferences, you appreciate olfactory compositions that are <strong>${recommendedFamily.toLowerCase()}</strong> in nature. We recommend trying our featured signature blend:
    </p>

    <div style="max-width:350px; margin:0 auto 30px;">
      <div class="product-card" onclick="window.location.hash='#/detail/${matchProduct.id}'">
        <div class="product-media-wrapper" style="padding-bottom:100%;">
          <img src="${matchProduct.image}" class="product-card-img" alt="">
        </div>
        <div class="product-card-details" style="text-align:left;">
          <span style="font-size:0.75rem; text-transform:uppercase; color:var(--color-champagne-gold);">${matchProduct.collection} Collection</span>
          <h3 style="font-size:1.1rem; margin:5px 0;">${matchProduct.name}</h3>
          <p style="font-size:0.80rem; font-family:var(--font-accent); font-style:italic;">${matchProduct.notes.join(" &bull; ")}</p>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:15px;">
            <strong style="font-size:1.1rem;">$${matchProduct.price.toFixed(2)}</strong>
            <span class="btn btn-primary" style="padding:6px 12px; font-size:0.7rem;">Explore Details</span>
          </div>
        </div>
      </div>
    </div>

    <div style="display:flex; justify-content:center; gap:15px;">
      <button class="btn btn-secondary" onclick="startFragranceQuiz()">Retake Quiz</button>
      <a href="#/shop?scent=${recommendedFamily}" class="btn btn-primary">Shop all ${recommendedFamily}</a>
    </div>
  `;
  lucide.createIcons();
}

// RENDER: ABOUT PAGE
function renderAbout(container) {
  container.innerHTML = `
    <div class="section-padding" style="padding-top: 50px; padding-bottom: 20px; text-align: center;">
      <span class="section-subtitle">Pure Artisanal Heritage</span>
      <h1 class="section-title">About LaRa's</h1>
      <div class="section-divider" style="margin-bottom: 30px;"></div>
    </div>

    <div class="detail-container" style="padding-top:0;">
      <div class="detail-grid" style="align-items: center; margin-bottom: 60px;">
        <img src="https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80" style="border-radius:12px; border: 1px solid var(--color-border-light);" alt="">
        <div>
          <h2 style="margin-bottom:20px;">Our Sacred Purpose</h2>
          <p style="margin-bottom:15px;">
            LaRa's was founded on a simple realization: fragrance has the unique capacity to shape our emotional reality. A specific scent can bring tranquil stillness, stir memories, or warm a festive room.
          </p>
          <p style="margin-bottom:15px;">
            We set out to create luxury candles of unparalleled quality. Every single component—from the custom blended organic waxes to the lead-free Egyptian cotton wicks—is sourced with intense ethical precision and poured by hand in small, artisanal batches.
          </p>
          <p>
            By designing slow-burning, soot-free vessels, we ensure that the complex perfumes designed in Grasse can slowly bloom, transforming everyday spaces into sanctuaries of luxury and restoration.
          </p>
        </div>
      </div>

      <div class="story-promo-section" style="border-radius:12px; overflow:hidden;">
        <div class="story-promo-text" style="background:var(--color-matte-black); padding: 80px 50px;">
          <h2>Clean Burning Promises</h2>
          <div style="display:flex; flex-direction:column; gap:25px; margin-top:30px;">
            <div>
              <h4 style="color:var(--color-champagne-gold); font-size:0.95rem; margin-bottom:5px;">Pure Vegan Waxes</h4>
              <p style="color:#aaa; font-size:0.85rem;">100% natural, biodegradable soy and coconut wax blends. Zero petroleum paraffins.</p>
            </div>
            <div>
              <h4 style="color:var(--color-champagne-gold); font-size:0.95rem; margin-bottom:5px;">Grasse Fine Fragrances</h4>
              <p style="color:#aaa; font-size:0.85rem;">Complex, multi-layered perfumes blended by master French perfumers using premium botanical oils.</p>
            </div>
            <div>
              <h4 style="color:var(--color-champagne-gold); font-size:0.95rem; margin-bottom:5px;">Zero-Soot Cotton Wicks</h4>
              <p style="color:#aaa; font-size:0.85rem;">Untreated, flat-braided cotton filaments that burn evenly without toxic emissions or black residue.</p>
            </div>
          </div>
        </div>
        <div class="story-promo-img-container">
          <img src="https://images.unsplash.com/photo-1508747703725-719ae2c23a50?auto=format&fit=crop&w=800&q=80" alt="">
        </div>
      </div>
    </div>
  `;
  lucide.createIcons();
}

// RENDER: BLOG PAGE
function renderBlog(container) {
  container.innerHTML = `
    <div class="section-padding" style="padding-top: 50px; padding-bottom: 20px; text-align: center;">
      <span class="section-subtitle">Luxury Lifestyle</span>
      <h1 class="section-title">The Journal</h1>
      <div class="section-divider" style="margin-bottom: 30px;"></div>
    </div>

    <div class="blog-grid">
      <article class="blog-card">
        <img src="https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=600&q=80" class="blog-img" alt="">
        <div class="blog-content">
          <span class="blog-date">July 10, 2026 &bull; Fragrance</span>
          <h3>Choosing the Perfect Luxury Candle for Your Sanctuary</h3>
          <p class="blog-excerpt">Uncover the architectural principles of layering fragrance throughout different spaces in your home, from energetic citrus kitchens to woody, grounding studies.</p>
          <a href="#/blog" class="blog-link" onclick="alert('This article is a placeholder for demonstration purposes.')">Read Article &rarr;</a>
        </div>
      </article>

      <article class="blog-card">
        <img src="https://images.unsplash.com/photo-1572726710708-2189400d336e?auto=format&fit=crop&w=600&q=80" class="blog-img" alt="">
        <div class="blog-content">
          <span class="blog-date">June 24, 2026 &bull; Candle Care</span>
          <h3>The Science of Candle Care: Prevent Tunneling & Soot</h3>
          <p class="blog-excerpt">An essential masterclass on maintaining wicks and wicking pools to double the burn time of your luxury candles and ensure optimal fragrance throws.</p>
          <a href="#/blog" class="blog-link" onclick="alert('This article is a placeholder for demonstration purposes.')">Read Article &rarr;</a>
        </div>
      </article>

      <article class="blog-card">
        <img src="https://images.unsplash.com/photo-1522036062725-419ab05240ab?auto=format&fit=crop&w=600&q=80" class="blog-img" alt="">
        <div class="blog-content">
          <span class="blog-date">May 12, 2026 &bull; Luxury Gifting</span>
          <h3>Art of Gifting: Candle Selection for Milestones</h3>
          <p class="blog-excerpt">How to select perfumes that evoke nostalgic emotions, matching fragrance profiles with recipient personality traits for a truly memorable gift.</p>
          <a href="#/blog" class="blog-link" onclick="alert('This article is a placeholder for demonstration purposes.')">Read Article &rarr;</a>
        </div>
      </article>
    </div>
  `;
  lucide.createIcons();
}

// RENDER: CONTACT PAGE
function renderContact(container) {
  container.innerHTML = `
    <div class="section-padding" style="padding-top: 50px; padding-bottom: 20px; text-align: center;">
      <span class="section-subtitle">Reach Out</span>
      <h1 class="section-title">Contact LaRa's</h1>
      <div class="section-divider" style="margin-bottom: 30px;"></div>
    </div>

    <div class="contact-grid">
      <!-- Contact Info -->
      <div class="contact-info-list">
        <h2>Get in Touch</h2>
        <p style="margin-bottom: 20px;">We would love to guide your fragrance selection. Contact us for customer support, corporate orders, or bespoke event candle inquiries.</p>
        
        <div class="contact-info-item">
          <div class="contact-icon"><i data-lucide="map-pin"></i></div>
          <div>
            <h4 style="font-size:0.9rem;">Sanctuary Headquarters</h4>
            <p style="font-size:0.85rem; color:var(--color-text-muted);">100 Elegance Avenue, Manhattan, NY 10001</p>
          </div>
        </div>

        <div class="contact-info-item">
          <div class="contact-icon"><i data-lucide="mail"></i></div>
          <div>
            <h4 style="font-size:0.9rem;">Email Correspondence</h4>
            <p style="font-size:0.85rem; color:var(--color-text-muted);">concierge@laras.com &bull; corporate@laras.com</p>
          </div>
        </div>

        <div class="contact-info-item">
          <div class="contact-icon"><i data-lucide="phone"></i></div>
          <div>
            <h4 style="font-size:0.9rem;">Telephone Support</h4>
            <p style="font-size:0.85rem; color:var(--color-text-muted);">+1 (800) LARA-GLOW &bull; Mon - Fri, 9am - 6pm EST</p>
          </div>
        </div>

        <!-- WhatsApp Button -->
        <a href="https://wa.me/18005272456" target="_blank" class="btn btn-gold" style="width:fit-content; background-color:#25d366; border-color:#25d366; color:white;">
          <i data-lucide="message-square" style="width:16px; margin-right:8px;"></i> WhatsApp Live Consultation
        </a>

        <!-- Map Placeholder -->
        <div class="map-placeholder">
          <i data-lucide="map" style="width:24px; margin-right:8px;"></i> Manhattan HQ (Map Reference Placeholder)
        </div>
      </div>

      <!-- Contact Form -->
      <div class="checkout-card" style="align-self: flex-start;">
        <h2 style="font-size:1.2rem; margin-bottom:20px; border-bottom:1px solid var(--color-border-light); padding-bottom:10px; text-transform:uppercase;">Send message</h2>
        <form id="contact-send-form">
          <div class="form-group">
            <label>Full Name</label>
            <input type="text" class="form-control" id="ct-name" required>
          </div>
          <div class="form-group">
            <label>Email Address</label>
            <input type="email" class="form-control" id="ct-email" required>
          </div>
          <div class="form-group">
            <label>Subject</label>
            <input type="text" class="form-control" id="ct-subj" required>
          </div>
          <div class="form-group">
            <label>Message details</label>
            <textarea class="form-control" rows="5" id="ct-msg" required placeholder="Tell us how we can illuminate your luxury space..."></textarea>
          </div>
          <button type="submit" class="btn btn-primary btn-block">Send Message</button>
        </form>
      </div>
    </div>
  `;

  const contactForm = document.getElementById("contact-send-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("ct-name").value;
      showNotification(`Thank you, ${name}. Message received!`, "check-circle");
      contactForm.reset();
    });
  }

  lucide.createIcons();
}
