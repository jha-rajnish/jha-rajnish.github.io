/*----------------------------------------------*
  © Rajnish Jha, India. All Rights Reserved.
*----------------------------------------------*/

'use strict';

/* ─── SCROLL RESTORATION ─────────────────────── */
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

/* ─── WORK EXPERIENCE DATA ───────────────────── */
const EXPERIENCE = [
  {
    company: 'Fractal Analytics',
    role: 'Data Engineer',
    email: 'rajnish.jha@fractal.ai',
    startDate: '2026-06-17',
    endDate: null,
    type: 'Full-Time • Hybrid',
    location: 'Gurugram, Haryana, IN',
  },
  {
    company: 'Hansa Cequity',
    role: 'Associate Data Engineer',
    email: 'rajnish.jha@hansacequity.com',
    startDate: '2025-02-10',
    endDate: '2026-06-15',
    type: 'Full-Time • On-site',
    location: 'Mumbai, Maharashtra, IN',
  },
  {
    company: 'AU Small Finance Bank',
    role: 'Data Analyst Intern',
    email: '987609@aubank.in',
    startDate: '2023-03-27',
    endDate: '2023-06-27',
    type: 'Internship • On-site',
    location: 'Jaipur, Rajasthan, IN',
  },
];

/* ─── DATE HELPERS ───────────────────────────── */
const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function fmtDate(str) {
  const d = new Date(str);
  return `${MONTHS[d.getMonth()]}'${String(d.getFullYear()).slice(2)}`;
}

function dateRange(start, end) {
  return end
    ? `${fmtDate(start)} — ${fmtDate(end)}`
    : `${fmtDate(start)} — Present`;
}

function calcTotalExperience() {
  let total = 0;
  EXPERIENCE.forEach(({ startDate, endDate }) => {
    const s = new Date(startDate);
    const e = endDate ? new Date(endDate) : new Date();
    total +=
      (e.getFullYear() - s.getFullYear()) * 12 + (e.getMonth() - s.getMonth());
  });
  const years = total / 12;
  if (years < 1) return `0.${total}+`;
  return `${Math.floor(years * 2) / 2}+`;
}

/* ─── THEME ──────────────────────────────────── */
const themeToggle = document.getElementById('themeToggle');

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  sessionStorage.setItem('theme', next);
});

/* ─── PARTICLES ──────────────────────────────── */
(function initParticles() {
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let W, H;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function makeParticle() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -Math.random() * 0.5 - 0.1,
      size: Math.random() * 1.4 + 0.3,
      alpha: Math.random() * 0.5 + 0.1,
      life: 0,
      maxLife: Math.random() * 300 + 200,
    };
  }

  const particles = Array.from({ length: 80 }, makeParticle);

  function getColor() {
    return document.documentElement.getAttribute('data-theme') === 'light'
      ? '0,168,150'
      : '0,255,210';
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const color = getColor();

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life++;

      const a = p.alpha * Math.sin((p.life / p.maxLife) * Math.PI);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${color},${a})`;
      ctx.fill();

      if (p.life > p.maxLife) {
        particles[i] = makeParticle();
        continue;
      }

      // Connection lines (skip inner loop for distant particles)
      for (let j = i + 1; j < particles.length; j++) {
        const dx = p.x - particles[j].x;
        const dy = p.y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 110) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${color},${0.045 * (1 - dist / 110)})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }
  draw();
})();

/* ─── EXPERIENCE UI ──────────────────────────── */
function updateExperienceUI() {
  const expEl = document.getElementById('exp-stat-num');
  if (expEl) expEl.textContent = calcTotalExperience();

  const tlItems = document.querySelectorAll(
    '#resume .full-width-experience .tl-item'
  );
  EXPERIENCE.forEach((exp, i) => {
    const item = tlItems[i];
    if (!item) return;
    const dateEl = item.querySelector('.tl-date');
    const typeEl = item.querySelector('.tl-type');
    const locEl = item.querySelector('.tl-loc');
    if (dateEl) dateEl.textContent = dateRange(exp.startDate, exp.endDate);
    if (typeEl) typeEl.textContent = exp.type;
    if (locEl) locEl.textContent = exp.location;
  });
}
updateExperienceUI();

/* ─── STAT COUNTS ────────────────────────────── */
function updateCountStats() {
  const projectCount = document.querySelectorAll(
    '#projectsGrid .project-tile'
  ).length;
  const certCount = document.querySelectorAll('.certs-inner .cert-item').length;

  const projectEl = document.querySelector(
    '.stat-card[data-page="portfolio"] .stat-num'
  );
  const certEl = document.querySelector('#certs-stat .stat-num');

  if (projectEl) projectEl.textContent = `${projectCount}+`;
  if (certEl) certEl.textContent = `${certCount}+`;
}
updateCountStats();

/* ─── HERO TAG ───────────────────────────────── */
(function updateHeroTag() {
  const cur = EXPERIENCE[0];
  const roleEl = document.querySelector('.hero-tag-role');
  const companyEl = document.querySelector('.hero-tag-company');
  if (roleEl) roleEl.textContent = cur.role;
  if (companyEl) companyEl.textContent = cur.company;
})();

/* ─── CONTACT DETAILS ────────────────────────── */
(function updateContactDetails() {
  const cur = EXPERIENCE[0];

  const emailEl = document.querySelector('.contact-detail-email');
  const companyEl = document.querySelector('.contact-detail-company');
  const locationEl = document.querySelector('.contact-detail-location');

  if (emailEl)
    emailEl.innerHTML = `<a href="mailto:${cur.email}">${cur.email}</a>`;
  if (companyEl) companyEl.textContent = cur.company;
  if (locationEl) locationEl.textContent = cur.location;
})();

/* ─── TYPING ANIMATION ───────────────────────── */
(function initTyping() {
  const el = document.getElementById('typing-text');
  const texts = [
    'IT Professional',
    'Azure Data Engineer',
    'Decision Scientist',
    'PySpark Developer',
    'Azure Databricks Expert',
    'ETL & Analytics Engineer',
    'Cloud Solutions Developer',
    'SQL Developer',
  ];
  let tIdx = 0,
    cIdx = 0,
    deleting = false;

  function tick() {
    const text = texts[tIdx];
    if (!deleting) {
      el.textContent = text.slice(0, ++cIdx);
      if (cIdx === text.length) {
        deleting = true;
        setTimeout(tick, 1800);
        return;
      }
    } else {
      el.textContent = text.slice(0, --cIdx);
      if (cIdx === 0) {
        deleting = false;
        tIdx = (tIdx + 1) % texts.length;
      }
    }
    setTimeout(tick, deleting ? 48 : 95);
  }
  tick();
})();

/* ─── PAGE NAVIGATION ────────────────────────── */
const navBtns = document.querySelectorAll('.nav-btn');
const pages = document.querySelectorAll('.page');
const bottomBtns = document.querySelectorAll('.bottom-nav-btn');

function setActivePage(name) {
  pages.forEach((p) => p.classList.remove('active'));
  [...navBtns, ...bottomBtns].forEach((b) =>
    b.classList.toggle('active', b.dataset.page === name)
  );

  const target = document.getElementById(name);
  if (target) {
    target.classList.add('active');
    window.scrollTo(0, 0);
  }

  if (name === 'resume') animateSkillBars();
  sessionStorage.setItem('activePage', name);
}

// Restore last visited page
const savedPage = sessionStorage.getItem('activePage') || 'about';
setActivePage(savedPage);

// Attach nav button listeners
[...navBtns, ...bottomBtns].forEach((btn) => {
  btn.addEventListener('click', () => setActivePage(btn.dataset.page));
});

// Attach [data-page] click for non-nav elements
document.querySelectorAll('[data-page]').forEach((el) => {
  if (
    !el.classList.contains('nav-btn') &&
    !el.classList.contains('bottom-nav-btn')
  ) {
    el.addEventListener('click', () => setActivePage(el.dataset.page));
  }
});

// Keyboard support for logo (role="button")
const navLogo = document.querySelector('.nav-logo');
navLogo?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') setActivePage('about');
});

// Certs stat scrolls to certifications section
document.getElementById('certs-stat')?.addEventListener('click', () => {
  setActivePage('about');
  setTimeout(() => {
    document
      .querySelector('.certs-scroll')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 120);
});

/* ─── SKILL BARS ─────────────────────────────── */
function animateSkillBars() {
  const bars = document.querySelectorAll('.sb-fill, .lang-fill');
  bars.forEach((b) => b.classList.remove('animated'));
  requestAnimationFrame(() => {
    setTimeout(() => bars.forEach((b) => b.classList.add('animated')), 180);
  });
}

/* ─── TESTIMONIALS ───────────────────────────── */
(function initTestimonials() {
  const track = document.getElementById('testimonialsTrack');
  const cards = track.querySelectorAll('.testimonial-card');
  const dots = document.getElementById('tDots');
  let cur = 0;
  let autoTimer;

  const CHAR_LIMIT = 120;

  // Truncate long testimonials
  cards.forEach((card) => {
    const p = card.querySelector('p');
    const full = p.textContent.trim();
    p.dataset.full = full;
    if (full.length > CHAR_LIMIT) {
      p.textContent = full.slice(0, CHAR_LIMIT).trimEnd() + '…';
      card.classList.add('t-expandable');
    }
  });

  // Build modal
  const modal = document.createElement('div');
  modal.id = 'tModal';
  modal.innerHTML = `
    <div class="t-modal-backdrop"></div>
    <div class="t-modal-card" role="dialog" aria-modal="true" aria-label="Full testimonial">
      <div class="testimonial-quote" aria-hidden="true">"</div>
      <p class="t-modal-text"></p>
      <div class="t-modal-author"></div>
      <button class="t-modal-close" aria-label="Close">&#x2715;</button>
    </div>`;
  document.body.appendChild(modal);

  function openModal(card) {
    modal.querySelector('.t-modal-text').textContent =
      card.querySelector('p').dataset.full;
    const authorSlot = modal.querySelector('.t-modal-author');
    authorSlot.innerHTML = '';
    authorSlot.appendChild(
      card.querySelector('.testimonial-author').cloneNode(true)
    );
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    modal.querySelector('.t-modal-close').focus();
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      if (card.classList.contains('t-expandable')) openModal(card);
    });
  });

  modal.querySelector('.t-modal-close').addEventListener('click', closeModal);
  modal
    .querySelector('.t-modal-backdrop')
    .addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // Build dots
  cards.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = `t-dot${i === 0 ? ' active' : ''}`;
    dot.setAttribute('role', 'listitem');
    dot.addEventListener('click', () => goTo(i));
    dots.appendChild(dot);
  });

  // Absolute positioning
  cards.forEach((c, i) => {
    c.style.cssText = `position:absolute;width:100%;transform:translateX(${i * 110}%);`;
  });
  track.style.position = 'relative';

  function goTo(i) {
    cur = i;
    cards.forEach((c, idx) => {
      c.style.transition = 'transform 0.48s cubic-bezier(0.4,0,0.2,1)';
      c.style.transform = `translateX(${(idx - i) * 110}%)`;
    });
    document.querySelectorAll('.t-dot').forEach((d, idx) => {
      d.classList.toggle('active', idx === i);
    });
  }

  function setHeight() {
    let maxH = 0;
    cards.forEach((c) => {
      const prev = c.style.cssText;
      c.style.visibility = 'hidden';
      c.style.transition = 'none';
      c.style.transform = 'translateX(0)';
      maxH = Math.max(maxH, c.offsetHeight);
      c.style.cssText = prev;
    });
    track.style.height = maxH + 'px';
    goTo(cur);
  }
  setHeight();

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(setHeight, 150);
  });

  document.getElementById('prevTestimonial').addEventListener('click', () => {
    goTo((cur - 1 + cards.length) % cards.length);
    resetAuto();
  });
  document.getElementById('nextTestimonial').addEventListener('click', () => {
    goTo((cur + 1) % cards.length);
    resetAuto();
  });

  function resetAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo((cur + 1) % cards.length), 5000);
  }
  resetAuto();
})();

/* ─── PORTFOLIO FILTER ───────────────────────── */
(function initFilter() {
  const pills = document.querySelectorAll('.filter-pill');
  const tiles = document.querySelectorAll('.project-tile');

  pills.forEach((pill) => {
    pill.addEventListener('click', function () {
      pills.forEach((p) => p.classList.remove('active'));
      this.classList.add('active');
      const filter = this.dataset.filter;

      tiles.forEach((tile) => {
        const show = filter === 'all' || tile.dataset.category === filter;
        if (show) {
          tile.classList.remove('hidden');
          tile.style.animation = 'none';
          void tile.offsetHeight; // reflow
          tile.style.animation = 'fadeUp 0.38s ease forwards';
        } else {
          tile.classList.add('hidden');
        }
      });
    });
  });
})();

/* ─── CONTACT FORM ───────────────────────────── */
(function initContactForm() {
  const SCRIPT_URL =
    'https://script.google.com/macros/s/AKfycbxYwZN4soR-jEZ-LtsC1z87UQZ0mAyYeh4NXd0d2imbru-RJGThmnXyTZgDqt5ST3e2TQ/exec';

  const form = document.getElementById('contactForm');
  const btn = document.getElementById('submitBtn');
  const resp = document.getElementById('formResponse');
  const btnTxt = btn.querySelector('.btn-text');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    btn.disabled = true;
    btnTxt.textContent = 'Sending…';
    resp.className = 'form-response';

    const payload = Object.fromEntries(new FormData(e.target));

    try {
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      resp.className = 'form-response success';
      resp.textContent = "✅ Message sent! I'll get back to you soon.";
      btnTxt.textContent = 'Sent!';
      e.target.reset();

      setTimeout(() => {
        resp.className = 'form-response';
        btn.disabled = false;
        btnTxt.textContent = 'Send Message';
      }, 4000);
    } catch {
      resp.className = 'form-response error';
      resp.textContent = '⚠️ Failed to send. Please try again.';
      btn.disabled = false;
      btnTxt.textContent = 'Send Message';
    }
  });
})();

/* ─── INTERSECTION OBSERVER (scroll animations) ─ */
(function initObserver() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.animationPlayState = 'running';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  document
    .querySelectorAll('.service-card, .award-card, .tl-content')
    .forEach((el) => {
      el.style.animationPlayState = 'paused';
      observer.observe(el);
    });
})();

/* ─── CURSOR GLOW (desktop only) ─────────────── */
(function initCursorGlow() {
  if (!window.matchMedia('(pointer: fine)').matches) return;

  const glow = Object.assign(document.createElement('div'), {
    style: `
      position:fixed;pointer-events:none;z-index:9999;
      width:280px;height:280px;border-radius:50%;
      transform:translate(-50%,-50%);transition:opacity 0.3s;
      background:radial-gradient(circle,rgba(0,255,210,0.055) 0%,transparent 70%);
    `,
  });
  document.body.appendChild(glow);

  document.addEventListener('mousemove', ({ clientX, clientY }) => {
    glow.style.left = `${clientX}px`;
    glow.style.top = `${clientY}px`;
    const light =
      document.documentElement.getAttribute('data-theme') === 'light';
    const c = light ? 'rgba(0,168,150,0.045)' : 'rgba(0,255,210,0.055)';
    glow.style.background = `radial-gradient(circle,${c} 0%,transparent 70%)`;
  });
})();

/* ─── FOOTER ─────────────────────────────────── */
(function updateFooter() {
  const el = document.querySelector('.footer-text');
  if (el)
    el.innerHTML = `<span class="copy-symbol">&copy;</span> ${new Date().getFullYear()} Rajnish Jha, India. All Rights Reserved.`;
})();