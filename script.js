/* =======================================
   🚀 PORTFOLIO SCRIPT
======================================= */

// -------- 1. LOADER --------
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (loader) {
    setTimeout(() => loader.classList.add('hide'), 800);
  }

  // Initialize AOS
  if (window.AOS) {
    AOS.init({ duration: 900, easing: 'ease-out', once: true });
  }

  // Trigger progress bars
  document.querySelectorAll('.progress').forEach(bar => {
    const width = bar.getAttribute('data-width');
    setTimeout(() => { bar.style.width = width + '%'; }, 500);
  });
});

// -------- 2. NAVBAR SCROLL & HAMBURGER --------
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 60);
});

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('open');
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('open');
    });
  });
}

// -------- 3. THEME TOGGLE --------
const themeBtn = document.getElementById('theme-toggle');
if (themeBtn) {
  // Load saved theme
  if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light');
    themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
  }
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light');
    const isLight = document.body.classList.contains('light');
    themeBtn.innerHTML = isLight
      ? '<i class="fa-solid fa-sun"></i>'
      : '<i class="fa-solid fa-moon"></i>';
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  });
}

// -------- 4. TYPING ANIMATION (Home) --------
const typedEl = document.getElementById('typed-text');
if (typedEl) {
  const words = [
    '3rd Year CSE Student',
    'Web Developer 💻',
    'Problem Solver 🧩',
    'Tech Enthusiast ⚡',
    'Open Source Contributor 🌐'
  ];
  let wIndex = 0, cIndex = 0, deleting = false;

  function type() {
    const current = words[wIndex];
    if (!deleting) {
      typedEl.textContent = current.slice(0, ++cIndex);
      if (cIndex === current.length) { deleting = true; setTimeout(type, 1500); return; }
    } else {
      typedEl.textContent = current.slice(0, --cIndex);
      if (cIndex === 0) { deleting = false; wIndex = (wIndex + 1) % words.length; }
    }
    setTimeout(type, deleting ? 50 : 90);
  }
  type();
}

// -------- 5. PARTICLES BACKGROUND --------
const canvas = document.getElementById('particles');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let particles = [];
  let w, h;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() {
      this.x = Math.random() * w;
      this.y = Math.random() * h;
      this.vx = (Math.random() - 0.5) * 0.6;
      this.vy = (Math.random() - 0.5) * 0.6;
      this.r = Math.random() * 2 + 1;
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0 || this.x > w) this.vx *= -1;
      if (this.y < 0 || this.y > h) this.vy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(108, 99, 255, 0.6)';
      ctx.fill();
    }
  }

  for (let i = 0; i < 70; i++) particles.push(new Particle());

  function connect() {
    for (let a = 0; a < particles.length; a++) {
      for (let b = a + 1; b < particles.length; b++) {
        const dx = particles[a].x - particles[b].x;
        const dy = particles[a].y - particles[b].y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.strokeStyle = `rgba(0, 217, 255, ${1 - d / 120})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, w, h);
    particles.forEach(p => { p.update(); p.draw(); });
    connect();
    requestAnimationFrame(animate);
  }
  animate();
}

// -------- 6. PROJECT FILTERING --------
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');
    projectCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hide');
      } else {
        card.classList.add('hide');
      }
    });
  });
});

// -------- 7. CONTACT FORM --------
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const note = document.getElementById('form-note');
    note.textContent = '✅ Message sent successfully! I will get back to you soon.';
    note.style.color = '#00d9ff';
    contactForm.reset();
    setTimeout(() => (note.textContent = ''), 5000);
  });
}

// -------- 8. CHATBOT --------
const chatToggle = document.getElementById('chatbot-toggle');
const chatBox = document.getElementById('chatbot-box');
const chatClose = document.getElementById('chatbot-close');
const chatSend = document.getElementById('chat-send');
const chatInput = document.getElementById('chat-input');
const chatMsgs = document.getElementById('chatbot-messages');

if (chatToggle) {
  chatToggle.addEventListener('click', () => chatBox.classList.toggle('open'));
  chatClose.addEventListener('click', () => chatBox.classList.remove('open'));

  const replies = {
    'hi': "Hey there! 👋 How can I help?",
    'hello': "Hello! Ask me anything about Alex.",
    'skills': "Alex knows Java, Python, C++, HTML, CSS, JS, PHP + React & Node.",
    'projects': "Check out the Projects page! Alex has built 15+ projects.",
    'resume': "You can download the resume from the Resume page 🎯",
    'email': "You can reach Alex at alex@example.com ✉️",
    'default': "I'm a simple bot — try asking about 'skills', 'projects', 'resume' or 'email'."
  };

  function sendMsg() {
    const text = chatInput.value.trim();
    if (!text) return;
    // User msg
    const userDiv = document.createElement('div');
    userDiv.className = 'user-msg';
    userDiv.textContent = text;
    chatMsgs.appendChild(userDiv);
    chatInput.value = '';
    chatMsgs.scrollTop = chatMsgs.scrollHeight;

    // Bot reply
    setTimeout(() => {
      const key = Object.keys(replies).find(k => text.toLowerCase().includes(k)) || 'default';
      const botDiv = document.createElement('div');
      botDiv.className = 'bot-msg';
      botDiv.textContent = replies[key];
      chatMsgs.appendChild(botDiv);
      chatMsgs.scrollTop = chatMsgs.scrollHeight;
    }, 500);
  }

  chatSend.addEventListener('click', sendMsg);
  chatInput.addEventListener('keypress', e => { if (e.key === 'Enter') sendMsg(); });
}