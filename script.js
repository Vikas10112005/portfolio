// Premium portfolio interactions
const loader = document.querySelector('.loader');
const cursor = document.querySelector('.cursor');
const cursorGlow = document.querySelector('.cursor-glow');
const progressBar = document.querySelector('.progress-bar');
const themeToggle = document.querySelector('.theme-toggle');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const backToTop = document.querySelector('.back-to-top');
const typedText = document.querySelector('.typing-text');
const revealItems = document.querySelectorAll('.reveal');
const tiltCards = document.querySelectorAll('.tilt-card');
const contactForm = document.getElementById('contactForm');
const navAnchors = document.querySelectorAll('.nav-links a');
const counts = document.querySelectorAll('.count');
const formStatus = document.querySelector('.form-status');

const roles = ['Python Developer', 'Frontend Learner', 'Future Software Engineer'];
let roleIndex = 0;
let charIndex = 0;

function typeText() {
  typedText.textContent = roles[roleIndex].slice(0, charIndex);
  charIndex += 1;

  if (charIndex > roles[roleIndex].length) {
    setTimeout(() => {
      charIndex = 0;
      roleIndex = (roleIndex + 1) % roles.length;
      typeText();
    }, 1200);
    return;
  }

  setTimeout(typeText, 90);
}

function revealOnScroll() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          if (entry.target.classList.contains('count')) {
            animateCount(entry.target);
          }
        }
      });
    },
    { threshold: 0.2 }
  );

  revealItems.forEach((item) => observer.observe(item));
  counts.forEach((count) => observer.observe(count));
}

function animateCount(element) {
  const target = Number(element.dataset.target);
  let current = 0;
  const speed = 35;
  const timer = setInterval(() => {
    current += 1;
    element.textContent = current;
    if (current >= target) {
      clearInterval(timer);
      element.textContent = target;
    }
  }, speed);
}

function initTilt() {
  tiltCards.forEach((card) => {
    card.addEventListener('mousemove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rotateY = ((x / rect.width) - 0.5) * 10;
      const rotateX = ((0.5 - y / rect.height)) * 10;
      card.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

function initCursor() {
  if (window.innerWidth <= 768) return;

  window.addEventListener('mousemove', (event) => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  });

  document.querySelectorAll('a, button, input, textarea, .tilt-card, .magnetic').forEach((element) => {
    element.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1.35)';
    });
    element.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    });
  });
}

function initThemeToggle() {
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'light') {
    document.body.classList.add('light');
    themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
  }

  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light');
    const isLight = document.body.classList.contains('light');
    themeToggle.innerHTML = isLight ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
  });
}

function initMobileMenu() {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navAnchors.forEach((anchor) => {
    anchor.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

function initActiveNav() {
  const sections = Array.from(document.querySelectorAll('.section'));
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navAnchors.forEach((link) => {
            const isActive = link.getAttribute('href') === `#${entry.target.id}`;
            link.classList.toggle('active', isActive);
          });
        }
      });
    },
    { threshold: 0.55 }
  );

  sections.forEach((section) => observer.observe(section));
}

function initScrollProgress() {
  const update = () => {
    const scrollTop = window.scrollY;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    progressBar.style.width = `${progress}%`;
    backToTop.classList.toggle('show', scrollTop > 500);
  };

  window.addEventListener('scroll', update);
  update();
}

function initRippleEffect() {
  document.querySelectorAll('.btn').forEach((button) => {
    button.addEventListener('click', (event) => {
      const ripple = document.createElement('span');
      const rect = button.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${event.clientX - rect.left}px`;
      ripple.style.top = `${event.clientY - rect.top}px`;
      ripple.classList.add('ripple');
      button.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });
}

function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let mouse = { x: null, y: null, radius: 140 };

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    particles = Array.from({ length: Math.min(70, Math.floor(window.innerWidth / 18)) }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      size: Math.random() * 2.2 + 1,
      alpha: Math.random() * 0.7 + 0.2
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((particle) => {
      particle.x += particle.vx;
      particle.y += particle.vy;

      if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
      if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

      if (mouse.x && mouse.y) {
        const dx = mouse.x - particle.x;
        const dy = mouse.y - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < mouse.radius) {
          const force = (mouse.radius - distance) / mouse.radius;
          particle.x -= (dx / distance) * force * 1.4;
          particle.y -= (dy / distance) * force * 1.4;
        }
      }

      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${particle.alpha})`;
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  window.addEventListener('mousemove', (event) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
  });

  window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
  });

  window.addEventListener('resize', resize);
  resize();
  draw();
}

function initParallax() {
  const heroVisual = document.querySelector('.hero-visual');
  const badges = document.querySelectorAll('.float-badge');

  window.addEventListener('mousemove', (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 12;
    const y = (event.clientY / window.innerHeight - 0.5) * 12;

    if (heroVisual) {
      heroVisual.style.transform = `translate3d(${x * 0.8}px, ${y * 0.8}px, 0)`;
    }

    badges.forEach((badge, index) => {
      badge.style.transform = `translate3d(${x * (index + 1) * 0.7}px, ${y * (index + 1) * 0.7}px, 0)`;
    });
  });
}

function initForm() {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const button = contactForm.querySelector('button');
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fa-solid fa-check"></i> Message sent';
    button.disabled = true;
    formStatus.textContent = 'Thanks! Your message is ready to be sent.';
    setTimeout(() => {
      button.innerHTML = originalText;
      button.disabled = false;
      contactForm.reset();
      formStatus.textContent = '';
    }, 2200);
  });
}

function initBackToTop() {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

window.addEventListener('load', () => {
  setTimeout(() => {
    loader.classList.add('hidden');
  }, 900);

  typeText();
  revealOnScroll();
  initTilt();
  initCursor();
  initThemeToggle();
  initMobileMenu();
  initActiveNav();
  initScrollProgress();
  initRippleEffect();
  initParticles();
  initParallax();
  initForm();
  initBackToTop();
});
