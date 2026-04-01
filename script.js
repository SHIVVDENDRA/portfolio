/* ===================================================
   PORTFOLIO JAVASCRIPT — SHIVVENDRA SINGH BHADAURIA
   =================================================== */

// -------- 1. AOS INIT --------
AOS.init({
  duration: 800,
  once: true,
  easing: 'ease-out-cubic',
  offset: 60
});

// -------- 2. THEME TOGGLE --------
const themeToggle = document.getElementById('themeToggle');
const themeIcon   = document.getElementById('themeIcon');
const html        = document.documentElement;

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  localStorage.setItem('portfolio-theme', theme);
  if (theme === 'light') {
    themeIcon.classList.replace('bi-moon-stars-fill', 'bi-sun-fill');
  } else {
    themeIcon.classList.replace('bi-sun-fill', 'bi-moon-stars-fill');
  }
}

const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const cur = html.getAttribute('data-theme');
  applyTheme(cur === 'dark' ? 'light' : 'dark');
});

// -------- 3. NAVBAR SCROLL --------
const mainNav = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    mainNav.classList.add('scrolled');
  } else {
    mainNav.classList.remove('scrolled');
  }
  updateActiveLink();
  toggleBackToTop();
});

// -------- 4. ACTIVE NAV LINK --------
const sections   = document.querySelectorAll('section[id]');
const navLinks   = document.querySelectorAll('.nav-link');

function updateActiveLink() {
  const scrollPos = window.scrollY + 120;
  sections.forEach(sec => {
    const top    = sec.offsetTop;
    const height = sec.offsetHeight;
    const id     = sec.getAttribute('id');
    const link   = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) {
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
}

// -------- 5. SMOOTH NAV CLOSE ON MOBILE --------
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    const collapse = document.getElementById('navbarNav');
    const bsCollapse = bootstrap.Collapse.getInstance(collapse);
    if (bsCollapse) bsCollapse.hide();
  });
});

// -------- 6. TYPED TEXT EFFECT --------
const roles = [
  'Web Developer',
  'CS Student',
  'Cloud Enthusiast',
  'Problem Solver',
  'JavaScript Learner',
  'AWS Explorer'
];

let roleIndex   = 0;
let charIndex   = 0;
let isDeleting  = false;
let typeSpeed   = 90;
const typedEl   = document.getElementById('typedText');

function typeEffect() {
  if (!typedEl) return;
  const current = roles[roleIndex];
  if (isDeleting) {
    typedEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
    typeSpeed = 50;
  } else {
    typedEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
    typeSpeed = 90;
  }

  if (!isDeleting && charIndex === current.length) {
    isDeleting = true;
    typeSpeed = 1800; // pause before deleting
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex  = (roleIndex + 1) % roles.length;
    typeSpeed  = 300;
  }

  setTimeout(typeEffect, typeSpeed);
}

setTimeout(typeEffect, 700);

// -------- 7. COUNTER ANIMATION --------
function animateCounter(el) {
  const target   = parseInt(el.getAttribute('data-target'), 10);
  const duration = 1800;
  const step     = target / (duration / 16);
  let current    = 0;
  const timer    = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current);
  }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.stat-number').forEach(animateCounter);
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.5 });

const statsStrip = document.querySelector('.stats-strip');
if (statsStrip) statsObserver.observe(statsStrip);

// -------- 8. SKILL BARS ANIMATION --------
const skillBars = document.querySelectorAll('.progress-bar[data-width]');
const barsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      skillBars.forEach(bar => {
        const w = bar.getAttribute('data-width');
        bar.style.width = w + '%';
      });
      barsObserver.disconnect();
    }
  });
}, { threshold: 0.3 });

const skillsSection = document.getElementById('skills');
if (skillsSection) barsObserver.observe(skillsSection);

// -------- 9. BACK TO TOP --------
const backToTopBtn = document.getElementById('backToTop');

function toggleBackToTop() {
  if (window.scrollY > 400) {
    backToTopBtn.classList.add('visible');
  } else {
    backToTopBtn.classList.remove('visible');
  }
}

backToTopBtn?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// -------- 10. CONTACT FORM --------
const contactForm   = document.getElementById('contactForm');
const formSuccess   = document.getElementById('formSuccess');
const submitBtn     = document.getElementById('submitBtn');

contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name    = document.getElementById('contactName').value.trim();
  const email   = document.getElementById('contactEmail').value.trim();
  const subject = document.getElementById('contactSubject').value.trim();
  const message = document.getElementById('contactMessage').value.trim();

  if (!name || !email || !subject || !message) {
    contactForm.classList.add('was-validated');
    return;
  }

  // Simulate submission
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status"></span>Sending...';

  setTimeout(() => {
    submitBtn.innerHTML = '<i class="bi bi-check-circle-fill me-2"></i>Sent!';
    submitBtn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
    formSuccess.classList.remove('d-none');
    contactForm.reset();
    contactForm.classList.remove('was-validated');

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="bi bi-send-fill me-2"></i>Send Message';
      submitBtn.style.background = '';
      formSuccess.classList.add('d-none');
    }, 4000);
  }, 1800);
});

// -------- 11. NAVBAR BACKGROUND GRADIENT on hover --------
navLinks.forEach(link => {
  link.addEventListener('mouseenter', function () {
    this.style.transition = 'all 0.2s';
  });
});

// -------- 12. PROFILE IMAGE PARALLAX --------
const profileImg = document.getElementById('profileImg');
document.addEventListener('mousemove', (e) => {
  if (!profileImg) return;
  const { clientX, clientY } = e;
  const { innerWidth, innerHeight } = window;
  const xRatio = (clientX / innerWidth - 0.5) * 12;
  const yRatio = (clientY / innerHeight - 0.5) * 12;
  profileImg.style.transform = `translate(${xRatio}px, ${yRatio}px)`;
});

// -------- 13. CURSOR GLOW EFFECT --------
const cursorGlow = document.createElement('div');
cursorGlow.id = 'cursorGlow';
cursorGlow.style.cssText = `
  pointer-events: none;
  position: fixed;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(99,120,255,0.08) 0%, transparent 70%);
  transform: translate(-50%, -50%);
  z-index: 0;
  transition: left 0.1s, top 0.1s;
`;
document.body.appendChild(cursorGlow);

document.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top  = e.clientY + 'px';
});

// -------- 14. SECTION OBSERVERS FOR EXTRA ANIMATIONS --------
const fadeEls = document.querySelectorAll('.skill-card, .project-card, .cert-card, .achievement-item');
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

fadeEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  fadeObserver.observe(el);
});

// -------- 15. GREETING BASED ON TIME --------
function setTimeGreeting() {
  const badge = document.querySelector('.greeting-badge');
  if (!badge) return;
  const hour = new Date().getHours();
  let greeting = 'Hello, World!';
  if (hour >= 5 && hour < 12) greeting = '🌅 Good Morning!';
  else if (hour >= 12 && hour < 17) greeting = '☀️ Good Afternoon!';
  else if (hour >= 17 && hour < 21) greeting = '🌇 Good Evening!';
  else greeting = '🌙 Good Night!';
  badge.innerHTML = `<i class="bi bi-hand-wave-fill me-2 text-warning"></i>${greeting}`;
}
setTimeGreeting();

console.log(
  '%c 👋 Hey there! Welcome to Shivvendra\'s Portfolio! ',
  'background: linear-gradient(135deg,#6378ff,#a855f7); color: white; font-size: 14px; padding: 8px 16px; border-radius: 20px; font-weight: 700;'
);
