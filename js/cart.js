// ============================================================
//  SAFFRON FEAST — CART MODULE
//  cart.js
// ============================================================

const Cart = (() => {

  let items = [];  // [{ dish, qty }]

  function addItem(dishId) {
    const dish = SF_DATA.dishes.find(d => d.id === dishId);
    if (!dish) return;

    const existing = items.find(i => i.dish.id === dishId);
    if (existing) {
      existing.qty++;
    } else {
      items.push({ dish, qty: 1 });
    }

    renderCart();
    updateBadge();
    App.showToast(`${dish.name} added to cart 🛒`, 'success');

    // Animate add button
    const btn = document.querySelector(`[data-add-id="${dishId}"]`);
    if (btn) {
      const orig = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-check"></i> Added';
      btn.classList.add('added');
      setTimeout(() => {
        btn.innerHTML = orig;
        btn.classList.remove('added');
      }, 1500);
    }
  }

  function removeItem(dishId) {
    items = items.filter(i => i.dish.id !== dishId);
    renderCart();
    updateBadge();
  }

  function changeQty(dishId, delta) {
    const item = items.find(i => i.dish.id === dishId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) removeItem(dishId);
    else { renderCart(); updateBadge(); }
  }

  function getTotal() {
    return items.reduce((sum, i) => sum + i.dish.price * i.qty, 0);
  }

  function getCount() {
    return items.reduce((sum, i) => sum + i.qty, 0);
  }

  function updateBadge() {
    const badge = document.getElementById('cart-count');
    if (badge) badge.textContent = getCount();
  }

  function renderCart() {
    const container = document.getElementById('cart-items');
    const footer    = document.getElementById('cart-footer');
    const total     = document.getElementById('cart-total');

    if (!container) return;

    if (items.length === 0) {
      container.innerHTML = `
        <div class="cart-empty">
          <i class="fas fa-shopping-bag"></i>
          <p>Your cart is empty</p>
          <small>Add dishes from the menu!</small>
        </div>`;
      if (footer) footer.style.display = 'none';
      return;
    }

    container.innerHTML = items.map(({ dish, qty }) => `
      <div class="cart-item" data-item-id="${dish.id}">
        <img class="cart-item-img" src="${dish.img}" alt="${dish.name}" loading="lazy">
        <div class="cart-item-info">
          <div class="cart-item-name">${dish.name}</div>
          <div class="cart-item-price">₹${(dish.price * qty).toLocaleString('en-IN')}</div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="Cart.changeQty(${dish.id}, -1)">−</button>
          <span class="qty-num">${qty}</span>
          <button class="qty-btn" onclick="Cart.changeQty(${dish.id}, +1)">+</button>
        </div>
      </div>
    `).join('');

    if (footer) footer.style.display = 'block';
    if (total) total.textContent = `₹${getTotal().toLocaleString('en-IN')}`;
  }

  function toggle() {
    const sidebar = document.getElementById('cart-sidebar');
    if (sidebar) sidebar.classList.toggle('open');
  }

  function getItems() { return items; }

  function init() {
    updateBadge();
    renderCart();

    // ✅ FIX 1: Close button
    const closeBtn = document.getElementById('cart-close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // outside click trigger ஆகாம இருக்கும்
        document.getElementById('cart-sidebar')?.classList.remove('open');
      });
    }

    // ✅ FIX 2: Cart toggle button — stopPropagation முக்கியம்!
    const toggleBtn = document.getElementById('cart-toggle-btn');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // outside click listener trigger ஆகாம இருக்கும்
        document.getElementById('cart-sidebar')?.classList.toggle('open');
      });
    }

    // ✅ FIX 3: Proceed to Book button
    const checkoutBtn = document.getElementById('cart-checkout-btn');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (items.length === 0) return;
        document.getElementById('cart-sidebar')?.classList.remove('open');
        App.showPage('booking');
      });
    }

  }

  return { addItem, removeItem, changeQty, toggle, getTotal, getCount, getItems, init };
})();