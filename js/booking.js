// ============================================================
//  SAFFRON FEAST — BOOKING MODULE
//  js/booking.js
// ============================================================

const Booking = (() => {

  let selectedEvent   = 'Wedding';
  let selectedPayment = null;

  const paymentDetails = {
    upi: {
      icon: '📱',
      title: 'UPI / Google Pay',
      sub: 'Instant transfer — zero charges',
      body: `
        <div style="text-align:center;margin-bottom:16px;">
          <div style="font-size:48px;margin-bottom:8px;">📲</div>
          <p style="font-weight:600;font-size:16px;margin:0;">UPI ID</p>
          <p style="font-size:20px;font-weight:700;color:#e07822;margin:8px 0;">saffronfeast@okaxis</p>
          <p style="color:#888;font-size:13px;">Scan or copy UPI ID to pay via GPay, PhonePe, Paytm</p>
        </div>
        <div style="background:#fff7f0;border-radius:10px;padding:14px 16px;font-size:13px;color:#555;line-height:1.7;margin-bottom:16px;">
          ✅ Instant confirmation after payment<br>
          ✅ Share screenshot on WhatsApp to confirm booking<br>
          ✅ No transaction charges
        </div>
        <button onclick="Booking.confirmPayment('UPI / GPay')"
          style="width:100%;padding:13px;background:#e07822;border:none;border-radius:10px;color:#fff;font-weight:700;font-size:15px;cursor:pointer;">
          ✅ I have Paid — Confirm Booking
        </button>`
    },
    bank: {
      icon: '🏦',
      title: 'Bank Transfer / NEFT',
      sub: 'Direct bank transfer',
      body: `
        <div style="background:#f9f9f9;border-radius:10px;padding:16px;margin-bottom:14px;">
          <table style="width:100%;font-size:14px;border-collapse:collapse;">
            <tr><td style="color:#888;padding:6px 0;width:45%;">Account Name</td><td style="font-weight:600;">Saffron Feast Catering</td></tr>
            <tr><td style="color:#888;padding:6px 0;">Account No.</td><td style="font-weight:600;">1234 5678 9012</td></tr>
            <tr><td style="color:#888;padding:6px 0;">IFSC Code</td><td style="font-weight:600;">HDFC0001234</td></tr>
            <tr><td style="color:#888;padding:6px 0;">Bank</td><td style="font-weight:600;">HDFC Bank, Indiranagar</td></tr>
          </table>
        </div>
        <div style="background:#fff7f0;border-radius:10px;padding:14px 16px;font-size:13px;color:#555;line-height:1.7;margin-bottom:16px;">
          ✅ Transfer & share receipt on WhatsApp<br>
          ✅ Booking confirmed within 1 hour
        </div>
        <button onclick="Booking.confirmPayment('Bank Transfer')"
          style="width:100%;padding:13px;background:#e07822;border:none;border-radius:10px;color:#fff;font-weight:700;font-size:15px;cursor:pointer;">
          ✅ I have Transferred — Confirm Booking
        </button>`
    },
    cash: {
      icon: '💵',
      title: 'Cash Payment',
      sub: 'Pay at our office or on event day',
      body: `
        <div style="text-align:center;margin-bottom:16px;">
          <div style="font-size:48px;margin-bottom:8px;">🏢</div>
          <p style="font-weight:600;font-size:15px;margin:0;">Visit Our Office</p>
          <p style="color:#888;font-size:13px;margin-top:6px;">42 MG Road, Indiranagar<br>Bengaluru, Karnataka 560038</p>
        </div>
        <div style="background:#fff7f0;border-radius:10px;padding:14px 16px;font-size:13px;color:#555;line-height:1.7;margin-bottom:16px;">
          ✅ Pay advance at office to confirm booking<br>
          ✅ Balance payable on event day<br>
          ✅ Official receipt provided
        </div>
        <button onclick="Booking.confirmPayment('Cash')"
          style="width:100%;padding:13px;background:#e07822;border:none;border-radius:10px;color:#fff;font-weight:700;font-size:15px;cursor:pointer;">
          ✅ Confirm — I will Pay at Office
        </button>`
    },
    card: {
      icon: '💳',
      title: 'Credit / Debit Card',
      sub: 'Visa, Mastercard, RuPay accepted',
      body: `
        <div style="margin-bottom:14px;">
          <label style="font-size:13px;font-weight:600;color:#888;display:block;margin-bottom:6px;">Card Number</label>
          <input type="text" id="card-number" placeholder="1234 5678 9012 3456" maxlength="19"
            oninput="this.value=this.value.replace(/[^0-9]/g,'').replace(/(.{4})/g,'$1 ').trim()"
            style="width:100%;padding:11px 14px;border:1.5px solid #e0e0e0;border-radius:10px;font-size:15px;box-sizing:border-box;font-family:monospace;">
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:14px;">
          <div>
            <label style="font-size:13px;font-weight:600;color:#888;display:block;margin-bottom:6px;">Expiry Date</label>
            <input type="text" id="card-expiry" placeholder="MM / YY" maxlength="7"
              oninput="this.value=this.value.replace(/[^0-9]/g,'').replace(/^(.{2})(.+)/,'$1 / $2')"
              style="width:100%;padding:11px 14px;border:1.5px solid #e0e0e0;border-radius:10px;font-size:15px;box-sizing:border-box;">
          </div>
          <div>
            <label style="font-size:13px;font-weight:600;color:#888;display:block;margin-bottom:6px;">CVV</label>
            <input type="password" id="card-cvv" placeholder="•••" maxlength="3"
              style="width:100%;padding:11px 14px;border:1.5px solid #e0e0e0;border-radius:10px;font-size:15px;box-sizing:border-box;">
          </div>
        </div>
        <div style="margin-bottom:14px;">
          <label style="font-size:13px;font-weight:600;color:#888;display:block;margin-bottom:6px;">Name on Card</label>
          <input type="text" id="card-name" placeholder="Your full name"
            style="width:100%;padding:11px 14px;border:1.5px solid #e0e0e0;border-radius:10px;font-size:15px;box-sizing:border-box;">
        </div>
        <div style="background:#fff7f0;border-radius:10px;padding:12px 14px;font-size:12px;color:#888;margin-bottom:14px;">
          🔒 100% secure & encrypted payment
        </div>
        <button onclick="Booking.confirmCardPayment()"
          style="width:100%;padding:13px;background:#e07822;border:none;border-radius:10px;color:#fff;font-weight:700;font-size:15px;cursor:pointer;">
          💳 Confirm Card Payment
        </button>`
    },
    phonepe: {
      icon: '📱',
      title: 'PhonePe',
      sub: 'Pay via PhonePe wallet or UPI',
      body: `
        <div style="text-align:center;margin-bottom:16px;">
          <div style="font-size:48px;margin-bottom:8px;">📱</div>
          <p style="font-weight:600;font-size:16px;margin:0;">PhonePe Number</p>
          <p style="font-size:20px;font-weight:700;color:#e07822;margin:8px 0;">+91 98765 43210</p>
          <p style="color:#888;font-size:13px;">Send payment to this number on PhonePe</p>
        </div>
        <div style="background:#fff7f0;border-radius:10px;padding:14px 16px;font-size:13px;color:#555;line-height:1.7;margin-bottom:16px;">
          ✅ Instant transfer confirmation<br>
          ✅ Share screenshot on WhatsApp<br>
          ✅ No extra charges
        </div>
        <button onclick="Booking.confirmPayment('PhonePe')"
          style="width:100%;padding:13px;background:#e07822;border:none;border-radius:10px;color:#fff;font-weight:700;font-size:15px;cursor:pointer;">
          ✅ I have Paid — Confirm Booking
        </button>`
    }
  };

  function openPaymentModal(method) {
    const data = paymentDetails[method];
    if (!data) return;
    document.getElementById('pay-modal-icon').textContent       = data.icon;
    document.getElementById('pay-modal-title-text').textContent = data.title;
    document.getElementById('pay-modal-sub').textContent        = data.sub;
    document.getElementById('pay-modal-body').innerHTML         = data.body;
    const overlay = document.getElementById('payment-modal-overlay');
    if (overlay) overlay.style.display = 'flex';
  }

  function closePaymentModal() {
    const overlay = document.getElementById('payment-modal-overlay');
    if (overlay) overlay.style.display = 'none';
  }

  function confirmPayment(methodName) {
    closePaymentModal();
    App.showToast(`${methodName} selected ✅`, 'success');
  }

  function confirmCardPayment() {
    const number = document.getElementById('card-number')?.value.replace(/\s/g, '');
    const expiry = document.getElementById('card-expiry')?.value;
    const cvv    = document.getElementById('card-cvv')?.value;
    const name   = document.getElementById('card-name')?.value.trim();

    if (!number || number.length < 16) { App.showToast('Enter a valid 16-digit card number', 'error'); return; }
    if (!expiry || expiry.length < 4)  { App.showToast('Enter a valid expiry date', 'error'); return; }
    if (!cvv || cvv.length < 3)        { App.showToast('Enter a valid CVV', 'error'); return; }
    if (!name)                         { App.showToast('Enter name on card', 'error'); return; }

    closePaymentModal();
    App.showToast('Card details saved ✅', 'success');
  }

  function selectEventType(el) {
    document.querySelectorAll('.event-type').forEach(e => e.classList.remove('selected'));
    el.classList.add('selected');
    selectedEvent = el.dataset.event;
  }

  function selectPayment(el) {
    document.querySelectorAll('.payment-tag').forEach(e => e.classList.remove('selected'));
    el.classList.add('selected');
    selectedPayment = el.dataset.method;
    const err = document.getElementById('payment-error');
    if (err) err.style.display = 'none';
    openPaymentModal(selectedPayment);
  }

  function validate() {
    const name   = document.getElementById('b-name');
    const phone  = document.getElementById('b-phone');
    const date   = document.getElementById('b-date');
    const guests = document.getElementById('b-guests');
    let valid = true;

    [name, phone, date, guests].forEach(f => { f.style.borderColor = ''; f.style.boxShadow = ''; });

    if (!name.value.trim())   { name.style.borderColor = '#E53935'; name.style.boxShadow = '0 0 0 3px rgba(229,57,53,0.12)'; valid = false; }
    if (!phone.value.trim() || phone.value.length < 10) { phone.style.borderColor = '#E53935'; phone.style.boxShadow = '0 0 0 3px rgba(229,57,53,0.12)'; valid = false; }
    if (!date.value)          { date.style.borderColor = '#E53935'; date.style.boxShadow = '0 0 0 3px rgba(229,57,53,0.12)'; valid = false; }
    if (!guests.value || parseInt(guests.value) < 1) { guests.style.borderColor = '#E53935'; guests.style.boxShadow = '0 0 0 3px rgba(229,57,53,0.12)'; valid = false; }

    if (!selectedPayment) {
      const err = document.getElementById('payment-error');
      if (err) { err.style.display = 'block'; err.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
      valid = false;
    }
    return valid;
  }

  async function submit() {
    if (!validate()) { App.showToast('Please fill in all required fields', 'error'); return; }

    const btn = document.getElementById('booking-submit-btn');
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.disabled  = true;

    await new Promise(r => setTimeout(r, 1600));

    const refNum = Math.floor(1000 + Math.random() * 9000);
    const refStr = `SF-2025-${refNum}`;

    document.getElementById('event-type-display').textContent = selectedEvent;
    document.getElementById('booking-ref').textContent        = refNum;

    // ✅ Save booking to localStorage
    const bookingData = {
      ref:      refStr,
      event:    selectedEvent,
      name:     document.getElementById('b-name').value,
      phone:    document.getElementById('b-phone').value,
      date:     document.getElementById('b-date').value,
      guests:   document.getElementById('b-guests').value,
      venue:    document.getElementById('b-venue').value || 'Not specified',
      payment:  selectedPayment,
      status:   'Pending Confirmation',
      bookedAt: new Date().toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' })
    };

    const existing = JSON.parse(localStorage.getItem('sf_bookings') || '[]');
    existing.unshift(bookingData);
    localStorage.setItem('sf_bookings', JSON.stringify(existing));

    document.getElementById('booking-form-wrap').style.display = 'none';
    document.getElementById('success-panel').classList.add('show');
  }

  function reset() {
    document.getElementById('success-panel').classList.remove('show');
    document.getElementById('booking-form-wrap').style.display = 'block';

    ['b-name','b-phone','b-date','b-guests','b-venue','b-meal','b-requests'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
    ['b-name','b-phone','b-date','b-guests'].forEach(id => {
      const el = document.getElementById(id);
      if (el) { el.style.borderColor = ''; el.style.boxShadow = ''; }
    });

    document.querySelectorAll('.event-type').forEach(e => e.classList.remove('selected'));
    document.querySelector('.event-type[data-event="Wedding"]')?.classList.add('selected');
    selectedEvent = 'Wedding';

    document.querySelectorAll('.payment-tag').forEach(e => e.classList.remove('selected'));
    selectedPayment = null;
    const err = document.getElementById('payment-error');
    if (err) err.style.display = 'none';

    const btn = document.getElementById('booking-submit-btn');
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Booking Request';
    btn.disabled  = false;
  }

  function init() {
    const check = setInterval(() => {
      if (!document.querySelector('.payment-tag')) return;
      clearInterval(check);

      document.querySelectorAll('.event-type').forEach(el => el.addEventListener('click', () => selectEventType(el)));
      document.querySelectorAll('.payment-tag').forEach(el => el.addEventListener('click', () => selectPayment(el)));

      document.getElementById('booking-submit-btn')?.addEventListener('click', submit);
      document.getElementById('booking-reset-btn')?.addEventListener('click', reset);
      document.getElementById('pay-modal-close-btn')?.addEventListener('click', closePaymentModal);

      document.getElementById('payment-modal-overlay')?.addEventListener('click', (e) => {
        if (e.target === document.getElementById('payment-modal-overlay')) closePaymentModal();
      });
    }, 50);
  }

  return { init, submit, reset, selectEventType, selectPayment, confirmPayment, confirmCardPayment };

})();