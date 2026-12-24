// Atelier Nour — interactions: theme, menu, project filter + modal, tabs, form, reveal
(function () {
  "use strict";

  /* ---------- Project data (fictional) + generated SVG artwork ---------- */
  function art(variant, c1, c2, c3) {
    const shapes = {
      arches: `<path d="M180 450V210a150 150 0 0 1 300 0v240h-56V210a94 94 0 0 0-188 0v240z" fill="${c2}"/>
               <path d="M236 450V210a94 94 0 0 1 188 0v240z" fill="${c3}"/>
               <circle cx="520" cy="120" r="58" fill="#fff3d6" opacity=".9"/>`,
      grid: `<g fill="${c2}">${[0,1,2,3].map(i=>[0,1,2].map(j=>`<rect x="${110+i*120}" y="${90+j*115}" width="82" height="82" rx="4" opacity="${.45+((i+j)%3)*.25}"/>`).join("")).join("")}</g>
             <rect x="110" y="90" width="82" height="82" fill="${c3}"/>`,
      dome: `<path d="M130 450a200 200 0 0 1 400 0z" fill="${c2}"/>
             <path d="M205 450a125 125 0 0 1 250 0z" fill="${c3}"/>
             <rect x="322" y="120" width="16" height="80" fill="${c2}"/><circle cx="330" cy="108" r="16" fill="${c2}"/>`,
      steps: `<g fill="${c2}"><rect x="90" y="360" width="480" height="46"/><rect x="150" y="300" width="380" height="46" opacity=".8"/><rect x="210" y="240" width="280" height="46" opacity=".62"/><rect x="270" y="180" width="180" height="46" opacity=".45"/></g>
              <circle cx="520" cy="110" r="46" fill="#fff3d6"/>`,
      screen: `<g fill="${c2}">${Array.from({length:8},(_,i)=>`<rect x="${95+i*58}" y="80" width="26" height="370" rx="13" opacity="${.35+(i%4)*.18}"/>`).join("")}</g>
               <path d="M250 450V260a80 80 0 0 1 160 0v190h-40V260a40 40 0 0 0-80 0v190z" fill="${c3}"/>`,
      interior: `<rect x="110" y="90" width="440" height="360" fill="${c3}"/>
                 <path d="M240 450V230a90 90 0 0 1 180 0v220h-44V230a46 46 0 0 0-92 0v220z" fill="${c2}"/>
                 <rect x="130" y="380" width="180" height="26" rx="13" fill="${c2}"/><circle cx="470" cy="170" r="34" fill="#fff3d6"/>`
    };
    return `<svg viewBox="0 0 660 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><linearGradient id="g${variant}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c3}"/></linearGradient></defs>
      <rect width="660" height="500" fill="url(#g${variant})"/>
      ${shapes[variant] || shapes.arches}
      <rect y="450" width="660" height="50" fill="${c2}" opacity=".85"/>
    </svg>`;
  }

  const projects = [
    { title:"Courtyard House", category:"residential", label:"Residential", location:"New Cairo, Egypt", year:"2025", area:"420 m²", status:"Completed",
      desc:"A family home organised around a shaded courtyard. Thick lime-plastered walls, deep window reveals and a single olive tree keep the house cool and calm through the hottest months.",
      art:art("arches","#f3e7d3","#a97a4b","#e6cfa5") },
    { title:"Palm Library Pavilion", category:"cultural", label:"Cultural", location:"Alexandria, Egypt", year:"2024", area:"1,150 m²", status:"Completed",
      desc:"A public reading pavilion under a broad, low dome. Filtered daylight falls across long oak tables, while perforated screens borrow patterns from the city's mashrabiya tradition.",
      art:art("dome","#efe3cf","#8a5a33","#f8eedb") },
    { title:"Northlight Offices", category:"workplace", label:"Workplace", location:"Lisbon, Portugal", year:"2025", area:"3,400 m²", status:"Completed",
      desc:"A former warehouse reworked into a calm workplace: a regular grid of work bays, planted terraces on every floor, and meeting rooms that borrow light from the central atrium.",
      art:art("grid","#e9e2d2","#7d8c55","#f3e7d3") },
    { title:"Stone Steps Retreat", category:"residential", label:"Residential", location:"Fayoum, Egypt", year:"2023", area:"260 m²", status:"Completed",
      desc:"Terraced stone volumes step down toward the lake, each roof a garden for the room below. Local basalt and reclaimed timber keep the retreat rooted in its landscape.",
      art:art("steps","#f0e0c4","#7c532e","#e6cfa5") },
    { title:"Screen House Gallery", category:"cultural", label:"Cultural", location:"Marrakech, Morocco", year:"2026", area:"890 m²", status:"On site",
      desc:"A gallery wrapped in a rhythmic screen of terracotta fins. The screen shades the interior, frames views of the Atlas foothills, and glows softly at dusk.",
      art:art("screen","#f6e8d2","#b4653a","#5d3d22") },
    { title:"Apartment of Arches", category:"interior", label:"Interiors", location:"Zamalek, Cairo", year:"2024", area:"180 m²", status:"Completed",
      desc:"An interior renovation that carves a sequence of arched thresholds through a 1960s apartment, replacing corridors with enfilade rooms in lime plaster and walnut.",
      art:art("interior","#efe3cf","#a97a4b","#f8eedb") }
  ];

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const grid = document.getElementById("projectGrid");
  const status = document.getElementById("filterStatus");
  let visible = projects.slice();
  let currentIndex = 0;

  function renderProjects() {
    grid.innerHTML = visible.map((p, idx) => {
      const i = projects.indexOf(p);
      return `<button type="button" class="project-card" data-index="${i}" aria-haspopup="dialog" style="animation-delay:${idx * 70}ms">
        <span class="project-art">${p.art}</span>
        <span class="project-body">
          <span class="project-meta"><span>${p.label}</span><span>${p.year}</span></span>
          <h3>${p.title}</h3>
          <p>${p.location} — ${p.desc.split(".")[0]}.</p>
          <span class="project-open">View project →</span>
        </span>
      </button>`;
    }).join("");
    status.textContent = `Showing ${visible.length} project${visible.length === 1 ? "" : "s"}`;
    grid.querySelectorAll(".project-card").forEach((card) => {
      card.addEventListener("click", () => openModal(Number(card.dataset.index)));
    });
  }
  renderProjects();

  /* ---------- Filters ---------- */
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const f = btn.dataset.filter;
      visible = f === "all" ? projects.slice() : projects.filter((p) => p.category === f);
      renderProjects();
    });
  });

  /* ---------- Modal / lightbox ---------- */
  const backdrop = document.getElementById("modalBackdrop");
  const els = {
    art: document.getElementById("modalArt"), meta: document.getElementById("modalMeta"),
    title: document.getElementById("modalTitle"), desc: document.getElementById("modalDesc"),
    location: document.getElementById("modalLocation"), year: document.getElementById("modalYear"),
    area: document.getElementById("modalArea"), status: document.getElementById("modalStatus")
  };
  let lastFocus = null;

  function fillModal() {
    const p = projects[currentIndex];
    els.art.innerHTML = p.art;
    els.meta.textContent = `${p.label} · ${currentIndex + 1} of ${projects.length}`;
    els.title.textContent = p.title;
    els.desc.textContent = p.desc;
    els.location.textContent = p.location;
    els.year.textContent = p.year;
    els.area.textContent = p.area;
    els.status.textContent = p.status;
  }
  function openModal(i) {
    currentIndex = i;
    lastFocus = document.activeElement;
    fillModal();
    backdrop.hidden = false;
    document.body.classList.add("modal-open");
    document.getElementById("modalClose").focus();
  }
  function closeModal() {
    backdrop.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocus) lastFocus.focus();
  }
  document.getElementById("modalClose").addEventListener("click", closeModal);
  backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closeModal(); });
  document.getElementById("modalPrev").addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + projects.length) % projects.length; fillModal();
  });
  document.getElementById("modalNext").addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % projects.length; fillModal();
  });
  document.addEventListener("keydown", (e) => {
    if (backdrop.hidden) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowRight") document.getElementById("modalNext").click();
    if (e.key === "ArrowLeft") document.getElementById("modalPrev").click();
  });

  /* ---------- Theme toggle (persisted) ---------- */
  const themeBtn = document.getElementById("themeToggle");
  const themeLabel = themeBtn.querySelector(".theme-label");
  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    themeBtn.setAttribute("aria-pressed", String(theme === "dark"));
    themeLabel.textContent = theme === "dark" ? "Light" : "Dark";
    try { localStorage.setItem("atelier-nour-theme", theme); } catch (e) { /* private mode */ }
  }
  let saved = null;
  try { saved = localStorage.getItem("atelier-nour-theme"); } catch (e) { /* ignore */ }
  if (saved === "dark" || saved === "light") setTheme(saved);
  themeBtn.addEventListener("click", () =>
    setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));

  /* ---------- Mobile menu ---------- */
  const menuBtn = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
  }));

  /* ---------- Process tabs ---------- */
  const tabBtns = document.querySelectorAll(".tab-btn");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => { b.classList.remove("is-active"); b.setAttribute("aria-selected", "false"); });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      document.querySelectorAll(".tab-panel").forEach((panel) => {
        const active = panel.dataset.panel === btn.dataset.tab;
        panel.classList.toggle("is-active", active);
        panel.hidden = !active;
      });
    });
  });

  /* ---------- Contact form validation ---------- */
  const form = document.getElementById("contactForm");
  const error = document.getElementById("formError");
  const success = document.getElementById("formSuccess");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    success.hidden = true;
    let problem = "";
    if (name.length < 2) problem = "Please add your name so we know who we are writing to.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) problem = "Please enter a valid email address.";
    else if (message.length < 12) problem = "Tell us a little more about the project (at least a sentence).";
    if (problem) { error.textContent = problem; error.hidden = false; return; }
    error.hidden = true;
    success.textContent = `Thank you, ${name.split(" ")[0]} — your ${form.type.value.toLowerCase()} enquiry has been noted. We will reply to ${email} within three working days.`;
    success.hidden = false;
    form.reset();
  });

  /* ---------- Animated stat counters ---------- */
  function animateCount(el) {
    if (el.dataset.done) return;
    el.dataset.done = "1";
    const target = parseFloat(el.dataset.count);
    if (reduceMotion.matches) { el.textContent = target; return; }
    const start = performance.now(), duration = 1500;
    (function frame(now) {
      const p = Math.min(1, (now - start) / duration);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(frame);
    })(start);
  }

  /* ---------- Reveal on scroll + misc ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          entry.target.querySelectorAll("[data-count]").forEach(animateCount);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    document.querySelectorAll("[data-count]").forEach(animateCount);
  }
  setTimeout(() => {
    revealEls.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) {
        el.classList.add("is-visible");
        el.querySelectorAll("[data-count]").forEach(animateCount);
      }
    });
  }, 700);
  document.getElementById("year").textContent = new Date().getFullYear();
  document.getElementById("toTop").addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" }));

  /* ---------- Signature parallax: hero SVG layers drift at different depths ---------- */
  const heroVisual = document.querySelector(".hero-visual");
  const layers = heroVisual ? heroVisual.querySelectorAll(".parallax-layer") : [];
  const header = document.querySelector(".site-header");
  let pointerX = 0, pointerY = 0, parallaxTicking = false;
  function updateParallax() {
    parallaxTicking = false;
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
    if (reduceMotion.matches || !heroVisual) return;
    const r = heroVisual.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight) return;
    const progress = Math.min(1, Math.max(0, 1 - r.top / window.innerHeight));
    layers.forEach((layer) => {
      const depth = parseFloat(layer.dataset.depth) || 0;
      const y = (progress - 0.5) * depth + pointerY * depth * 0.35;
      const x = pointerX * depth * 0.45;
      layer.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    });
  }
  function queueParallax() {
    if (parallaxTicking) return;
    parallaxTicking = true;
    requestAnimationFrame(updateParallax);
  }
  window.addEventListener("scroll", queueParallax, { passive: true });
  window.addEventListener("resize", queueParallax);
  if (window.matchMedia("(pointer: fine)").matches) {
    document.querySelector(".hero").addEventListener("pointermove", (e) => {
      pointerX = e.clientX / window.innerWidth - 0.5;
      pointerY = e.clientY / window.innerHeight - 0.5;
      queueParallax();
    });
  }
  reduceMotion.addEventListener("change", () => {
    if (reduceMotion.matches) layers.forEach((l) => { l.style.transform = ""; });
    else queueParallax();
  });
  queueParallax();
})();
