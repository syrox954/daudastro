/* ===== CRO SCRIPTS ===== */

// ---- COUNTDOWN TIMER (24h rolling) ----
function initCountdown() {
  const KEY = 'av_countdown_end';
  let end = localStorage.getItem(KEY);
  if (!end || Date.now() > +end) {
    end = Date.now() + 23 * 3600000 + Math.random() * 3600000;
    localStorage.setItem(KEY, end);
  }
  function tick() {
    const diff = +end - Date.now();
    if (diff <= 0) { localStorage.removeItem(KEY); initCountdown(); return; }
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const pad = n => String(n).padStart(2,'0');
    document.querySelectorAll('.cd-h').forEach(el => el.textContent = pad(h));
    document.querySelectorAll('.cd-m').forEach(el => el.textContent = pad(m));
    document.querySelectorAll('.cd-s').forEach(el => el.textContent = pad(s));
  }
  tick(); setInterval(tick, 1000);
}

// ---- SOCIAL PROOF TOASTS ----
const buyers = [
  {name:'Sophie M.', city:'Paris', emoji:'👩', time:'il y a 3 min'},
  {name:'Thomas R.', city:'Lyon', emoji:'👨', time:'il y a 7 min'},
  {name:'Lucie B.', city:'Bordeaux', emoji:'👩‍🦱', time:'il y a 12 min'},
  {name:'Marc D.', city:'Toulouse', emoji:'🧔', time:'il y a 18 min'},
  {name:'Nathalie K.', city:'Nantes', emoji:'👩‍💼', time:'il y a 22 min'},
  {name:'Pierre V.', city:'Marseille', emoji:'👨‍🦳', time:'il y a 31 min'},
];
let toastIdx = 0;
function showToast() {
  const b = buyers[toastIdx % buyers.length]; toastIdx++;
  const toast = document.getElementById('sp-toast');
  if (!toast) return;
  toast.querySelector('.sp-avatar').textContent = b.emoji;
  toast.querySelector('.sp-name').textContent = b.name + ' (' + b.city + ')';
  toast.querySelector('.sp-time').textContent = '✓ A commandé le Dobson 203/1200 — ' + b.time;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}
setTimeout(() => { showToast(); setInterval(showToast, 18000); }, 5000);

// ---- STICKY BUY BAR ----
function initStickyBar() {
  const bar = document.getElementById('sticky-buy-bar');
  if (!bar) return;
  const trigger = document.querySelector('.product-actions');
  if (!trigger) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      bar.classList.toggle('visible', !e.isIntersecting);
    });
  }, {threshold: 0});
  obs.observe(trigger);
  bar.querySelector('.sticky-btn').addEventListener('click', () => {
    const mainBtn = document.querySelector('.add-to-cart');
    if (mainBtn) mainBtn.click();
  });
}

// ---- EXIT INTENT ----
function initExitIntent() {
  const popup = document.getElementById('exit-popup');
  if (!popup) return;
  if (sessionStorage.getItem('av_exit_shown')) return;
  let triggered = false;
  document.addEventListener('mouseleave', (e) => {
    if (e.clientY < 10 && !triggered) {
      triggered = true;
      sessionStorage.setItem('av_exit_shown', '1');
      popup.classList.add('show');
    }
  });
  popup.querySelector('.exit-popup-close').addEventListener('click', () => popup.classList.remove('show'));
  popup.addEventListener('click', e => { if (e.target === popup) popup.classList.remove('show'); });
  // Copy coupon
  popup.querySelector('.coupon-code').addEventListener('click', function() {
    navigator.clipboard.writeText('COSMOS50').catch(()=>{});
    this.textContent = '✓ Copié !';
    setTimeout(() => this.textContent = 'COSMOS50', 2000);
  });
}

// ---- STOCK COUNTER (random 7-14) ----
function initStock() {
  const els = document.querySelectorAll('.stock-count');
  const count = 7 + Math.floor(Math.random() * 8);
  els.forEach(el => el.textContent = count);
}

// ---- LIVE VISITORS ----
function initVisitors() {
  const els = document.querySelectorAll('.live-visitors');
  const count = 18 + Math.floor(Math.random() * 30);
  els.forEach(el => el.textContent = count);
}

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  initCountdown();
  initStickyBar();
  initExitIntent();
  initStock();
  initVisitors();
});
