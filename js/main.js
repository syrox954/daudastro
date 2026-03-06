// ===== INTERSECTION OBSERVER (fade-in animations) =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ===== HAMBURGER MENU =====
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('open');
  });

  // Close on link click
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
    });
  });
}

// ===== NAVBAR SCROLL =====
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.style.padding = '0.8rem 5%';
    nav.style.background = 'rgba(11,11,15,0.95)';
  } else {
    nav.style.padding = '';
    nav.style.background = '';
  }
});

// ===== FAQ ACCORDION =====
document.querySelectorAll('.faq-question').forEach(question => {
  question.addEventListener('click', () => {
    const item = question.parentElement;
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

// ===== ADD TO CART =====
let cartCount = 0;
const notification = document.getElementById('cart-notification');
const cartCounter = document.querySelector('.cart-count');

document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', () => {
    cartCount++;
    if (cartCounter) {
      cartCounter.style.display = 'flex';
      cartCounter.textContent = cartCount;
    }

    // Show notification
    if (notification) {
      notification.classList.add('show');
      setTimeout(() => notification.classList.remove('show'), 3000);
    }

    // Button feedback
    const original = btn.textContent;
    btn.textContent = '✓ Ajouté au panier';
    btn.style.background = '#2A6A3A';
    btn.style.borderColor = '#2A6A3A';
    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = '';
      btn.style.borderColor = '';
    }, 2000);
  });
});

// ===== SMOOTH PARALLAX =====
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    heroBg.style.transform = `translateY(${scrollY * 0.3}px)`;
  }
});

// ===== STAGGER FADE IN =====
window.addEventListener('load', () => {
  const staggerItems = document.querySelectorAll('.stagger-item');
  staggerItems.forEach((item, i) => {
    setTimeout(() => {
      item.style.opacity = '1';
      item.style.transform = 'translateY(0)';
    }, i * 150);
  });
});

// ===== CURSOR TRAIL EFFECT =====
let mouseX = 0, mouseY = 0;
const cursor = document.createElement('div');
cursor.style.cssText = `
  position: fixed;
  width: 8px; height: 8px;
  background: rgba(106,90,205,0.8);
  border-radius: 50%;
  pointer-events: none;
  z-index: 9999;
  transition: all 0.1s ease;
  transform: translate(-50%, -50%);
`;
document.body.appendChild(cursor);

const cursorOuter = document.createElement('div');
cursorOuter.style.cssText = `
  position: fixed;
  width: 32px; height: 32px;
  border: 1px solid rgba(106,90,205,0.4);
  border-radius: 50%;
  pointer-events: none;
  z-index: 9999;
  transition: all 0.15s ease;
  transform: translate(-50%, -50%);
`;
document.body.appendChild(cursorOuter);

document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
  cursorOuter.style.left = e.clientX + 'px';
  cursorOuter.style.top = e.clientY + 'px';
});

document.querySelectorAll('a, button, .btn-primary, .btn-secondary, .faq-question').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorOuter.style.width = '50px';
    cursorOuter.style.height = '50px';
    cursorOuter.style.borderColor = 'rgba(106,90,205,0.8)';
  });
  el.addEventListener('mouseleave', () => {
    cursorOuter.style.width = '32px';
    cursorOuter.style.height = '32px';
    cursorOuter.style.borderColor = 'rgba(106,90,205,0.4)';
  });
});
