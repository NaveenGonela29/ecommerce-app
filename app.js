/* ============================================
   STATE
   ============================================ */
let cart = JSON.parse(localStorage.getItem('shopease_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('shopease_wishlist') || '[]');

let filters = {
  category: 'all',
  maxPrice: 500,
  minRating: 0,
  search: ''
};
let sortMode = 'default';

/* ============================================
   HELPERS
   ============================================ */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);
const formatPrice = (n) => `$${n.toFixed(2)}`;
const findProduct = (id) => PRODUCTS.find(p => p.id === id);

function saveState() {
  localStorage.setItem('shopease_cart', JSON.stringify(cart));
  localStorage.setItem('shopease_wishlist', JSON.stringify(wishlist));
}

function showToast(msg) {
  const toast = $('#toast');
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.add('hidden'), 2200);
}

function starString(rating) {
  const full = Math.round(rating);
  return '★'.repeat(full) + '☆'.repeat(5 - full);
}

/* ============================================
   NAVIGATION
   ============================================ */
function navigate(view) {
  $$('.view').forEach(v => v.classList.add('hidden'));
  $(`#view-${view}`).classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (view === 'cart') renderCart();
  if (view === 'checkout') renderCheckoutSummary();
  if (view === 'products') renderProducts();
}

document.addEventListener('click', (e) => {
  const navEl = e.target.closest('[data-nav]');
  if (navEl) {
    e.preventDefault();
    navigate(navEl.dataset.nav);
  }
});

$('#shopNowBtn').addEventListener('click', () => navigate('products'));

/* ============================================
   RENDER: CATEGORY NAV
   ============================================ */
function renderCategoryNav() {
  const nav = $('#categoryNav');
  CATEGORIES.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'cat-link';
    btn.dataset.category = cat;
    btn.textContent = cat;
    nav.appendChild(btn);
  });

  nav.addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-link');
    if (!btn) return;
    $$('.cat-link').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    filters.category = btn.dataset.category;
    navigate('products');
    syncFilterCategoryUI();
  });
}

/* ============================================
   RENDER: FEATURED (HOME)
   ============================================ */
function renderFeatured() {
  const featured = [...PRODUCTS].sort((a, b) => b.rating - a.rating).slice(0, 8);
  $('#featuredGrid').innerHTML = featured.map(productCardHTML).join('');
}

/* ============================================
   PRODUCT CARD HTML
   ============================================ */
function productCardHTML(p) {
  const isWished = wishlist.includes(p.id);
  return `
  <div class="product-card" data-id="${p.id}">
    ${p.badge ? `<span class="product-badge ${p.badge === 'Sale' ? 'sale' : ''}">${p.badge}</span>` : ''}
    <button class="wishlist-toggle ${isWished ? 'active' : ''}" data-wishlist="${p.id}" aria-label="Toggle wishlist">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="${isWished ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8Z"/></svg>
    </button>
    <div class="product-thumb" data-view="${p.id}">
      <img src="${p.image}" alt="${p.name}" loading="lazy">
    </div>
    <div class="product-info">
      <span class="product-category">${p.category}</span>
      <span class="product-name" data-view="${p.id}">${p.name}</span>
      <div class="product-rating">
        <span class="stars">${starString(p.rating)}</span>
        <span>(${p.reviews})</span>
      </div>
      <div class="product-price-row">
        <span class="price">${formatPrice(p.price)}</span>
        ${p.oldPrice ? `<span class="old-price">${formatPrice(p.oldPrice)}</span>` : ''}
      </div>
      <button class="add-to-cart-btn" data-add="${p.id}">Add to Cart</button>
    </div>
  </div>`;
}

/* ============================================
   FILTERS UI (sidebar)
   ============================================ */
function renderFilterSidebar() {
  const catBox = $('#filterCategory');
  catBox.innerHTML = CATEGORIES.map(cat => `
    <label class="filter-checkbox">
      <input type="radio" name="fcat" value="${cat}"> ${cat}
    </label>`).join('') + `
    <label class="filter-checkbox">
      <input type="radio" name="fcat" value="all" checked> All Categories
    </label>`;

  catBox.addEventListener('change', (e) => {
    filters.category = e.target.value;
    $$('.cat-link').forEach(b => b.classList.toggle('active', b.dataset.category === filters.category));
    renderProducts();
  });

  const ratingBox = $('#filterRating');
  [4, 3, 2, 0].forEach(r => {
    const btn = document.createElement('button');
    btn.className = 'rating-filter-btn' + (r === 0 ? ' active' : '');
    btn.dataset.rating = r;
    btn.innerHTML = r === 0 ? 'All Ratings' : `<span class="stars">${'★'.repeat(r)}${'☆'.repeat(5 - r)}</span> &amp; up`;
    ratingBox.appendChild(btn);
  });
  ratingBox.addEventListener('click', (e) => {
    const btn = e.target.closest('.rating-filter-btn');
    if (!btn) return;
    $$('.rating-filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    filters.minRating = Number(btn.dataset.rating);
    renderProducts();
  });

  $('#priceRange').addEventListener('input', (e) => {
    filters.maxPrice = Number(e.target.value);
    $('#priceRangeValue').textContent = filters.maxPrice;
    renderProducts();
  });

  $('#resetFilters').addEventListener('click', () => {
    filters = { category: 'all', maxPrice: 500, minRating: 0, search: '' };
    $('#priceRange').value = 500;
    $('#priceRangeValue').textContent = 500;
    $('#searchInput').value = '';
    $$('.cat-link').forEach(b => b.classList.toggle('active', b.dataset.category === 'all'));
    syncFilterCategoryUI();
    $$('.rating-filter-btn').forEach(b => b.classList.toggle('active', b.dataset.rating === '0'));
    renderProducts();
  });
}

function syncFilterCategoryUI() {
  $$('input[name="fcat"]').forEach(r => r.checked = (r.value === filters.category));
}

/* ============================================
   RENDER: PRODUCT GRID (shop view)
   ============================================ */
function renderProducts() {
  let list = PRODUCTS.filter(p => {
    if (filters.category !== 'all' && p.category !== filters.category) return false;
    if (p.price > filters.maxPrice) return false;
    if (p.rating < filters.minRating) return false;
    if (filters.search && !p.name.toLowerCase().includes(filters.search.toLowerCase())) return false;
    return true;
  });

  switch (sortMode) {
    case 'price-asc': list.sort((a, b) => a.price - b.price); break;
    case 'price-desc': list.sort((a, b) => b.price - a.price); break;
    case 'rating': list.sort((a, b) => b.rating - a.rating); break;
    case 'name': list.sort((a, b) => a.name.localeCompare(b.name)); break;
  }

  $('#resultsCount').textContent = `${list.length} product${list.length !== 1 ? 's' : ''}`;
  $('#productGrid').innerHTML = list.map(productCardHTML).join('');
  $('#noResults').classList.toggle('hidden', list.length > 0);
}

$('#sortSelect').addEventListener('change', (e) => {
  sortMode = e.target.value;
  renderProducts();
});

/* ============================================
   SEARCH
   ============================================ */
function runSearch() {
  filters.search = $('#searchInput').value.trim();
  navigate('products');
}
$('#searchBtn').addEventListener('click', runSearch);
$('#searchInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') runSearch(); });

/* ============================================
   CART LOGIC
   ============================================ */
function addToCart(id, qty = 1) {
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty += qty;
  else cart.push({ id, qty });
  saveState();
  updateBadges();
  const p = findProduct(id);
  showToast(`${p.name} added to cart`);
}

function updateQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  saveState();
  updateBadges();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveState();
  updateBadges();
  renderCart();
}

function cartTotals() {
  const items = cart.map(i => ({ ...i, product: findProduct(i.id) }));
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.qty, 0);
  const shipping = subtotal > 75 || subtotal === 0 ? 0 : 6.99;
  const tax = subtotal * 0.07;
  const total = subtotal + shipping + tax;
  return { items, subtotal, shipping, tax, total };
}

function updateBadges() {
  $('#cartCount').textContent = cart.reduce((s, i) => s + i.qty, 0);
  $('#wishlistCount').textContent = wishlist.length;
}

/* ============================================
   RENDER: CART VIEW
   ============================================ */
function renderCart() {
  const { items, subtotal, shipping, tax, total } = cartTotals();
  const content = $('#cartContent');

  if (items.length === 0) {
    content.innerHTML = `
      <div class="empty-cart">
        <div class="empty-cart-icon">🛒</div>
        <p>Your cart is empty.</p>
        <button class="btn btn-primary" data-nav="products">Start Shopping</button>
      </div>`;
    return;
  }

  content.innerHTML = `
    <div class="cart-layout">
      <div class="cart-items">
        ${items.map(i => `
          <div class="cart-item">
            <img src="${i.product.image}" alt="${i.product.name}">
            <div>
              <div class="cart-item-name">${i.product.name}</div>
              <div class="cart-item-price">${formatPrice(i.product.price)} each</div>
              <button class="remove-item-btn" data-remove="${i.id}">Remove</button>
            </div>
            <div class="qty-control">
              <button data-qty-down="${i.id}">−</button>
              <span>${i.qty}</span>
              <button data-qty-up="${i.id}">+</button>
            </div>
            <div class="cart-item-line-total">${formatPrice(i.product.price * i.qty)}</div>
          </div>
        `).join('')}
      </div>
      <aside class="order-summary">
        <h3>Order Summary</h3>
        <div class="summary-row"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
        <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'Free' : formatPrice(shipping)}</span></div>
        <div class="summary-row"><span>Tax (7%)</span><span>${formatPrice(tax)}</span></div>
        <div class="summary-row total"><span>Total</span><span>${formatPrice(total)}</span></div>
        <div class="promo-row">
          <input type="text" placeholder="Promo code">
          <button class="btn btn-outline btn-sm">Apply</button>
        </div>
        <button class="btn btn-primary btn-block" data-nav="checkout">Proceed to Checkout</button>
      </aside>
    </div>`;
}

document.addEventListener('click', (e) => {
  const up = e.target.closest('[data-qty-up]');
  const down = e.target.closest('[data-qty-down]');
  const rm = e.target.closest('[data-remove]');
  if (up) updateQty(Number(up.dataset.qtyUp), 1);
  if (down) updateQty(Number(down.dataset.qtyDown), -1);
  if (rm) removeFromCart(Number(rm.dataset.remove));
});

/* ============================================
   ADD TO CART / WISHLIST / VIEW (delegated)
   ============================================ */
document.addEventListener('click', (e) => {
  const addBtn = e.target.closest('[data-add]');
  const viewEl = e.target.closest('[data-view]');
  const wishBtn = e.target.closest('[data-wishlist]');

  if (addBtn) {
    addToCart(Number(addBtn.dataset.add));
  } else if (wishBtn) {
    const id = Number(wishBtn.dataset.wishlist);
    if (wishlist.includes(id)) {
      wishlist = wishlist.filter(w => w !== id);
    } else {
      wishlist.push(id);
      showToast('Added to wishlist');
    }
    saveState();
    updateBadges();
    wishBtn.classList.toggle('active');
  } else if (viewEl) {
    openProductModal(Number(viewEl.dataset.view));
  }
});

/* ============================================
   PRODUCT QUICK VIEW MODAL
   ============================================ */
function openProductModal(id) {
  const p = findProduct(id);
  $('#modalContent').innerHTML = `
    <div class="modal-product">
      <img src="${p.image}" alt="${p.name}">
      <div>
        <span class="product-category">${p.category}</span>
        <h2>${p.name}</h2>
        <div class="product-rating">
          <span class="stars">${starString(p.rating)}</span>
          <span>${p.rating} (${p.reviews} reviews)</span>
        </div>
        <div class="product-price-row">
          <span class="price">${formatPrice(p.price)}</span>
          ${p.oldPrice ? `<span class="old-price">${formatPrice(p.oldPrice)}</span>` : ''}
        </div>
        <p class="desc">${p.description}</p>
        <div class="modal-qty-row">
          <div class="qty-control">
            <button id="modalQtyDown">−</button>
            <span id="modalQtyVal">1</span>
            <button id="modalQtyUp">+</button>
          </div>
        </div>
        <button class="btn btn-primary btn-block" id="modalAddBtn">Add to Cart</button>
      </div>
    </div>`;

  let qty = 1;
  $('#modalQtyUp').addEventListener('click', () => { qty++; $('#modalQtyVal').textContent = qty; });
  $('#modalQtyDown').addEventListener('click', () => { if (qty > 1) qty--; $('#modalQtyVal').textContent = qty; });
  $('#modalAddBtn').addEventListener('click', () => { addToCart(p.id, qty); closeModal(); });

  $('#productModal').classList.remove('hidden');
}
function closeModal() { $('#productModal').classList.add('hidden'); }
$('#modalClose').addEventListener('click', closeModal);
$('#productModal').addEventListener('click', (e) => { if (e.target.id === 'productModal') closeModal(); });

/* ============================================
   CHECKOUT
   ============================================ */
function renderCheckoutSummary() {
  const { items, subtotal, shipping, tax, total } = cartTotals();
  $('#orderSummary').innerHTML = `
    <h3>Order Summary</h3>
    ${items.map(i => `
      <div class="mini-item">
        <span>${i.product.name} × ${i.qty}</span>
        <span>${formatPrice(i.product.price * i.qty)}</span>
      </div>`).join('')}
    <div class="summary-row" style="margin-top:14px;"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
    <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'Free' : formatPrice(shipping)}</span></div>
    <div class="summary-row"><span>Tax</span><span>${formatPrice(tax)}</span></div>
    <div class="summary-row total"><span>Total</span><span>${formatPrice(total)}</span></div>
  `;
}

$('#ckCard').addEventListener('input', (e) => {
  let v = e.target.value.replace(/\D/g, '').slice(0, 16);
  e.target.value = v.replace(/(.{4})/g, '$1 ').trim();
});
$('#ckExpiry').addEventListener('input', (e) => {
  let v = e.target.value.replace(/\D/g, '').slice(0, 4);
  if (v.length >= 3) v = v.slice(0, 2) + '/' + v.slice(2);
  e.target.value = v;
});
$('#ckCvc').addEventListener('input', (e) => {
  e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4);
});

$('#checkoutForm').addEventListener('submit', (e) => {
  e.preventDefault();
  if (cart.length === 0) return;
  const orderNum = 'SE' + Math.floor(100000 + Math.random() * 900000);
  $('#orderNumber').textContent = `Order #${orderNum}`;
  cart = [];
  saveState();
  updateBadges();
  e.target.reset();
  navigate('confirmation');
});

/* ============================================
   NEWSLETTER
   ============================================ */
$('#newsletterBtn').addEventListener('click', () => showToast('Thanks for subscribing!'));

/* ============================================
   INIT
   ============================================ */
function init() {
  renderCategoryNav();
  renderFilterSidebar();
  renderFeatured();
  renderProducts();
  updateBadges();
  navigate('home');
}
init();
