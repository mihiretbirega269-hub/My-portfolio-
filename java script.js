/* =========================================================
   PORTFOLIO — SCRIPT.JS
   ---------------------------------------------------------
   👉 CUSTOMIZE EVERYTHING IN ONE PLACE: PERSONAL_CONFIG.
   Every section reads from this object.
   ========================================================= */

/* ---------- 1. PERSONAL CONFIGURATION ---------- */
const PERSONAL_CONFIG = {
  /* A. Personal information */
  name: "Mihiret Birega",
  title: "Frontend Developer",
  intro: "I build beautiful, responsive, and interactive digital experiences.",
  about: "I am a passionate developer who enjoys transforming creative ideas into modern digital experiences.",
  location: "Ethiopia",
  email: "alex@example.com",
  phone: "+251 947063877",
  phoneHref: "tel:+251947063877",
  profileImage: "images/profile.jpg",
  aboutImage: "images/about.jpg",
  resume: "#",

  /* B. Professional identity */
  profession: "Frontend Developer",
  secondaryProfession: "UI/UX Enthusiast",
  experience: "Beginner / Student",
  mainSkills: ["HTML", "CSS", "JavaScript", "Responsive Design"],
  motto: "Turning ideas into beautiful digital experiences.",

  /* C. Website appearance (applied as CSS variables) */
  theme: {
    primary: "#6366F1",
    secondary: "#8B5CF6",
    accent: "#F5C451",
    bg: "#0B1020",
    text: "#F8FAFC",
    radius: "16px",
  },

  /* D. Night mode */
  nightMode: {
    enabled: true,
    stars: true,
    shootingStars: true,
    moon: true,
    defaultTheme: "dark", // "dark" | "light"
  },

  /* E. Animation preferences */
  animations: {
    background: true,
    floating: true,
    imageHover: true,
    smoothScroll: true,
    reveal: true,
    cursor: true,
  },

  /* F. Social media */
  social: {
    github: "https://github.com/",
    linkedin: "https://linkedin.com/",
    telegram: "https://t.me/",
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
  },

  /* G. Skills — illustrative levels (edit freely) */
  skills: [
    { name: "HTML5", level: 90 },
    { name: "CSS3", level: 85 },
    { name: "JavaScript", level: 75 },
    { name: "Responsive Web Design", level: 85 },
    { name: "UI/UX Design", level: 70 },
    { name: "Git & GitHub", level: 65 },
  ],

  /* G. Services */
  services: [
    {
      icon: "code",
      title: "Frontend Development",
      desc: "Building clean, accessible, and performant interfaces with modern HTML, CSS, and JavaScript.",
    },
    {
      icon: "responsive",
      title: "Responsive Website Design",
      desc: "Mobile-first layouts that look great on every screen — from phones to large desktops.",
    },
    {
      icon: "palette",
      title: "UI/UX Design",
      desc: "Designing intuitive user flows, thoughtful layouts, and delightful micro-interactions.",
    },
    {
      icon: "wrench",
      title: "Website Maintenance",
      desc: "Fixing bugs, improving performance, and keeping websites fresh and up to date.",
    },
  ],

  /* G. Projects */
  projects: [
    {
      name: "Personal Portfolio Website",
      desc: "A responsive personal portfolio built with HTML, CSS, and JavaScript.",
      image: "images/project1.jpg",
      live: "#",
      github: "#",
      tags: ["HTML", "CSS", "JavaScript"],
    },
    {
      name: "Responsive Landing Page",
      desc: "A modern responsive landing page with interactive UI and smooth animations.",
      image: "images/project2.jpg",
      live: "#",
      github: "#",
      tags: ["HTML", "CSS", "Flexbox"],
    },
    {
      name: "JavaScript Interactive App",
      desc: "A small interactive application developed using Vanilla JavaScript.",
      image: "images/project3.jpg",
      live: "#",
      github: "#",
      tags: ["JavaScript", "DOM", "LocalStorage"],
    },
  ],

  /* H. Education / journey timeline (editable placeholders) */
  timeline: [
    {
      year: "2024 — Present",
      title: "Frontend Development Journey",
      org: "Self-taught · Online Courses",
      desc: "Learning modern HTML, CSS, and JavaScript through hands-on projects and structured online courses.",
    },
    {
      year: "2023",
      title: "Web Fundamentals",
      org: "Online Learning Platforms",
      desc: "Built a strong foundation in semantic HTML, CSS layouts, and responsive design principles.",
    },
    {
      year: "2023",
      title: "JavaScript Essentials",
      org: "Practice Projects",
      desc: "Practised DOM manipulation, events, and interactive UI patterns by building small apps.",
    },
    {
      year: "Ongoing",
      title: "Certificates & Courses",
      org: "Continuous Learning",
      desc: "Add your real courses and certificates here — replace this placeholder with your own achievements.",
    },
  ],

  /* I. Footer */
  footerText: "Designed and developed with passion by Mihiret Birega.",
};

/* =========================================================
   2. SMALL HELPERS
   ========================================================= */
const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/** Build a data-URI SVG placeholder so missing images never break. */
function placeholderSVG(label = "Image") {
  const safe = String(label).replace(/[<>&"']/g, "");
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#6366F1"/>
          <stop offset="100%" stop-color="#8B5CF6"/>
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#g)"/>
      <text x="50%" y="50%" fill="rgba(255,255,255,0.88)"
            font-family="Inter, sans-serif" font-size="46" font-weight="700"
            text-anchor="middle" dominant-baseline="middle">${safe}</text>
    </svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg.trim());
}

/** Apply a CSS variable to :root from config. */
function applyThemeVariables() {
  const root = document.documentElement;
  const t = PERSONAL_CONFIG.theme || {};
  if (t.primary)   root.style.setProperty("--primary", t.primary);
  if (t.secondary) root.style.setProperty("--secondary", t.secondary);
  if (t.accent) {
    root.style.setProperty("--accent", t.accent);
    // derive rgb for glows
    const rgb = hexToRgb(t.accent);
    if (rgb) root.style.setProperty("--accent-rgb", `${rgb.r}, ${rgb.g}, ${rgb.b}`);
  }
  if (t.radius) root.style.setProperty("--radius", t.radius);
  // Background / text only for dark theme base
  if (t.bg)   root.style.setProperty("--bg", t.bg);
  if (t.text) root.style.setProperty("--text", t.text);
}

function hexToRgb(hex) {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return m
    ? { r: parseInt(m[1], 16), g: parseInt(m[2], 16), b: parseInt(m[3], 16) }
    : null;
}

/* =========================================================
   3. POPULATE CONTENT FROM CONFIG
   ========================================================= */
function populateContent() {
  /* Text nodes */
  $$("[data-config]").forEach((el) => {
    const key = el.getAttribute("data-config");
    if (PERSONAL_CONFIG[key] !== undefined) el.textContent = PERSONAL_CONFIG[key];
  });

  /* Image sources */
  $$("[data-config-src]").forEach((el) => {
    const key = el.getAttribute("data-config-src");
    if (PERSONAL_CONFIG[key]) el.src = PERSONAL_CONFIG[key];
  });

  /* Link hrefs */
  $$("[data-config-href]").forEach((el) => {
    const key = el.getAttribute("data-config-href");
    if (PERSONAL_CONFIG[key]) el.href = PERSONAL_CONFIG[key];
  });

  /* Logo mark = first letter of name */
  const mark = $("#logo-mark");
  if (mark) mark.textContent = (PERSONAL_CONFIG.name || "P").trim().charAt(0).toUpperCase();

  /* Page title */
  document.title = `${PERSONAL_CONFIG.name} — ${PERSONAL_CONFIG.title}`;

  /* Meta description */
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", PERSONAL_CONFIG.intro);

  /* Footer copyright + year */
  const year = new Date().getFullYear();
  const yearEl = $("#current-year");
  if (yearEl) yearEl.textContent = year;
  const copyEl = $("#footer-copy");
  if (copyEl) {
    copyEl.innerHTML = `© <span id="current-year">${year}</span> ${PERSONAL_CONFIG.name}. All rights reserved.`;
  }
}

/* =========================================================
   4. RENDER DYNAMIC LISTS
   ========================================================= */
const ICONS = {
  github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.5-2.7 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.4 20.4h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.7-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.1zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.4H3.5V9h3.6v11.4zM22.2 0H1.8C.8 0 0 .8 0 1.8v20.4c0 1 .8 1.8 1.8 1.8h20.4c1 0 1.8-.8 1.8-1.8V1.8c0-1-.8-1.8-1.8-1.8z"/></svg>',
  telegram: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.9 3.4 20.3 20.5c-.3 1.2-1 1.5-2 .9l-5.5-4-2.7 2.6c-.3.3-.5.5-1.1.5l.4-5.6L19.6 6c.4-.4-.1-.6-.7-.2L6.5 13.9l-5.4-1.7c-1.2-.4-1.2-1.2.2-1.7L22.4 2.3c1-.4 1.8.2 1.5 1.1z"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.1C24 5.4 18.6 0 12 0S0 5.4 0 12.1c0 6 4.4 11 10.1 11.9v-8.4H7.1v-3.5h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9v2.3h3.4l-.5 3.5h-2.9v8.4c5.7-.9 10.1-5.9 10.1-11.9z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.3-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2-.1-1.3-.1-1.7-.1-4.9s0-3.6.1-4.9c.1-1.2.3-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7 .1 5.7.1 4.9.3 4.1.6c-.8.3-1.5.8-2.2 1.4C1.3 2.7.8 3.4.5 4.2.3 5 .1 5.8 0 7.1.0 8.3 0 8.7 0 12s0 3.7.1 4.9c.1 1.3.3 2.1.6 2.9.3.8.8 1.5 1.4 2.2.7.6 1.4 1.1 2.2 1.4.8.3 1.6.5 2.9.6 1.3.1 1.7.1 4.9.1s3.6 0 4.9-.1c1.3-.1 2.1-.3 2.9-.6.8-.3 1.5-.8 2.2-1.4.6-.7 1.1-1.4 1.4-2.2.3-.8.5-1.6.6-2.9.1-1.3.1-1.7.1-4.9s0-3.6-.1-4.9c-.1-1.3-.3-2.1-.6-2.9-.3-.8-.8-1.5-1.4-2.2C21.3 1.3 20.6.8 19.8.5 19 .3 18.2.1 16.9 0 15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-10.4a1.4 1.4 0 1 1-2.8 0 1.4 1.4 0 0 1 2.8 0z"/></svg>',

  code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
  responsive: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="14" height="12" rx="2"/><rect x="16" y="8" width="6" height="12" rx="2"/><line x1="6" y1="20" x2="14" y2="20"/></svg>',
  palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1.2" fill="currentColor"/><circle cx="12" cy="7" r="1.2" fill="currentColor"/><circle cx="16" cy="10" r="1.2" fill="currentColor"/><path d="M12 21a4 4 0 0 1 0-8 3 3 0 0 0 3-3"/></svg>',
  wrench: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.3 2.3-2.1-2.1 2.3-2.3z"/></svg>',
};

function renderSocials() {
  const social = PERSONAL_CONFIG.social || {};
  const html = Object.entries(social)
    .filter(([, url]) => url)
    .map(([name, url]) => `
      <a class="social-link" href="${url}" target="_blank" rel="noopener noreferrer"
         aria-label="${name}" title="${name.charAt(0).toUpperCase() + name.slice(1)}">
        ${ICONS[name] || ""}
      </a>`)
    .join("");

  ["#hero-socials", "#contact-socials", "#footer-socials"].forEach((sel) => {
    const el = $(sel);
    if (el) el.innerHTML = html;
  });
}

function renderSkills() {
  const grid = $("#skills-grid");
  if (!grid) return;
  grid.innerHTML = PERSONAL_CONFIG.skills.map((s, i) => `
    <div class="skill-card reveal" data-stagger="${Math.min(i, 5)}">
      <div class="skill-head">
        <span class="skill-name">${s.name}</span>
        <span class="skill-level">${s.level}%</span>
      </div>
      <div class="skill-bar">
        <div class="skill-fill" style="--level: ${s.level}%"></div>
      </div>
    </div>`).join("");
}

function renderServices() {
  const grid = $("#services-grid");
  if (!grid) return;
  grid.innerHTML = PERSONAL_CONFIG.services.map((s, i) => `
    <div class="service-card reveal" data-stagger="${Math.min(i, 5)}">
      <div class="service-icon">${ICONS[s.icon] || ICONS.code}</div>
      <h3 class="service-title">${s.title}</h3>
      <p class="service-desc">${s.desc}</p>
    </div>`).join("");
}

function renderProjects() {
  const grid = $("#projects-grid");
  if (!grid) return;
  grid.innerHTML = PERSONAL_CONFIG.projects.map((p, i) => `
    <article class="project-card reveal" data-stagger="${Math.min(i, 5)}">
      <div class="project-media">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="project-body">
        <h3 class="project-title">${p.name}</h3>
        <p class="project-desc">${p.desc}</p>
        <div class="project-tags">
          ${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
        <div class="project-actions">
          <a class="btn btn-primary" href="${p.live}" target="_blank" rel="noopener noreferrer">Live Demo</a>
          <a class="btn btn-ghost" href="${p.github}" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
    </article>`).join("");
}

function renderTimeline() {
  const tl = $("#timeline");
  if (!tl) return;
  tl.innerHTML = PERSONAL_CONFIG.timeline.map((t, i) => `
    <div class="timeline-item reveal" data-stagger="${Math.min(i, 5)}">
      <span class="timeline-dot" aria-hidden="true"></span>
      <div class="timeline-card">
        <span class="timeline-year">${t.year}</span>
        <h3 class="timeline-title">${t.title}</h3>
        <p class="timeline-org">${t.org}</p>
        <p class="timeline-desc">${t.desc}</p>
      </div>
    </div>`).join("");
}

/* =========================================================
   5. IMAGE ERROR FALLBACK
   ========================================================= */
function handleImageErrors() {
  $$("img").forEach((img) => {
    const applyFallback = () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = "1";
      img.onerror = null;
      img.src = placeholderSVG(img.alt || "Image");
      img.classList.add("img-fallback");
    };

    img.addEventListener("error", applyFallback, { once: true });

    // Already broken before listener attached?
    if (img.complete && img.naturalWidth === 0 && img.src) applyFallback();
  });
}

/* =========================================================
   6. THEME TOGGLE
   ========================================================= */
let nightSky = null;

function getStoredTheme() {
  const stored = localStorage.getItem("portfolio-theme");
  if (stored === "light" || stored === "dark") return stored;
  return PERSONAL_CONFIG.nightMode.defaultTheme || "dark";
}

function applyTheme(theme, persist = true) {
  document.documentElement.setAttribute("data-theme", theme);
  if (persist) localStorage.setItem("portfolio-theme", theme);

  const btn = $("#theme-toggle");
  if (btn) {
    btn.setAttribute("aria-label",
      theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  }

  // Night sky only runs in dark mode
  if (nightSky) {
    if (theme === "dark" && PERSONAL_CONFIG.nightMode.enabled) nightSky.start();
    else nightSky.stop();
  }
}

function initThemeToggle() {
  applyTheme(getStoredTheme(), false);

  const btn = $("#theme-toggle");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });
}

/* =========================================================
   7. MOBILE NAVIGATION
   ========================================================= */
function initMobileNav() {
  const toggle = $("#nav-toggle");
  const links = $("#nav-links");
  if (!toggle || !links) return;

  const close = () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close on link click
  links.addEventListener("click", (e) => {
    if (e.target.closest("a")) close();
  });

  // Close on outside click
  document.addEventListener("click", (e) => {
    if (!links.classList.contains("open")) return;
    if (links.contains(e.target) || toggle.contains(e.target)) return;
    close();
  });

  // Close on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

/* =========================================================
   8. TYPING ANIMATION
   ========================================================= */
function initTyping() {
  const el = $("#typed-text");
  if (!el) return;

  const words = [PERSONAL_CONFIG.profession, PERSONAL_CONFIG.secondaryProfession]
    .filter(Boolean);
  if (!words.length) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) {
    el.textContent = words[0];
    return;
  }

  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const current = words[wordIndex];

    if (!deleting) {
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(tick, 1800);
        return;
      }
      setTimeout(tick, 85);
    } else {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(tick, 350);
        return;
      }
      setTimeout(tick, 45);
    }
  }

  tick();
}

/* =========================================================
   9. SCROLL REVEAL
   ========================================================= */
let revealObserver = null;

function initRevealObserver() {
  if (!("IntersectionObserver" in window)) {
    $$(".reveal").forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) {
    $$(".reveal").forEach((el) => el.classList.add("is-visible"));
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  observeAllReveals();
}

function observeAllReveals() {
  if (!revealObserver) return;
  $$(".reveal").forEach((el) => {
    if (!el.classList.contains("is-visible")) revealObserver.observe(el);
  });
}

/* =========================================================
   10. ACTIVE NAV INDICATOR
   ========================================================= */
function initActiveNav() {
  const sections = $$("section[id]");
  const links = $$(".nav-link");
  if (!sections.length || !links.length) return;

  if (!("IntersectionObserver" in window)) return;

  const map = {};
  links.forEach((l) => {
    const href = l.getAttribute("href");
    if (href && href.startsWith("#")) map[href.slice(1)] = l;
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          links.forEach((l) => l.classList.remove("active"));
          if (map[id]) map[id].classList.add("active");
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );

  sections.forEach((s) => observer.observe(s));
}

/* =========================================================
   11. HEADER SCROLL STATE + BACK TO TOP
   ========================================================= */
function initScrollUI() {
  const header = $("#site-header");
  const backToTop = $("#back-to-top");

  const onScroll = () => {
    const y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("scrolled", y > 40);
    if (backToTop) backToTop.classList.toggle("visible", y > 500);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    });
  }
}

/* =========================================================
   12. CONTACT FORM VALIDATION + MAILTO FALLBACK
   ========================================================= */
function initContactForm() {
  const form = $("#contact-form");
  if (!form) return;

  const status = $("#form-status");
  const fields = {
    name: form.querySelector("#name"),
    email: form.querySelector("#email"),
    subject: form.querySelector("#subject"),
    message: form.querySelector("#message"),
  };

  const setError = (field, msg) => {
    const group = field.closest(".form-group");
    const errorEl = group ? group.querySelector(".form-error") : null;
    if (group) group.classList.toggle("has-error", Boolean(msg));
    if (errorEl) errorEl.textContent = msg || "";
  };

  const validators = {
    name: (v) => (!v.trim() ? "Please enter your name." : ""),
    email: (v) => {
      if (!v.trim()) return "Please enter your email.";
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      return re.test(v.trim()) ? "" : "Please enter a valid email address.";
    },
    subject: (v) => (!v.trim() ? "Please add a subject." : ""),
    message: (v) => {
      if (!v.trim()) return "Please write a message.";
      if (v.trim().length < 10) return "Message is a bit short — add a little more detail.";
      return "";
    },
  };

  const validateField = (key) => {
    const field = fields[key];
    if (!field) return "";
    const msg = validators[key](field.value);
    setError(field, msg);
    return msg;
  };

  // Live validation on blur
  Object.keys(fields).forEach((key) => {
    const field = fields[key];
    if (!field) return;
    field.addEventListener("blur", () => validateField(key));
    field.addEventListener("input", () => {
      if (field.closest(".form-group")?.classList.contains("has-error")) {
        validateField(key);
      }
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let firstInvalid = null;
    let valid = true;

    Object.keys(fields).forEach((key) => {
      const msg = validateField(key);
      if (msg) {
        valid = false;
        if (!firstInvalid) firstInvalid = fields[key];
      }
    });

    if (!valid) {
      if (status) {
        status.textContent = "Please fix the highlighted fields.";
        status.style.color = "#f87171";
      }
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Build a mailto link — opens the user's email client.
    const to = PERSONAL_CONFIG.email;
    const subject = encodeURIComponent(fields.subject.value.trim());
    const body = encodeURIComponent(
      `Name: ${fields.name.value.trim()}\n` +
      `Email: ${fields.email.value.trim()}\n\n` +
      fields.message.value.trim()
    );

    if (status) {
      status.style.color = "var(--accent)";
      status.textContent = "Opening your email app with the message pre-filled…";
    }

    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;

    // Reset shortly after — the user's client handles the rest.
    setTimeout(() => {
      form.reset();
      if (status) {
        status.textContent = "If nothing opened, email me directly at " + to + ".";
      }
    }, 1800);
  });
}

/* =========================================================
   13. NIGHT SKY CANVAS
   ========================================================= */
function createNightSky() {
  const canvas = $("#night-sky-canvas");
  if (!canvas) return null;

  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const state = {
    W: 0,
    H: 0,
    dpr: 1,
    stars: [],
    shooting: [],
    running: false,
    rafId: null,
    lastTime: 0,
    nextShootAt: 0,
    bgEnabled: PERSONAL_CONFIG.animations.background !== false,
  };

  function resize() {
    state.dpr = Math.min(window.devicePixelRatio || 1, 2);
    state.W = window.innerWidth;
    state.H = window.innerHeight;

    canvas.width = Math.floor(state.W * state.dpr);
    canvas.height = Math.floor(state.H * state.dpr);
    canvas.style.width = state.W + "px";
    canvas.style.height = state.H + "px";

    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    createStars();
    drawStatic();
  }

  function createStars() {
    const area = state.W * state.H;
    const count = Math.max(90, Math.min(340, Math.floor(area / 6200)));
    const stars = [];

    for (let i = 0; i < count; i++) {
      const blue = Math.random() < 0.26;
      stars.push({
        x: Math.random() * state.W,
        y: Math.random() * state.H,
        r: Math.random() * 1.5 + 0.35,
        baseAlpha: Math.random() * 0.65 + 0.30,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.9 + 0.35,
        driftX: (Math.random() - 0.5) * 0.10,
        driftY: (Math.random() - 0.5) * 0.10,
        color: blue ? "185, 205, 255" : "255, 255, 255",
      });
    }

    state.stars = stars;
  }

  function drawStatic() {
    ctx.clearRect(0, 0, state.W, state.H);
    for (const s of state.stars) {
      ctx.beginPath();
      ctx.fillStyle = `rgba(${s.color}, ${s.baseAlpha.toFixed(3)})`;
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function spawnShootingStar() {
    if (!PERSONAL_CONFIG.nightMode.shootingStars) return;

    const fromLeft = Math.random() < 0.5;
    const speed = 9 + Math.random() * 6;
    const x = fromLeft ? -40 : state.W + 40;
    const y = Math.random() * state.H * 0.45;

    state.shooting.push({
      x,
      y,
      vx: (fromLeft ? 1 : -1) * speed,
      vy: speed * (0.45 + Math.random() * 0.35),
      life: 0,
      maxLife: 55 + Math.random() * 40,
    });
  }

  function draw(now) {
    if (!state.running) return;

    ctx.clearRect(0, 0, state.W, state.H);
    const t = now;

    /* --- Twinkling + drifting stars --- */
    for (const s of state.stars) {
      s.x += s.driftX;
      s.y += s.driftY;

      if (s.x < -2) s.x = state.W + 2;
      if (s.x > state.W + 2) s.x = -2;
      if (s.y < -2) s.y = state.H + 2;
      if (s.y > state.H + 2) s.y = -2;

      const twinkle = 0.62 + 0.38 * Math.sin((t * 0.001 * s.speed) + s.phase);
      const alpha = Math.max(0, Math.min(1, s.baseAlpha * twinkle));

      ctx.beginPath();
      ctx.fillStyle = `rgba(${s.color}, ${alpha.toFixed(3)})`;
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    /* --- Shooting stars --- */
    if (now > state.nextShootAt && state.shooting.length < 3) {
      spawnShootingStar();
      state.nextShootAt = now + 3500 + Math.random() * 6500;
    }

    for (let i = state.shooting.length - 1; i >= 0; i--) {
      const sh = state.shooting[i];
      sh.x += sh.vx;
      sh.y += sh.vy;
      sh.life += 1;

      const p = sh.life / sh.maxLife;
      const alpha = Math.sin(Math.PI * p) * 0.92;

      const tailX = sh.x - sh.vx * 9;
      const tailY = sh.y - sh.vy * 9;
      const grad = ctx.createLinearGradient(sh.x, sh.y, tailX, tailY);
      grad.addColorStop(0, `rgba(255,255,255,${alpha.toFixed(3)})`);
      grad.addColorStop(1, "rgba(255,255,255,0)");

      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(sh.x, sh.y);
      ctx.lineTo(tailX, tailY);
      ctx.stroke();

      // small bright head
      ctx.beginPath();
      ctx.fillStyle = `rgba(255,255,255,${(alpha * 0.9).toFixed(3)})`;
      ctx.arc(sh.x, sh.y, 1.6, 0, Math.PI * 2);
      ctx.fill();

      if (p >= 1) state.shooting.splice(i, 1);
    }

    state.rafId = requestAnimationFrame(draw);
  }

  function start() {
    if (state.running) return;
    if (prefersReduced || !state.bgEnabled) {
      // Draw a calm, static sky
      resize();
      return;
    }
    state.running = true;
    state.nextShootAt = performance.now() + 2500;
    state.rafId = requestAnimationFrame(draw);
  }

  function stop() {
    state.running = false;
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
    ctx.clearRect(0, 0, state.W, state.H);
  }

  // Rebuild on resize (debounced)
  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (document.documentElement.getAttribute("data-theme") === "dark") {
        resize();
        if (state.running) {
          // continue loop
        }
      }
    }, 180);
  });

  resize();

  return { start, stop };
}

/* =========================================================
   14. SUBTLE CURSOR FOLLOWER (desktop only)
   ========================================================= */
function initCursor() {
  if (PERSONAL_CONFIG.animations.cursor === false) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const dot = $("#cursor-dot");
  if (!dot) return;

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let active = false;

  window.addEventListener("mousemove", (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    if (!active) {
      active = true;
      currentX = targetX;
      currentY = targetY;
      tick();
    }
  }, { passive: true });

  document.addEventListener("mouseleave", () => { active = false; });

  function tick() {
    if (!active) return;
    currentX += (targetX - currentX) * 0.18;
    currentY += (targetY - currentY) * 0.18;
    dot.style.transform = `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`;
    requestAnimationFrame(tick);
  }
}

/* =========================================================
   15. SERVICE CARD SPOTLIGHT (mouse position glow)
   ========================================================= */
function initServiceSpotlight() {
  const cards = $$(".service-card");
  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--mx", x + "%");
      card.style.setProperty("--my", y + "%");
    });
  });
}

/* =========================================================
   16. SMOOTH SCROLL POLYFILL (for browsers without CSS support)
   ========================================================= */
function initSmoothScrollFallback() {
  if (PERSONAL_CONFIG.animations.smoothScroll === false) return;
  if ("scrollBehavior" in document.documentElement.style) return;

  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });
}

/* =========================================================
   17. BOOTSTRAP
   ========================================================= */
function init() {
  // 1. Theme variables from config
  applyThemeVariables();

  // 2. Populate static + dynamic content
  populateContent();
  renderSocials();
  renderSkills();
  renderServices();
  renderProjects();
  renderTimeline();

  // 3. Core behaviors
  initThemeToggle();
  initMobileNav();
  initTyping();
  initRevealObserver();
  initActiveNav();
  initScrollUI();
  initContactForm();
  initSmoothScrollFallback();

  // 4. Night sky
  nightSky = createNightSky();
  // Sync sky with the active theme
  applyTheme(getStoredTheme(), false);

  // 5. Image error handling (after DOM is filled)
  handleImageErrors();

  // 6. Cursor + service spotlight
  initCursor();
  initServiceSpotlight();

  // 7. Re-observe any dynamically added reveals (safety net)
  observeAllReveals();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}