// =============================================
// LOADER
// =============================================
const loader = document.getElementById('loader');
const loaderFill = document.getElementById('loader-fill');
const loaderText = document.getElementById('loader-text');

const loadSteps = [
  { pct: 20, txt: 'Carregando módulos de IA...' },
  { pct: 45, txt: 'Inicializando agentes...' },
  { pct: 70, txt: 'Conectando sistemas...' },
  { pct: 90, txt: 'Preparando interface...' },
  { pct: 100, txt: 'Sistema pronto.' },
];

let step = 0;
const loaderInterval = setInterval(() => {
  if (step < loadSteps.length) {
    loaderFill.style.width = loadSteps[step].pct + '%';
    loaderText.textContent = loadSteps[step].txt;
    step++;
  } else {
    clearInterval(loaderInterval);
    setTimeout(() => loader.classList.add('hidden'), 400);
  }
}, 350);

// =============================================
// MATRIX RAIN
// =============================================
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const chars = 'ATLAS01アイABCDEF0123456789ΩΨΔ∑∞⌘';
const fontSize = 14;
let cols = Math.floor(canvas.width / fontSize);
let drops = Array(cols).fill(1);

function drawMatrix() {
  ctx.fillStyle = 'rgba(2,2,9,0.05)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#00f5ff';
  ctx.font = fontSize + 'px monospace';

  for (let i = 0; i < drops.length; i++) {
    const char = chars[Math.floor(Math.random() * chars.length)];
    ctx.fillText(char, i * fontSize, drops[i] * fontSize);
    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i]++;
  }
}

setInterval(drawMatrix, 60);

// =============================================
// PARTICLES
// =============================================
const particlesContainer = document.getElementById('particles-container');

function createParticle() {
  const p = document.createElement('div');
  p.className = 'particle';
  p.style.left = Math.random() * 100 + 'vw';
  p.style.animationDuration = (Math.random() * 10 + 8) + 's';
  p.style.animationDelay = (Math.random() * 5) + 's';
  p.style.width = p.style.height = (Math.random() * 3 + 1) + 'px';
  p.style.opacity = Math.random() * 0.5;
  particlesContainer.appendChild(p);
  setTimeout(() => p.remove(), 18000);
}

setInterval(createParticle, 600);

// =============================================
// CUSTOM CURSOR
// =============================================
const cursor = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursor-trail');
let mx = 0, my = 0, tx = 0, ty = 0;

document.addEventListener('mousemove', (e) => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
});

function animateCursor() {
  tx += (mx - tx) * 0.12;
  ty += (my - ty) * 0.12;
  cursorTrail.style.left = tx + 'px';
  cursorTrail.style.top = ty + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

// =============================================
// NAVBAR
// =============================================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
document.querySelectorAll('.nav-link, .btn-nav').forEach(l => {
  l.addEventListener('click', () => navLinks.classList.remove('open'));
});

// =============================================
// TYPING EFFECT
// =============================================
const typingEl = document.getElementById('typing-text');
const words = ['seu Negócio', 'seu Restaurante', 'sua Farmácia', 'sua Clínica', 'sua Agropecuária', 'seu Futuro'];
let wIdx = 0, cIdx = 0, deleting = false;

function type() {
  const word = words[wIdx];
  if (!deleting) {
    typingEl.textContent = word.slice(0, ++cIdx);
    if (cIdx === word.length) {
      deleting = true;
      setTimeout(type, 1800);
      return;
    }
  } else {
    typingEl.textContent = word.slice(0, --cIdx);
    if (cIdx === 0) {
      deleting = false;
      wIdx = (wIdx + 1) % words.length;
    }
  }
  setTimeout(type, deleting ? 60 : 90);
}
setTimeout(type, 2000);

// =============================================
// COUNTER ANIMATION
// =============================================
function animateCount(el, target, duration = 1500) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start = Math.min(start + step, target);
    el.textContent = Math.floor(start);
    if (start >= target) clearInterval(timer);
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const target = parseInt(e.target.dataset.target);
      if (target) animateCount(e.target, target);
      counterObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-n[data-target]').forEach(el => counterObserver.observe(el));

// =============================================
// SCROLL REVEAL
// =============================================
const revealEls = [
  '.seg-card', '.dif-card', '.proc-step',
  '.servico-card', '.acro-item', '.channel-card'
];

revealEls.forEach(sel => {
  document.querySelectorAll(sel).forEach(el => el.classList.add('reveal'));
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      const delay = e.target.dataset.delay || 0;
      setTimeout(() => e.target.classList.add('visible'), parseInt(delay));
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Stagger siblings
document.querySelectorAll('.seg-card, .dif-card').forEach((el, i) => {
  el.dataset.delay = (i % 4) * 80;
});

// =============================================
// ACTIVE NAV HIGHLIGHT
// =============================================
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  document.querySelectorAll('.nav-link').forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href') === '#' + current) a.classList.add('active');
  });
});

// =============================================
// MOUSE PARALLAX ON ORB
// =============================================
const orbContainer = document.querySelector('.orb-container');
document.addEventListener('mousemove', (e) => {
  if (!orbContainer) return;
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx;
  const dy = (e.clientY - cy) / cy;
  orbContainer.style.transform = `translate(calc(-50% + ${dx * 12}px), calc(-50% + ${dy * 12}px))`;
});

// =============================================
// HUD CARD COUNTER
// =============================================
let taskCount = 1243;
setInterval(() => {
  taskCount += Math.floor(Math.random() * 3) + 1;
  const hudVal = document.querySelector('.hud-line:nth-child(3) .hud-val');
  if (hudVal) hudVal.textContent = taskCount.toLocaleString('pt-BR') + ' concluídas';
}, 3000);

// =============================================
// TERMINAL TYPING ANIMATION
// =============================================
const tLines = document.querySelectorAll('.t-line, .t-out');
tLines.forEach((el, i) => {
  el.style.opacity = '0';
  setTimeout(() => {
    el.style.transition = 'opacity 0.3s';
    el.style.opacity = '1';
  }, 2500 + i * 300);
});

// =============================================
// FORM SUBMIT
// =============================================
function enviarFormulario(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.btn-submit');
  btn.innerHTML = '<span class="btn-bg-anim"></span><i class="fas fa-circle-notch fa-spin"></i><span>Enviando...</span>';
  setTimeout(() => {
    btn.innerHTML = '<span class="btn-bg-anim"></span><i class="fas fa-paper-plane"></i><span>Enviar Transmissão</span>';
    document.getElementById('form-success').classList.add('show');
    e.target.reset();
    setTimeout(() => document.getElementById('form-success').classList.remove('show'), 5000);
  }, 1500);
}

// =============================================
// CARD HOVER GLOW FOLLOW MOUSE
// =============================================
document.querySelectorAll('.seg-card, .dif-card, .servico-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    const glow = card.querySelector('.seg-glow, .card-glow');
    if (glow) {
      glow.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(0,245,255,0.08) 0%, transparent 60%)`;
    }
  });
});

// =============================================
// SMOOTH SCROLL
// =============================================
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
