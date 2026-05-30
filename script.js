// ===================== FILTER MENU =====================
function filterMenu(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.menu-card').forEach(card => {
    if (cat === 'all' || card.dataset.cat === cat) {
      card.classList.add('visible');
    } else {
      card.classList.remove('visible');
    }
  });
}

// ===================== CART TOAST =====================
function addToCart(name) {
  showToast(`✓ تم إضافة ${name} للسلة`, 2500);
}

// ===================== RESERVATION =====================
function handleReservation() {
  showToast('🎉 تم تأكيد حجزك! سنتواصل معك قريباً', 3000);
}

// ===================== TOAST HELPER =====================
function showToast(message, duration) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

// ===================== SCROLL REVEAL =====================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ===================== NAV SCROLL EFFECT =====================
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (window.scrollY > 50) {
    nav.style.background = 'rgba(10,10,10,0.98)';
  } else {
    nav.style.background = 'linear-gradient(180deg, rgba(10,10,10,0.95) 0%, transparent 100%)';
  }
});