// ============================================================
//  SAFFRON FEAST — AUTH MODULE
//  auth.js
// ============================================================

const Auth = (() => {

  let currentTab  = 'signin';
  let currentUser = null;

  // ── Local Storage Helpers ────────────────────────────────
  function getUsers() {
    return JSON.parse(localStorage.getItem('sf_users') || '[]');
  }

  function saveUsers(users) {
    localStorage.setItem('sf_users', JSON.stringify(users));
  }

  function saveSession(user) {
    localStorage.setItem('sf_session', JSON.stringify(user));
    currentUser = user;
  }

  function clearSession() {
    localStorage.removeItem('sf_session');
    currentUser = null;
  }

  function getSession() {
    return JSON.parse(localStorage.getItem('sf_session') || 'null');
  }

  // ── UI Helpers ───────────────────────────────────────────
  function switchTab(tab) {
    currentTab = tab;
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
    document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
    document.getElementById('signin-form').style.display = tab === 'signin' ? 'block' : 'none';
    document.getElementById('signup-form').style.display = tab === 'signup' ? 'block' : 'none';
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showFieldError(input, msg) {
    input.style.borderColor = '#E53935';
    input.style.boxShadow   = '0 0 0 3px rgba(229,57,53,0.12)';
    let err = input.parentNode.querySelector('.field-error');
    if (!err) {
      err = document.createElement('p');
      err.className = 'field-error';
      err.style.cssText = 'font-size:12px;color:#E53935;margin-top:4px;';
      input.parentNode.appendChild(err);
    }
    err.textContent = msg;
  }

  function clearFieldError(input) {
    input.style.borderColor = '';
    input.style.boxShadow   = '';
    const err = input.parentNode.querySelector('.field-error');
    if (err) err.remove();
  }

  function updateProfileBtn(user) {
    const btn = document.querySelector('.profile-btn');
    if (!btn) return;
    if (user) {
      const initials = user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
      btn.textContent = initials;
      btn.title = user.name;
    } else {
      btn.textContent = 'SF';
      btn.title = 'My Account';
    }
  }

  // ── Sign In ──────────────────────────────────────────────
  async function doSignIn() {
    const emailEl = document.getElementById('signin-email');
    const passEl  = document.getElementById('signin-pass');
    let valid = true;

    clearFieldError(emailEl); clearFieldError(passEl);

    if (!emailEl.value.trim())              { showFieldError(emailEl, 'Email is required'); valid = false; }
    else if (!validateEmail(emailEl.value)) { showFieldError(emailEl, 'Enter a valid email'); valid = false; }
    if (!passEl.value)                      { showFieldError(passEl, 'Password is required'); valid = false; }
    else if (passEl.value.length < 6)       { showFieldError(passEl, 'Min 6 characters'); valid = false; }
    if (!valid) return;

    const btn = document.getElementById('signin-btn');
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing in...';
    btn.disabled  = true;

    await new Promise(r => setTimeout(r, 800));

    const users = getUsers();
    const user  = users.find(u => u.email === emailEl.value.trim().toLowerCase());

    if (!user) {
      btn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Sign In to Your Account';
      btn.disabled  = false;
      showFieldError(emailEl, 'No account found. Please sign up first!');
      return;
    }

    if (user.password !== passEl.value) {
      btn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Sign In to Your Account';
      btn.disabled  = false;
      showFieldError(passEl, 'Incorrect password');
      return;
    }

    saveSession(user);
    updateProfileBtn(user);
    hideAuthModal();
    App.showToast(`Welcome back, ${user.name.split(' ')[0]}! 🎉`, 'success');
    btn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Sign In to Your Account';
    btn.disabled  = false;
  }

  // ── Sign Up ──────────────────────────────────────────────
  async function doSignUp() {
    const nameEl  = document.getElementById('signup-name');
    const emailEl = document.getElementById('signup-email');
    const passEl  = document.getElementById('signup-pass');
    let valid = true;

    [nameEl, emailEl, passEl].forEach(clearFieldError);

    if (!nameEl.value.trim())               { showFieldError(nameEl, 'Name is required'); valid = false; }
    if (!emailEl.value.trim())              { showFieldError(emailEl, 'Email is required'); valid = false; }
    else if (!validateEmail(emailEl.value)) { showFieldError(emailEl, 'Enter a valid email'); valid = false; }
    if (!passEl.value || passEl.value.length < 6) { showFieldError(passEl, 'Min 6 characters'); valid = false; }
    if (!valid) return;

    const btn = document.getElementById('signup-btn');
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating account...';
    btn.disabled  = true;

    await new Promise(r => setTimeout(r, 800));

    const users  = getUsers();
    const exists = users.find(u => u.email === emailEl.value.trim().toLowerCase());

    if (exists) {
      btn.innerHTML = 'Create My Account';
      btn.disabled  = false;
      showFieldError(emailEl, 'Account already exists. Please sign in!');
      return;
    }

    const newUser = {
      id:       Date.now(),
      name:     nameEl.value.trim(),
      email:    emailEl.value.trim().toLowerCase(),
      password: passEl.value,
      joined:   new Date().toLocaleDateString('en-IN', { day:'numeric', month:'long', year:'numeric' })
    };

    users.push(newUser);
    saveUsers(users);
    saveSession(newUser);
    updateProfileBtn(newUser);
    hideAuthModal();
    App.showToast(`Welcome to Saffron Feast, ${newUser.name.split(' ')[0]}! 🎉`, 'success');
    btn.innerHTML = 'Create My Account';
    btn.disabled  = false;
  }

  // ── Google Sign In (mock) ────────────────────────────────
  async function doGoogleSignIn() {
    App.showToast('Redirecting to Google...', 'info');
    await new Promise(r => setTimeout(r, 800));

    const mockUser = {
      id:     Date.now(),
      name:   'Google User',
      email:  'googleuser@gmail.com',
      joined: new Date().toLocaleDateString('en-IN', { day:'numeric', month:'long', year:'numeric' })
    };

    saveSession(mockUser);
    updateProfileBtn(mockUser);
    hideAuthModal();
    App.showToast('Signed in with Google! 🎉', 'success');
  }

  // ── Show / Hide Auth Modal ───────────────────────────────
  function hideAuthModal() {
    const overlay = document.getElementById('auth-overlay');
    overlay.classList.add('hide');
    setTimeout(() => overlay.style.display = 'none', 400);
  }

  function showAuthModal(tab = 'signin') {
    switchTab(tab);
    const overlay = document.getElementById('auth-overlay');
    overlay.style.display = 'flex';
    setTimeout(() => overlay.classList.remove('hide'), 10);
  }

  // ── Render Bookings ──────────────────────────────────────
  function renderBookings() {
    const bookings = JSON.parse(localStorage.getItem('sf_bookings') || '[]');
    const container = document.getElementById('bookings-content');
    if (!container) return;

    if (bookings.length === 0) {
      container.innerHTML = `
        <div style="text-align:center;color:var(--text3);padding:16px 0;">
          <div style="font-size:48px;margin-bottom:12px;">📅</div>
          <p style="font-weight:600;margin-bottom:6px;">No bookings yet</p>
          <p style="font-size:13px;margin-bottom:20px;">Your confirmed bookings will appear here</p>
          <button id="go-book-btn" style="padding:11px 24px;background:#e07822;border:none;border-radius:10px;color:#fff;font-weight:600;cursor:pointer;">Book Now</button>
        </div>`;
      document.getElementById('go-book-btn')?.addEventListener('click', () => {
        closeProfile();
        App.showPage('booking');
      });
      return;
    }

    container.innerHTML = bookings.map(b => `
      <div style="background:var(--bg2);border-radius:10px;padding:14px 16px;margin-bottom:10px;border:1px solid var(--border);">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px;">
          <span style="font-weight:700;color:#e07822;font-size:13px;">${b.ref}</span>
          <span style="font-size:11px;padding:3px 10px;border-radius:20px;background:rgba(232,93,4,0.1);color:#e07822;font-weight:600;">${b.status}</span>
        </div>
        <p style="font-weight:600;font-size:14px;margin:0 0 4px;">${b.event} Catering</p>
        <p style="font-size:12px;color:var(--text3);margin:0 0 2px;">📅 ${b.date} &nbsp;·&nbsp; 👥 ${b.guests} guests</p>
        <p style="font-size:12px;color:var(--text3);margin:0 0 2px;">📍 ${b.venue}</p>
        <p style="font-size:12px;color:var(--text3);margin:0;">💳 ${b.payment} &nbsp;·&nbsp; Booked ${b.bookedAt}</p>
      </div>
    `).join('');
  }

  // ── Profile Sidebar ──────────────────────────────────────
  function showProfile() {
    if (!currentUser) {
      showAuthModal('signin');
      return;
    }

    document.getElementById('profile-sidebar')?.remove();

    const initials = currentUser.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

    const sidebar = document.createElement('div');
    sidebar.id = 'profile-sidebar';
    sidebar.style.cssText = `
      position:fixed; top:0; right:0; width:320px; height:100vh;
      background:var(--card); box-shadow:-8px 0 40px rgba(0,0,0,0.15);
      z-index:8000; display:flex; flex-direction:column;
      transform:translateX(100%); transition:transform 0.3s ease;
      border-left:1px solid var(--border); overflow:hidden;
    `;

    sidebar.innerHTML = `
      <!-- Header -->
      <div style="background:linear-gradient(135deg,#1a1a1a,#e07822);padding:28px 24px;color:#fff;position:relative;flex-shrink:0;">
        <button id="profile-close" style="position:absolute;top:14px;right:14px;background:rgba(255,255,255,0.15);border:none;color:#fff;width:30px;height:30px;border-radius:50%;cursor:pointer;font-size:15px;display:flex;align-items:center;justify-content:center;">✕</button>
        <div style="width:56px;height:56px;border-radius:50%;background:rgba(255,255,255,0.2);display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:700;margin-bottom:12px;border:2px solid rgba(255,255,255,0.4);">${initials}</div>
        <div style="font-weight:700;font-size:17px;margin-bottom:3px;">${currentUser.name}</div>
        <div style="font-size:13px;opacity:0.8;">${currentUser.email}</div>
        <div style="font-size:11px;opacity:0.55;margin-top:3px;">Member since ${currentUser.joined}</div>
      </div>

      <!-- Main Menu -->
      <div id="profile-main" style="flex:1;overflow-y:auto;padding:12px;">
        <p style="font-size:11px;font-weight:700;color:var(--text3);letter-spacing:1px;text-transform:uppercase;padding:8px 12px 6px;">My Account</p>
        <div class="pmenu-item" id="pm-edit"><i class="fas fa-user-edit" style="width:20px;color:#e07822;"></i><span>Edit Profile</span><i class="fas fa-chevron-right" style="margin-left:auto;font-size:11px;opacity:0.4;"></i></div>
        <div class="pmenu-item" id="pm-bookings"><i class="fas fa-calendar-check" style="width:20px;color:#e07822;"></i><span>My Bookings</span><i class="fas fa-chevron-right" style="margin-left:auto;font-size:11px;opacity:0.4;"></i></div>
        <div class="pmenu-item" id="pm-orders"><i class="fas fa-shopping-bag" style="width:20px;color:#e07822;"></i><span>Order History</span><i class="fas fa-chevron-right" style="margin-left:auto;font-size:11px;opacity:0.4;"></i></div>

        <p style="font-size:11px;font-weight:700;color:var(--text3);letter-spacing:1px;text-transform:uppercase;padding:8px 12px 6px;margin-top:8px;">Support</p>
        <div class="pmenu-item" id="pm-contact"><i class="fas fa-headset" style="width:20px;color:#e07822;"></i><span>Contact Us</span></div>
        <a href="https://wa.me/919876543210" target="_blank" style="text-decoration:none;">
          <div class="pmenu-item"><i class="fab fa-whatsapp" style="width:20px;color:#25D366;"></i><span>WhatsApp Support</span></div>
        </a>

        <div style="padding:12px;">
          <button id="pm-logout" style="width:100%;padding:12px;background:rgba(229,57,53,0.08);border:1.5px solid rgba(229,57,53,0.3);border-radius:10px;color:#E53935;font-weight:600;font-size:14px;cursor:pointer;">
            <i class="fas fa-sign-out-alt" style="margin-right:8px;"></i>Sign Out
          </button>
        </div>
      </div>

      <!-- Edit Profile Panel -->
      <div id="profile-edit-panel" style="display:none;position:absolute;top:0;left:0;width:100%;height:100%;background:var(--card);z-index:2;overflow-y:auto;">
        <div style="padding:18px 20px;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:12px;position:sticky;top:0;background:var(--card);z-index:1;">
          <button id="edit-back" style="background:none;border:none;font-size:20px;cursor:pointer;color:var(--text);">←</button>
          <h3 style="margin:0;font-size:17px;">Edit Profile</h3>
        </div>
        <div style="padding:20px;">
          <div style="margin-bottom:14px;">
            <label style="font-size:13px;font-weight:600;color:var(--text2);display:block;margin-bottom:6px;">Full Name</label>
            <input id="edit-name" type="text" value="${currentUser.name}" style="width:100%;padding:10px 14px;border:1.5px solid var(--border2);border-radius:10px;background:var(--bg2);color:var(--text);font-size:14px;box-sizing:border-box;">
          </div>
          <div style="margin-bottom:14px;">
            <label style="font-size:13px;font-weight:600;color:var(--text2);display:block;margin-bottom:6px;">Email</label>
            <input id="edit-email" type="email" value="${currentUser.email}" style="width:100%;padding:10px 14px;border:1.5px solid var(--border2);border-radius:10px;background:var(--bg2);color:var(--text);font-size:14px;box-sizing:border-box;">
          </div>
          <div style="margin-bottom:20px;">
            <label style="font-size:13px;font-weight:600;color:var(--text2);display:block;margin-bottom:6px;">New Password <span style="font-weight:400;opacity:0.6;">(leave blank to keep current)</span></label>
            <input id="edit-pass" type="password" placeholder="New password" style="width:100%;padding:10px 14px;border:1.5px solid var(--border2);border-radius:10px;background:var(--bg2);color:var(--text);font-size:14px;box-sizing:border-box;">
          </div>
          <button id="edit-save" style="width:100%;padding:13px;background:#e07822;border:none;border-radius:10px;color:#fff;font-weight:700;font-size:15px;cursor:pointer;">Save Changes</button>
        </div>
      </div>

      <!-- My Bookings Panel -->
      <div id="profile-bookings-panel" style="display:none;position:absolute;top:0;left:0;width:100%;height:100%;background:var(--card);z-index:2;overflow-y:auto;">
        <div style="padding:18px 20px;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:12px;position:sticky;top:0;background:var(--card);z-index:1;">
          <button id="bookings-back" style="background:none;border:none;font-size:20px;cursor:pointer;color:var(--text);">←</button>
          <h3 style="margin:0;font-size:17px;">My Bookings</h3>
        </div>
        <div id="bookings-content" style="padding:16px;"></div>
      </div>
    `;

    document.body.appendChild(sidebar);
    setTimeout(() => sidebar.style.transform = 'translateX(0)', 10);

    // Inject menu item styles
    const style = document.createElement('style');
    style.id = 'pmenu-style';
    style.textContent = `.pmenu-item{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:10px;cursor:pointer;font-size:14px;font-weight:500;color:var(--text);transition:background 0.15s;margin-bottom:2px;}.pmenu-item:hover{background:var(--bg2);}`;
    document.head.appendChild(style);

    // ── Event Listeners ──
    document.getElementById('profile-close').addEventListener('click', closeProfile);

    document.addEventListener('click', outsideProfileClick);

    // Edit profile
    document.getElementById('pm-edit').addEventListener('click', () => {
      document.getElementById('profile-edit-panel').style.display = 'block';
    });
    document.getElementById('edit-back').addEventListener('click', () => {
      document.getElementById('profile-edit-panel').style.display = 'none';
    });
    document.getElementById('edit-save').addEventListener('click', () => {
      const newName  = document.getElementById('edit-name').value.trim();
      const newEmail = document.getElementById('edit-email').value.trim();
      const newPass  = document.getElementById('edit-pass').value;

      if (!newName || !newEmail) { App.showToast('Name and email required', 'error'); return; }

      const users = getUsers();
      const idx   = users.findIndex(u => u.id === currentUser.id);
      if (idx !== -1) {
        users[idx].name  = newName;
        users[idx].email = newEmail;
        if (newPass && newPass.length >= 6) users[idx].password = newPass;
        saveUsers(users);
        saveSession(users[idx]);
        updateProfileBtn(users[idx]);
        App.showToast('Profile updated! ✅', 'success');
        closeProfile();
      }
    });

    // My Bookings
    document.getElementById('pm-bookings').addEventListener('click', () => {
      document.getElementById('profile-bookings-panel').style.display = 'block';
      renderBookings();
    });
    document.getElementById('pm-orders').addEventListener('click', () => {
      document.getElementById('profile-bookings-panel').style.display = 'block';
      renderBookings();
    });
    document.getElementById('bookings-back').addEventListener('click', () => {
      document.getElementById('profile-bookings-panel').style.display = 'none';
    });

    // Contact
    document.getElementById('pm-contact').addEventListener('click', () => {
      closeProfile();
      App.showPage('contact');
    });

    // Logout
    document.getElementById('pm-logout').addEventListener('click', () => {
      clearSession();
      updateProfileBtn(null);
      closeProfile();
      App.showToast('Signed out successfully 👋', 'info');
    });
  }

  function closeProfile() {
    const sidebar = document.getElementById('profile-sidebar');
    if (!sidebar) return;
    document.removeEventListener('click', outsideProfileClick);
    document.getElementById('pmenu-style')?.remove();
    sidebar.style.transform = 'translateX(100%)';
    setTimeout(() => sidebar.remove(), 300);
  }

  function outsideProfileClick(e) {
    const sidebar = document.getElementById('profile-sidebar');
    const proBtn  = document.querySelector('.profile-btn');
    if (sidebar && !sidebar.contains(e.target) && !proBtn?.contains(e.target)) {
      closeProfile();
    }
  }

  // ── Init ─────────────────────────────────────────────────
  function init() {
    document.querySelectorAll('.auth-tab').forEach(tab => {
      tab.addEventListener('click', () => switchTab(tab.dataset.tab));
    });

    document.getElementById('signin-btn').addEventListener('click', doSignIn);
    document.getElementById('signup-btn').addEventListener('click', doSignUp);

    document.querySelectorAll('.btn-google').forEach(btn => {
      btn.addEventListener('click', doGoogleSignIn);
    });

    document.querySelectorAll('.auth-card input').forEach(input => {
      input.addEventListener('input', () => clearFieldError(input));
    });

    document.querySelector('.profile-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      showProfile();
    });

    // ✅ Restore session on page load
    const session = getSession();
    if (session) {
      currentUser = session;
      updateProfileBtn(session);
      const overlay = document.getElementById('auth-overlay');
      if (overlay) { overlay.classList.add('hide'); overlay.style.display = 'none'; }
    }
  }

  return { init, switchTab, showAuthModal, hideAuthModal, showProfile, closeProfile };
})();