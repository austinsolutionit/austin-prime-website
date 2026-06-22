/* Austin Prime IT Solutions - main.js */
(function(){
  'use strict';

  // === Header scroll ===
  const header = document.querySelector('.header');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, {passive:true});
    onScroll();
  }

  // === Mobile menu ===
  const toggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
  }

  // === Reveal on scroll ===
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, {threshold:0.12});
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
  }

  // === Hero rotator ===
  const rotator = document.querySelector('.rotator');
  if (rotator) {
    const words = ['Website Development','Software Solutions','Mobile Applications','UI/UX Design','Cloud Solutions','Digital Marketing'];
    let i = 0;
    setInterval(() => {
      rotator.style.opacity = 0;
      setTimeout(() => { i = (i+1) % words.length; rotator.textContent = words[i]; rotator.style.opacity = 1; }, 380);
    }, 2600);
  }

  // === Counter animation ===
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    const co = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = parseFloat(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const dur = 1600; const start = performance.now();
        const step = (now) => {
          const p = Math.min(1, (now - start) / dur);
          const v = Math.floor(target * (0.2 + 0.8 * (1 - Math.pow(1-p,3))));
          el.textContent = v + suffix;
          if (p < 1) requestAnimationFrame(step); else el.textContent = target + suffix;
        };
        requestAnimationFrame(step);
        co.unobserve(el);
      });
    }, {threshold:0.4});
    counters.forEach(c => co.observe(c));
  }

  // === Portfolio filter ===
  const filterBar = document.querySelector('.filter-bar');
  if (filterBar) {
    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('button'); if (!btn) return;
      filterBar.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;
      document.querySelectorAll('.proj').forEach(p => {
        const show = cat === 'all' || p.dataset.cat === cat;
        p.style.display = show ? '' : 'none';
      });
    });
  }

  // === Testimonials slider ===
  const track = document.querySelector('.testi-track');
  const dotsWrap = document.querySelector('.testi-dots');
  if (track && dotsWrap) {
    const slides = track.children.length;
    let idx = 0;
    for (let k = 0; k < slides; k++) {
      const b = document.createElement('button');
      if (k === 0) b.classList.add('active');
      b.addEventListener('click', () => go(k));
      dotsWrap.appendChild(b);
    }
    const dots = dotsWrap.children;
    function go(n){
      idx = n;
      track.scrollTo({left: track.clientWidth * n, behavior:'smooth'});
      Array.from(dots).forEach((d,i) => d.classList.toggle('active', i===n));
    }
    setInterval(() => go((idx+1) % slides), 5500);
    window.addEventListener('resize', () => track.scrollTo({left: track.clientWidth * idx}));
  }

  // === Contact form (Formspree-ready) ===
  const form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      // If you set action="https://formspree.io/f/XXX" the default POST will submit.
      // We provide graceful fallback if no action is configured:
      if (!form.action || form.action.endsWith('#')) {
        e.preventDefault();
        const status = document.querySelector('#form-status');
        if (status){
          status.textContent = 'Thanks! Please configure Formspree action URL to enable submissions.';
          status.style.color = '#00AEEF';
        }
      }
    });
  }

// === Year ===
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  // === Hero image parallax tilt ===
  const heroWrap = document.getElementById('heroImgWrap');
  if (heroWrap) {
    document.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth  - 0.5) * 14;
      const y = (e.clientY / window.innerHeight - 0.5) * -14;
      heroWrap.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
    });
    document.addEventListener('mouseleave', () => {
      heroWrap.style.transform = '';
    });
  }

})();
