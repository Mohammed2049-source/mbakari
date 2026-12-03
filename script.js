const products = [
  {
    id: 1,
    name: 'Wireless Noise-Cancelling Headphones',
    category: 'Electronics',
    price: 299.99,
    emoji: '🎧',
    description: 'Wireless headphones for listening while working, studying, or travelling. The listing does not include a manufacturer, model number, battery-life figure, or supported connection details.'
  },
  {
    id: 2,
    name: 'Smart Watch Pro Series X',
    category: 'Electronics',
    price: 449.99,
    emoji: '⌚',
    description: 'A smartwatch listing for people comparing wearable devices. The manufacturer, supported phone models, sensors, battery life, and warranty have not been specified.'
  },
  {
    id: 3,
    name: 'Premium Leather Backpack',
    category: 'Fashion',
    price: 189.99,
    emoji: '🎒',
    description: 'A backpack listed for commuting and travel. The listing does not specify dimensions, capacity, materials, pocket layout, or care instructions; confirm these details before buying.'
  },
  {
    id: 4,
    name: '15-inch Laptop',
    category: 'Electronics',
    price: 1299.99,
    emoji: '💻',
    description: 'A laptop listing for work, study, or everyday computing. The manufacturer, processor, memory, storage, operating system, ports, and warranty are not provided.'
  },
  {
    id: 5,
    name: 'Smart Home Hub Controller',
    category: 'Home & Living',
    price: 199.99,
    emoji: '🏠',
    description: 'A home automation hub listing. Supported devices, communication standards, app requirements, installation steps, and compatibility information are not specified.'
  },
  {
    id: 6,
    name: 'Professional Camera Drone',
    category: 'Electronics',
    price: 899.99,
    emoji: '🚁',
    description: 'A camera drone listing for aerial photography. Camera and video specifications, flight time, included equipment, local operating requirements, and warranty are not provided.'
  },
  {
    id: 7,
    name: 'Ergonomic Office Chair Pro',
    category: 'Home & Living',
    price: 549.99,
    emoji: '🪑',
    description: 'An office chair listing for a home or workplace. The dimensions, materials, adjustment options, assembly requirements, and warranty have not been specified.'
  },
  {
    id: 8,
    name: 'Fitness Tracker Band Elite',
    category: 'Sports',
    price: 149.99,
    emoji: '💪',
    description: 'A wearable activity tracker listing. The manufacturer, supported phone models, sensors, water resistance, battery life, and warranty are not provided.'
  }
];

let cart = JSON.parse(localStorage.getItem('mbGlobalCart') || '[]');

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(value);

function saveCart() {
  localStorage.setItem('mbGlobalCart', JSON.stringify(cart));
}

function getActiveFilter() {
  return document.querySelector('.filter-btn.active')?.dataset.filter || 'all';
}

function renderProductCard(product) {
  return `
    <article class="product-card">
      <div class="product-image" aria-hidden="true">${product.emoji}</div>

      <div class="product-info">
        <div class="product-category">${product.category}</div>
        <h3>${product.name}</h3>
        <p>${product.description}</p>

        <div class="price-row">
          <strong>${formatCurrency(product.price)}</strong>
        </div>

        <div class="card-actions">
          <a class="secondary-link" href="product.html?id=${product.id}">View detail</a>
          <button class="add-to-cart-btn" type="button" onclick="addToCart(${product.id})">Add to preview</button>
        </div>
      </div>
    </article>
  `;
}

function renderHomeProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  grid.innerHTML = products.slice(0, 4).map(renderProductCard).join('');
}

function renderShopPage() {
  const grid = document.getElementById('shopGrid');
  if (!grid) return;

  const activeFilter = getActiveFilter();
  const filteredProducts = activeFilter === 'all'
    ? products
    : products.filter(product => product.category === activeFilter);

  grid.innerHTML = filteredProducts.map(renderProductCard).join('');
}

function renderProductDetail() {
  const container = document.getElementById('productDetail');
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const productId = Number(params.get('id'));
  const product = products.find(item => item.id === productId);

  if (!product) {
    container.innerHTML = `
      <div class="empty-checkout">
        <h1>Product not found</h1>
        <p>That product is not in the current catalogue.</p>
        <a class="btn btn-primary" href="shop.html">Browse the catalogue</a>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="product-detail-layout">
      <div class="detail-gallery">
        <div class="detail-image">${product.emoji}</div>
        <p class="catalogue-notice">Illustrative icon only. A product photograph has not been supplied.</p>
      </div>

      <div class="detail-copy">
        <div class="kicker">${product.category}</div>
        <h1>${product.name}</h1>

        <div class="detail-price-row">
          <strong>${formatCurrency(product.price)}</strong>
        </div>

        <p>${product.description}</p>
        <p class="catalogue-notice">Before relying on this listing, confirm that the product is available and that its specifications, price, shipping cost, warranty, and return terms are current.</p>

        <div class="detail-actions">
          <div class="qty-selector">
            <button class="qty-btn" type="button" aria-label="Decrease quantity" onclick="changeQtyFromDetail(-1)">−</button>
            <strong id="detailQty">1</strong>
            <button class="qty-btn" type="button" aria-label="Increase quantity" onclick="changeQtyFromDetail(1)">+</button>
          </div>

          <button class="add-to-cart-btn large" type="button" onclick="addToCart(${product.id})">Add to cart preview</button>
        </div>

        <div class="info-list">
          <div><i class="fa-solid fa-circle-info"></i> Online ordering and payment are not available on this site.</div>
          <div><i class="fa-solid fa-circle-info"></i> No shipping, warranty, or returns terms have been published.</div>
        </div>
      </div>
    </div>
  `;
}

function changeQtyFromDetail(step) {
  const amountEl = document.getElementById('detailQty');
  if (!amountEl) return;

  const current = Number(amountEl.textContent) || 1;
  const next = Math.max(1, current + step);
  amountEl.textContent = next;
}

function getCartItemCount() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function updateCartUI() {
  const cartCount = document.getElementById('cartCount');
  const cartItemCount = document.getElementById('cartItemCount');
  const cartTotal = document.getElementById('cartTotal');
  const cartItemsList = document.getElementById('cartItems');

  const itemCount = getCartItemCount();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cartCount) cartCount.textContent = itemCount;
  if (cartItemCount) cartItemCount.textContent = itemCount;
  if (cartTotal) cartTotal.textContent = formatCurrency(total);

  if (!cartItemsList) return;

  if (!cart.length) {
    cartItemsList.innerHTML = `
      <div class="cart-empty-state">
        <i class="fa-solid fa-bag-shopping"></i>
        <p>Your cart is empty.</p>
      </div>
    `;
    return;
  }

  cartItemsList.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-image">${item.emoji}</div>
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <div class="price-row"><strong>${formatCurrency(item.price * item.quantity)}</strong></div>
        <div class="qty-controls">
          <button type="button" aria-label="Decrease quantity" onclick="changeQty(${item.id}, -1)">−</button>
          <span>${item.quantity}</span>
          <button type="button" aria-label="Increase quantity" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <button class="remove-item" type="button" aria-label="Remove item" onclick="removeFromCart(${item.id})">
        <i class="fa-solid fa-trash"></i>
      </button>
    </div>
  `).join('');
}

function addToCart(productId) {
  const product = products.find(item => item.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  updateCartUI();
  showToast(`${product.name} added to your local cart preview.`);
}

function changeQty(productId, step) {
  const item = cart.find(product => product.id === productId);
  if (!item) return;

  item.quantity += step;
  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== productId);
  }

  saveCart();
  updateCartUI();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartUI();
  showToast('Item removed from cart.');
}

function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toastMessage');
  if (!toast || !toastMessage) return;

  toastMessage.textContent = message;
  toast.classList.add('show');

  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

function openCart() {
  const overlay = document.getElementById('cartOverlay');
  const sidebar = document.getElementById('cartSidebar');
  if (!overlay || !sidebar) return;

  overlay.classList.add('active');
  sidebar.classList.add('active');
}

function closeCart() {
  const overlay = document.getElementById('cartOverlay');
  const sidebar = document.getElementById('cartSidebar');
  if (!overlay || !sidebar) return;

  overlay.classList.remove('active');
  sidebar.classList.remove('active');
}

function initHeader() {
  const header = document.getElementById('header');
  const scrollTopBtn = document.getElementById('scrollTop');
  const cartBtn = document.getElementById('cartBtn');
  const cartClose = document.getElementById('cartClose');
  const cartOverlay = document.getElementById('cartOverlay');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  if (cartBtn) cartBtn.addEventListener('click', openCart);
  if (cartClose) cartClose.addEventListener('click', closeCart);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => navLinks.classList.toggle('active'));
  }

  window.addEventListener('scroll', () => {
    if (!header) return;

    if (window.scrollY > 80) {
      header.classList.add('scrolled');
      if (scrollTopBtn) scrollTopBtn.classList.add('visible');
    } else {
      header.classList.remove('scrolled');
      if (scrollTopBtn) scrollTopBtn.classList.remove('visible');
    }
  });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

function initShopFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  if (!buttons.length) return;

  const requestedCategory = new URLSearchParams(window.location.search).get('category');
  const requestedButton = Array.from(buttons).find(button => button.dataset.filter === requestedCategory);
  if (requestedButton) {
    buttons.forEach(button => button.classList.remove('active'));
    requestedButton.classList.add('active');
    renderShopPage();
  }

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      buttons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      renderShopPage();
    });
  });
}

function renderCheckout() {
  const container = document.getElementById('checkoutItems');
  const subtotalEl = document.getElementById('checkoutSubtotal');
  const totalEl = document.getElementById('checkoutTotal');
  if (!container || !subtotalEl || !totalEl) return;

  if (!cart.length) {
    container.innerHTML = `
      <div class="empty-checkout">
        <i class="fa-solid fa-bag-shopping"></i>
        <p>Your cart is empty. Add products before checkout.</p>
      </div>
    `;
    subtotalEl.textContent = formatCurrency(0);
    totalEl.textContent = formatCurrency(0);
    return;
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const total = subtotal;

  container.innerHTML = cart.map(item => `
    <div class="checkout-item">
      <div class="checkout-item-visual">${item.emoji}</div>
      <div class="checkout-item-copy">
        <h4>${item.name}</h4>
        <p>Qty: ${item.quantity}</p>
      </div>
      <strong>${formatCurrency(item.price * item.quantity)}</strong>
    </div>
  `).join('');

  subtotalEl.textContent = formatCurrency(subtotal);
  totalEl.textContent = formatCurrency(total);
}

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  renderHomeProducts();
  renderShopPage();
  renderProductDetail();
  renderCheckout();
  initShopFilters();
  updateCartUI();
});
