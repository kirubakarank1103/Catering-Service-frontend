// ============================================================
//  SAFFRON FEAST — MAIN APP
//  app.js
// ============================================================

const App = (() => {

  let currentPage = 'home';
  let menuFilter  = 'all';
  let maxPrice    = 1500;
  let mobileOpen  = false;

  function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-link, .mob-link').forEach(l => l.classList.remove('active'));
    const page = document.getElementById(`${pageId}-page`);
    if (page) page.classList.add('active');
    const navLink = document.querySelector(`.nav-link[data-page="${pageId}"]`);
    if (navLink) navLink.classList.add('active');
    currentPage = pageId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    closeMobileMenu();
    setTimeout(initReveal, 100);
     if (pageId === 'booking') setTimeout(() => Booking.init(), 50);
  }

  function renderDishCard(dish) {
    return `
      <div class="dish-card reveal" data-type="${dish.type}" data-cat="${dish.cat}" data-price="${dish.price}">
        <div class="dish-img">
          <img src="${dish.img}" alt="${dish.name}" loading="lazy">
          <span class="dish-badge badge-${dish.type}">
            ${dish.type === 'veg' ? '<i class="fas fa-seedling"></i> Veg' : '<i class="fas fa-drumstick-bite"></i> Non-Veg'}
          </span>
        </div>
        <div class="dish-body">
          <div class="dish-name">${dish.name}</div>
          <div class="dish-desc">${dish.desc}</div>
          <div class="dish-footer">
            <div class="dish-price"><sup>₹</sup>${dish.price}</div>
            <button class="btn-add" onclick="Cart.addItem(${dish.id})"><i class="fas fa-plus"></i> Add</button>
          </div>
        </div>
      </div>`;
  }

  function renderServiceCard(s) {
    return `
      <div class="service-card reveal">
        <div class="service-img"><img src="${s.img}" alt="${s.name}" loading="lazy"></div>
        <span class="service-tag">${s.tag}</span>
        <div class="service-body">
          <span class="service-icon">${s.icon}</span>
          <div class="service-name">${s.name}</div>
          <div class="service-desc">${s.desc}</div>
          <div class="service-footer">
            <div class="service-price">${s.price} <span>${s.per}</span></div>
            <button class="btn-view" onclick="App.showPage('booking')">View Details</button>
          </div>
        </div>
      </div>`;
  }

  function renderTestimonialCard(t) {
    const stars = '★'.repeat(t.rating) + '☆'.repeat(5 - t.rating);
    return `
      <div class="testimonial-card reveal">
        <div class="stars">${stars}</div>
        <p class="testimonial-text">"${t.text}"</p>
        <div class="testimonial-author">
          <div class="author-avatar">${t.init}</div>
          <div><div class="author-name">${t.name}</div><div class="author-event">${t.event}</div></div>
        </div>
      </div>`;
  }

  function renderHome() {
    const dishGrid = document.getElementById('home-dishes');
    if (dishGrid) dishGrid.innerHTML = SF_DATA.dishes.slice(0, 6).map(renderDishCard).join('');
    const svcGrid = document.getElementById('home-services');
    if (svcGrid) svcGrid.innerHTML = SF_DATA.services.slice(0, 3).map(renderServiceCard).join('');
    const testGrid = document.getElementById('testimonials-grid');
    if (testGrid) testGrid.innerHTML = SF_DATA.testimonials.map(renderTestimonialCard).join('');
  }

  function renderServices() {
    const grid = document.getElementById('all-services');
    if (grid) grid.innerHTML = SF_DATA.services.map(renderServiceCard).join('');
  }

  function renderMenu() {
    const grid = document.getElementById('menu-grid');
    if (!grid) return;
    const filtered = SF_DATA.dishes.filter(d => {
      const typeMatch  = menuFilter === 'all' || d.type === menuFilter || d.cat === menuFilter;
      const priceMatch = d.price <= maxPrice;
      return typeMatch && priceMatch;
    });
    grid.innerHTML = filtered.length
      ? filtered.map(renderDishCard).join('')
      : `<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--text3)">
           <i class="fas fa-search" style="font-size:40px;display:block;margin-bottom:12px;opacity:.4"></i>
           No dishes match your filters
         </div>`;
    setTimeout(initReveal, 100);
  }

  function filterMenu(type, btn) {
    menuFilter = type;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    renderMenu();
  }

  function priceFilter(val) {
    maxPrice = parseInt(val);
    document.getElementById('price-display').textContent = `₹${val}`;
    renderMenu();
  }

  function renderTracking() {
    const container = document.getElementById('track-steps');
    if (!container) return;
    container.innerHTML = SF_DATA.trackingSteps.map((step, i, arr) => `
      <div class="track-step ${step.status}">
        <div class="track-step-dot"><i class="${step.icon}"></i></div>
        <div class="track-step-label">${step.label}</div>
        ${i < arr.length - 1 ? `<div class="track-line"></div>` : ''}
      </div>`).join('');
  }

  function initReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));
  }

  function initNavbarScroll() {
    window.addEventListener('scroll', () => {
      const nav = document.getElementById('navbar');
      if (nav) nav.classList.toggle('scrolled', window.scrollY > 40);
    });
  }

  function toggleMobileMenu() {
    mobileOpen = !mobileOpen;
    document.getElementById('mobile-menu')?.classList.toggle('open', mobileOpen);
    document.getElementById('hamburger')?.classList.toggle('open', mobileOpen);
  }

  function closeMobileMenu() {
    mobileOpen = false;
    document.getElementById('mobile-menu')?.classList.remove('open');
    document.getElementById('hamburger')?.classList.remove('open');
  }

  function showToast(msg, type = 'info') {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.style.cssText = 'position:fixed;bottom:100px;left:50%;transform:translateX(-50%);z-index:9000;display:flex;flex-direction:column;align-items:center;gap:8px;';
      document.body.appendChild(container);
    }
    const colors = { success:'#2E7D32', error:'#C62828', info:'#1565C0', warning:'#E65100' };
    const toast = document.createElement('div');
    toast.style.cssText = `background:${colors[type]||colors.info};color:#fff;padding:12px 24px;border-radius:40px;font-size:14px;font-weight:600;font-family:var(--font-body);box-shadow:0 8px 30px rgba(0,0,0,0.25);animation:fadeInUp 0.3s ease;white-space:nowrap;`;
    toast.textContent = msg;
    container.appendChild(toast);
    setTimeout(() => { toast.style.opacity='0'; toast.style.transition='opacity 0.3s'; setTimeout(()=>toast.remove(),300); }, 2800);
  }

  function initContactForm() {
    const btn = document.getElementById('contact-submit-btn');
    if (!btn) return;
    btn.addEventListener('click', async () => {
      const orig = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      btn.disabled = true;
      await new Promise(r => setTimeout(r, 1200));
      btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
      showToast("Message sent! We'll reply soon 📬", 'success');
      setTimeout(() => { btn.innerHTML = orig; btn.disabled = false; }, 3000);
    });
  }

  function hidePreloader() {
    const loader = document.getElementById('preloader');
    if (loader) loader.remove();
  }

  function init() {
    hidePreloader();

    renderHome();
    renderServices();
    renderMenu();
    renderTracking();

    Theme.init();
    Auth.init();
    Cart.init();
    Booking.init();

    initNavbarScroll();
    initReveal();
    initContactForm();

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => showPage(link.dataset.page));
    });
    document.querySelectorAll('.mob-link').forEach(link => {
      link.addEventListener('click', () => showPage(link.dataset.page));
    });

   document.getElementById('hamburger')?.addEventListener('click', toggleMobileMenu);

    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => filterMenu(btn.dataset.filter, btn));
    });

    document.getElementById('price-range')?.addEventListener('input', function() {
      priceFilter(this.value);
    });

    // Footer & hero button clicks
    document.addEventListener('click', (e) => {
      const page = e.target.closest('[data-page]');
      if (page && page.dataset.page) showPage(page.dataset.page);
    });

    showPage('home');
  }

  return { init, showPage, filterMenu, priceFilter, showToast };
})();

document.addEventListener('DOMContentLoaded', App.init);