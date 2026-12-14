/* =====================================================================
   Raddha Caterers — site script (vanilla JS, no build step)
   Shared header/footer, navigation, menu explorer, package estimator,
   gallery lightbox, FAQ accordion, WhatsApp lead generation.
   ===================================================================== */
(function () {
  "use strict";

  /* -------------------------------------------------------------------
     1. SITE SETTINGS — edit these values; every page updates.
     ------------------------------------------------------------------- */
  const SITE = {
    name: "Raddha Caterers",
    tagline: "Your Trust Is Our Symbol",
    phones: ["+91 98257 11701", "+91 70162 88161"],
    whatsapp: "919825711701",               // country code + number, digits only
    email: "radhacaterers1@gmail.com",
    website: "www.raddhacaterers.com",
    address: ["G2, Jay Swaminarayan Apt,", "Swaminarayan ni chal, Rudhnathpura Road,", "Surat – 395003, Gujarat"],
    mapQuery: "Rudhnathpura Road, Surat, Gujarat 395003",
    hours: "",                               // e.g. "Mon–Sun · 9:00 AM – 9:00 PM" (left blank: not stated in the menu book)
    fssai: "",                               // add your FSSAI licence number to show the badge
    heroVideo: "",                           // e.g. "./assets/videos/hero.mp4" — muted ambient loop for the home hero
    /* Event films for gallery.html. Use a YouTube ID or a local mp4:
       { title: "Wedding buffet, Vesu", youtube: "dQw4w9WgXcQ" }
       { title: "Live dosa counter", src: "./assets/videos/dosa.mp4", poster: "./assets/images/food/idli-vada-sambhar.jpg" } */
    videos: [],
    /* Real customer reviews only. Example shape:
       { name: "Customer name", event: "Wedding reception · Adajan", text: "Their words…", rating: 5 } */
    testimonials: [],
    googleReviewsUrl: "https://www.google.com/search?q=Raddha+Caterers+Surat+reviews"
  };
  window.RADDHA_SITE = SITE;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const tel = (p) => "tel:" + p.replace(/[^\d+]/g, "");
  const waLink = (text) => "https://wa.me/" + SITE.whatsapp + (text ? "?text=" + encodeURIComponent(text) : "");
  const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* -------------------------------------------------------------------
     2. ICONS
     ------------------------------------------------------------------- */
  const I = {
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.86 9.86 0 0 0 12.04 2Zm5.8 14.06c-.24.68-1.42 1.3-1.96 1.35-.5.05-.98.23-3.3-.69-2.79-1.1-4.55-3.95-4.69-4.13-.14-.18-1.12-1.49-1.12-2.84 0-1.35.71-2.01.96-2.29.25-.27.55-.34.73-.34h.52c.17 0 .4-.06.62.48.24.56.8 1.94.87 2.08.07.14.12.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.29-.12.56.16.27.71 1.17 1.52 1.9 1.05.93 1.93 1.22 2.2 1.36.27.14.43.12.59-.07.16-.18.68-.79.86-1.07.18-.27.36-.23.61-.14.25.09 1.59.75 1.86.89.27.14.45.2.52.32.07.11.07.66-.17 1.35Z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    calc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h8"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0-5-5m5 5 5-5M4 21h16"/></svg>'
  };
  window.RADDHA_ICONS = I;

  /* -------------------------------------------------------------------
     3. SHARED LAYOUT (header, drawer, footer, quick actions)
     ------------------------------------------------------------------- */
  const NAV = [
    ["index.html", "Home"], ["about.html", "About"], ["services.html", "Services"], ["menus.html", "Menus"],
    ["packages.html", "Packages"], ["gallery.html", "Gallery"], ["rules.html", "Terms & FAQ"], ["contact.html", "Contact"]
  ];
  const current = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const isCurrent = (href) => href === current || (current === "" && href === "index.html");
  const quickMsg = "Namaste Raddha Caterers! I'd like to enquire about catering for my event.";

  function renderLayout() {
    const header = $("#site-header");
    if (header) {
      header.outerHTML = `
      <header class="site-header" id="top-header">
        <div class="container bar">
          <a class="brand" href="./index.html" aria-label="Raddha Caterers — home">
            <img src="./assets/images/logo.png" alt="Raddha Caterers" width="420" height="182" />
          </a>
          <nav class="nav" aria-label="Main">
            ${NAV.map(([h, t]) => `<a href="./${h}"${isCurrent(h) ? ' aria-current="page"' : ""}>${t}</a>`).join("")}
          </nav>
          <a class="btn btn--sm header-cta" href="./packages.html#estimator">${I.calc}<span>Get a Quote</span></a>
          <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="drawer">${I.menu}</button>
        </div>
      </header>
      <div class="drawer-backdrop" data-close-drawer></div>
      <aside class="drawer" id="drawer" aria-label="Mobile menu" aria-hidden="true">
        <div class="drawer-head">
          <img src="./assets/images/logo.png" alt="Raddha Caterers" />
          <button class="menu-toggle" type="button" aria-label="Close menu" data-close-drawer>${I.close}</button>
        </div>
        <nav>${NAV.map(([h, t]) => `<a href="./${h}"${isCurrent(h) ? ' aria-current="page"' : ""}>${t}<span aria-hidden="true">›</span></a>`).join("")}</nav>
        <div class="drawer-foot">
          <a class="btn btn--wa btn--block" href="${waLink(quickMsg)}" target="_blank" rel="noopener">${I.wa}WhatsApp Us</a>
          <a class="btn btn--ghost btn--block" href="${tel(SITE.phones[0])}">${I.phone}${SITE.phones[0]}</a>
        </div>
      </aside>`;
    }

    const footer = $("#site-footer");
    if (footer) {
      footer.outerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <img class="footer-logo" src="./assets/images/logo-white.png" alt="Raddha Caterers" loading="lazy" />
              <p class="mt-2" style="color:#d9c3a3;max-width:34ch">${esc(SITE.tagline)}. Pure-vegetarian wedding &amp; event catering in Surat — Gujarati, Kathiyawadi, Punjabi and global live counters.</p>
              ${SITE.fssai ? `<p class="mt-2" style="font-size:.82rem;color:#c9b08d">FSSAI Lic. No. ${esc(SITE.fssai)}</p>` : ""}
              <div class="flex-wrap-gap mt-3">
                <a class="btn btn--wa btn--sm" href="${waLink(quickMsg)}" target="_blank" rel="noopener">${I.wa}WhatsApp</a>
                <a class="btn btn--ghost-light btn--sm" href="./assets/raddha-caterers-menu-book.pdf" download>${I.download}Menu Book (PDF)</a>
              </div>
            </div>
            <div>
              <h4>Explore</h4>
              <ul>${NAV.map(([h, t]) => `<li><a href="./${h}">${t}</a></li>`).join("")}</ul>
            </div>
            <div>
              <h4>We Cater</h4>
              <ul>
                <li><a href="./services.html#weddings">Weddings &amp; Receptions</a></li>
                <li><a href="./services.html#engagements">Engagement &amp; Ring Ceremony</a></li>
                <li><a href="./services.html#family">Simant, Vastu &amp; Birthdays</a></li>
                <li><a href="./services.html#corporate">Corporate Events</a></li>
                <li><a href="./services.html#community">Festive &amp; Community</a></li>
                <li><a href="./services.html#outdoor">Outdoor &amp; Destination</a></li>
              </ul>
            </div>
            <div>
              <h4>Contact</h4>
              <ul>
                <li>${SITE.address.join(" ")}</li>
                ${SITE.phones.map((p) => `<li><a href="${tel(p)}">${p}</a></li>`).join("")}
                <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
                <li><a href="https://${SITE.website}" rel="noopener">${SITE.website}</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© <span data-year></span> Raddha Caterers, Surat. All rights reserved.</span>
            <span>Pure Veg · Jain &amp; Swaminarayan preparation on request</span>
          </div>
        </div>
      </footer>
      <nav class="quickbar" aria-label="Quick actions">
        <a href="${tel(SITE.phones[0])}">${I.phone}<span>Call</span></a>
        <a href="./packages.html#estimator">${I.calc}<span>Estimate</span></a>
        <a class="wa" href="${waLink(quickMsg)}" target="_blank" rel="noopener">${I.wa}<span>WhatsApp</span></a>
      </nav>
      <a class="wa-float" href="${waLink(quickMsg)}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${I.wa}</a>`;
    }

    $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
    $$("[data-wa]").forEach((a) => { a.href = waLink(a.dataset.wa || quickMsg); a.target = "_blank"; a.rel = "noopener"; });
    $$("[data-tel]").forEach((a) => { const p = SITE.phones[+a.dataset.tel || 0]; a.href = tel(p); if (!a.textContent.trim()) a.textContent = p; });
    $$("[data-icon]").forEach((el) => { el.insertAdjacentHTML("afterbegin", I[el.dataset.icon] || ""); });
  }

  function initHeader() {
    const header = $("#top-header");
    if (!header) return;
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const drawer = $("#drawer");
    const openBtn = $(".bar .menu-toggle");
    const setOpen = (open) => {
      document.documentElement.classList.toggle("drawer-open", open);
      document.body.classList.toggle("drawer-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      openBtn.setAttribute("aria-expanded", String(open));
      if (open) { const f = $("nav a", drawer); f && f.focus(); } else { openBtn.focus(); }
    };
    openBtn.addEventListener("click", () => setOpen(true));
    $$("[data-close-drawer]").forEach((b) => b.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && document.body.classList.contains("drawer-open")) setOpen(false); });
  }

  /* Zero broken images: swap any failed image for the brand motif. */
  function initImageFallback() {
    const fallback = "./assets/images/motif-kalash.png";
    document.addEventListener("error", (e) => {
      const img = e.target;
      if (img.tagName !== "IMG" || img.dataset.failed) return;
      img.dataset.failed = "1";
      img.src = fallback;
      img.classList.add("img-fallback");
    }, true);
    /* images that failed before this script ran */
    window.addEventListener("load", () => $$("img").forEach((img) => {
      if (img.getAttribute("src") && img.complete && img.naturalWidth === 0 && !img.dataset.failed) {
        img.dataset.failed = "1"; img.src = fallback; img.classList.add("img-fallback");
      }
    }));
  }

  function initReveal() {
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach((el) => io.observe(el));
  }

  /* -------------------------------------------------------------------
     4. MENU HELPERS (shared by home, menus, packages)
     ------------------------------------------------------------------- */
  const MENU = window.RADDHA_MENU || [];
  const PACKAGES = window.RADDHA_PACKAGES || [];
  const splitItems = (g) => g.items.split("|").map((s) => s.trim()).filter(Boolean);
  const totalDishes = () => MENU.reduce((n, c) => n + c.groups.reduce((m, g) => m + splitItems(g).length, 0), 0);
  const liveCounterCount = () => MENU.filter((c) => c.live).reduce((n, c) => n + c.groups.length, 0) + 1; // + Live Sweets
  /* Dishes without root vegetables / onion / garlic can usually be made Jain — confirmed at booking. */
  const NON_JAIN = /\b(aloo|bataka|bateta|potato|poteto|onion|pyaz|kanda|kandi|kand|garlic|lasan|lasaniya|lasooni|ratalu|suran|gajar|carrot|beet|shakkariya|mushroom|ginger|mogri|mulli|undhiyu|fries|fry|chips|waffers|rosti|samosa|vadapav|dabeli|bhaji|schezwan|manchurian)\b/i;
  const isJainFriendly = (name) => !NON_JAIN.test(name);

  function initStats() {
    $$("[data-stat]").forEach((el) => {
      const key = el.dataset.stat;
      const val = key === "dishes" ? totalDishes() : key === "live" ? liveCounterCount() : key === "packages" ? PACKAGES.length : key === "from" ? Math.min(...PACKAGES.map((p) => p.rate)) : +el.dataset.value || 0;
      const prefix = el.dataset.prefix || "", suffix = el.dataset.suffix || "";
      if (!("IntersectionObserver" in window)) { el.textContent = prefix + val.toLocaleString("en-IN") + suffix; return; }
      el.textContent = prefix + "0" + suffix;
      const io = new IntersectionObserver((ents) => {
        if (!ents[0].isIntersecting) return;
        io.disconnect();
        const t0 = performance.now(), dur = 1400;
        const step = (t) => {
          const p = Math.min(1, (t - t0) / dur), eased = 1 - Math.pow(1 - p, 3);
          el.textContent = prefix + Math.round(val * eased).toLocaleString("en-IN") + suffix;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
      io.observe(el);
    });
  }

  /* -------------------------------------------------------------------
     5. HOME — hero slideshow / video, testimonials
     ------------------------------------------------------------------- */
  function initHero() {
    const media = $(".hero-media");
    if (!media) return;
    if (SITE.heroVideo) {
      const v = document.createElement("video");
      Object.assign(v, { muted: true, autoplay: true, loop: true, playsInline: true, poster: media.dataset.poster || "" });
      v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
      v.innerHTML = `<source src="${SITE.heroVideo}" type="video/mp4">`;
      v.addEventListener("error", () => v.remove(), true);
      media.appendChild(v);
      return;
    }
    const slides = $$(".slide", media);
    const dots = $(".hero-dots");
    if (slides.length < 2) { slides[0] && slides[0].classList.add("is-active"); return; }
    let i = 0, timer;
    if (dots) dots.innerHTML = slides.map((_, k) => `<button type="button" aria-label="Show slide ${k + 1}"></button>`).join("");
    const show = (k) => {
      slides[i].classList.remove("is-active"); dots && dots.children[i].classList.remove("is-active");
      i = (k + slides.length) % slides.length;
      slides[i].classList.add("is-active"); dots && dots.children[i].classList.add("is-active");
    };
    slides[0].classList.add("is-active"); dots && dots.children[0].classList.add("is-active");
    const play = () => { clearInterval(timer); timer = setInterval(() => show(i + 1), 6000); };
    dots && $$("button", dots).forEach((b, k) => b.addEventListener("click", () => { show(k); play(); }));
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) play();
  }

  function initTestimonials() {
    const wrap = $("#testimonials");
    if (!wrap) return;
    if (SITE.testimonials.length) {
      wrap.innerHTML = SITE.testimonials.map((t, k) => `
        <figure class="card testi reveal" data-delay="${k % 3}">
          <div class="stars" aria-label="${t.rating || 5} out of 5">${"★".repeat(t.rating || 5)}</div>
          <blockquote>${esc(t.text)}</blockquote>
          <figcaption><div class="who">${esc(t.name)}</div><div class="meta">${esc(t.event || "")}</div></figcaption>
        </figure>`).join("");
    } else {
      wrap.innerHTML = `
        <div class="card testi reveal" style="grid-column:1/-1;text-align:center;padding:2.4rem">
          <h3 style="font-size:1.5rem">Hosted an event with us?</h3>
          <p class="muted mt-1" style="max-width:56ch;margin-inline:auto">We'd be grateful for a few words about the food and service. Your review helps other Surat families plan with confidence.</p>
          <div class="flex-wrap-gap mt-3" style="justify-content:center">
            <a class="btn" href="${SITE.googleReviewsUrl}" target="_blank" rel="noopener">Read &amp; write reviews</a>
            <a class="btn btn--wa" href="${waLink("Namaste! Sharing feedback about the catering at our event: ")}" target="_blank" rel="noopener">${I.wa}Send feedback on WhatsApp</a>
          </div>
        </div>`;
    }
  }

  /* -------------------------------------------------------------------
     6. MENUS — tabbed, searchable explorer
     ------------------------------------------------------------------- */
  function initMenuExplorer() {
    const root = $("#menu-explorer");
    if (!root) return;
    const tabs = $("#menu-tabs"), list = $("#menu-list"), search = $("#menu-search");
    const filters = $$("[data-filter]");
    const state = { cat: (location.hash || "").replace("#", "") || "all", q: "", f: new Set() };
    if (!MENU.some((c) => c.id === state.cat)) state.cat = "all";

    const countCat = (c) => c.groups.reduce((n, g) => n + splitItems(g).length, 0);
    tabs.innerHTML = `<button class="tab" role="tab" data-cat="all">All Menus<span class="count">${totalDishes()}</span></button>` +
      MENU.map((c) => `<button class="tab" role="tab" data-cat="${c.id}">${esc(c.name)}<span class="count">${countCat(c)}</span></button>`).join("");

    const hl = (name) => {
      if (!state.q) return esc(name);
      const i = name.toLowerCase().indexOf(state.q);
      if (i < 0) return esc(name);
      return esc(name.slice(0, i)) + "<mark>" + esc(name.slice(i, i + state.q.length)) + "</mark>" + esc(name.slice(i + state.q.length));
    };

    function render() {
      $$(".tab", tabs).forEach((t) => t.setAttribute("aria-selected", String(t.dataset.cat === state.cat)));
      let html = "", shown = 0;
      MENU.forEach((c) => {
        if (state.cat !== "all" && c.id !== state.cat) return;
        let groupsHtml = "";
        c.groups.forEach((g) => {
          const items = splitItems(g).filter((name) => {
            if (state.q && !name.toLowerCase().includes(state.q)) return false;
            if (state.f.has("chef") && !g.special) return false;
            if (state.f.has("jain") && !isJainFriendly(name)) return false;
            if (state.f.has("farali") && !g.farali) return false;
            if (state.f.has("live") && !(c.live || g.special)) return false;
            return true;
          });
          if (!items.length) return;
          shown += items.length;
          groupsHtml += `
            <div class="menu-group">
              <h3>${esc(g.name)} ${g.special ? '<span class="badge badge--chef">Chef\'s Special</span>' : ""}${g.farali ? '<span class="badge badge--farali">Farali / Vrat</span>' : ""}${c.live ? '<span class="badge badge--live">Live Counter</span>' : ""}</h3>
              ${g.note ? `<p class="note">${esc(g.note)}</p>` : ""}
              <ul class="dish-list">${items.map((n) => `
                <li class="dish"><span>${hl(n)}</span><span class="badges">${isJainFriendly(n) ? '<span class="badge badge--jain" title="Jain preparation available on request">Jain</span>' : ""}</span></li>`).join("")}
              </ul>
            </div>`;
        });
        if (!groupsHtml) return;
        html += `
          <section class="menu-cat" id="cat-${c.id}" aria-labelledby="h-${c.id}">
            <div class="menu-cat-head">
              <div class="arch"><img src="./assets/images/food/${c.img}" alt="${esc(c.name)} by Raddha Caterers" loading="lazy" /></div>
              <div>
                <span class="badge badge--veg">Pure Veg</span>
                <h2 id="h-${c.id}" class="mt-1">${esc(c.name)}</h2>
                <div class="gu" lang="gu">${esc(c.gu || "")}</div>
              </div>
            </div>
            ${groupsHtml}
          </section>`;
      });
      list.innerHTML = html || `<div class="menu-empty"><h3>No dishes match “${esc(state.q)}”.</h3><p class="mt-1">Try another spelling — or ask us on WhatsApp, we customise menus all the time.</p></div>`;
      const live = $("#menu-count");
      if (live) live.textContent = `${shown} dish${shown === 1 ? "" : "es"} shown`;
    }

    tabs.addEventListener("click", (e) => {
      const b = e.target.closest(".tab"); if (!b) return;
      state.cat = b.dataset.cat;
      history.replaceState(null, "", state.cat === "all" ? location.pathname : "#" + state.cat);
      render();
      b.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
      const top = root.getBoundingClientRect().top + window.scrollY - 70;
      if (window.scrollY > top) window.scrollTo({ top, behavior: "smooth" });
    });
    let t;
    search.addEventListener("input", () => { clearTimeout(t); t = setTimeout(() => { state.q = search.value.trim().toLowerCase(); if (state.q) state.cat = "all"; render(); }, 120); });
    filters.forEach((b) => b.addEventListener("click", () => {
      const k = b.dataset.filter;
      state.f.has(k) ? state.f.delete(k) : state.f.add(k);
      b.setAttribute("aria-pressed", String(state.f.has(k)));
      render();
    }));
    render();
  }

  /* -------------------------------------------------------------------
     7. PACKAGES — cards, comparison table, estimator
     ------------------------------------------------------------------- */
  function initPackages() {
    const cards = $("#package-cards");
    if (cards) {
      cards.innerHTML = PACKAGES.map((p, k) => `
        <article class="card pkg reveal${p.popular ? " pkg--popular" : ""}" data-delay="${k % 3}">
          ${p.popular ? '<span class="ribbon">POPULAR</span>' : ""}
          <div class="pkg-head">
            <div class="tag">${esc(p.tag)}</div>
            <h3>${esc(p.name)}</h3>
            <div class="price">${inr(p.rate)} <small>/ plate*</small></div>
          </div>
          <ul>${Object.entries(p.items).map(([k2, v]) => `<li><span>${esc(k2)}</span><b>${v === true ? "✓" : v}</b></li>`).join("")}</ul>
          <div class="pkg-foot"><a class="btn btn--block" href="#estimator" data-pick="${p.id}">Estimate ${esc(p.name)}</a></div>
        </article>`).join("");
    }
    const table = $("#package-table");
    if (table) {
      const rows = window.RADDHA_PACKAGE_ROWS || [];
      table.innerHTML = `<caption class="sr-only">Number of items per course in each package</caption>
        <thead><tr><th scope="col">Course</th>${PACKAGES.map((p) => `<th scope="col">${esc(p.name)}<span>${inr(p.rate)}</span></th>`).join("")}</tr></thead>
        <tbody>${rows.map((r) => `<tr><th scope="row" style="font-weight:600;text-align:left">${esc(r)}</th>${PACKAGES.map((p) => {
          const v = p.items[r];
          return `<td>${v === undefined ? '<span class="dash" aria-label="Not included">—</span>' : v === true ? "✓" : `<b>${v}</b>`}</td>`;
        }).join("")}</tr>`).join("")}</tbody>`;
    }
    initEstimator();
  }

  function initEstimator() {
    const form = $("#estimator-form");
    if (!form) return;
    const pkgWrap = $("#est-packages");
    pkgWrap.innerHTML = PACKAGES.map((p) => `
      <label class="choice"><input type="radio" name="package" value="${p.id}" ${p.popular ? "checked" : ""}><span>${esc(p.name)}<br><small style="font-weight:700;color:var(--red)">${inr(p.rate)}</small></span></label>`).join("");

    const guests = $("#est-guests"), guestsNum = $("#est-guests-num");
    const sync = (from, to) => { to.value = from.value; update(); };
    guests.addEventListener("input", () => sync(guests, guestsNum));
    guestsNum.addEventListener("input", () => { if (+guestsNum.value >= +guests.min) guests.value = Math.min(+guestsNum.value, +guests.max); update(); });
    form.addEventListener("change", update);

    $$("[data-pick]").forEach((a) => a.addEventListener("click", () => {
      const r = $(`input[name=package][value="${a.dataset.pick}"]`, form);
      if (r) { r.checked = true; update(); }
    }));

    function data() {
      const fd = new FormData(form);
      const pkg = PACKAGES.find((p) => String(p.id) === fd.get("package")) || PACKAGES[0];
      const n = Math.max(0, parseInt(guestsNum.value, 10) || 0);
      return {
        event: fd.get("event") || "Event", date: fd.get("date") || "", meal: fd.get("meal") || "",
        pkg, n, addons: fd.getAll("addons"), extras: fd.getAll("extras"), area: fd.get("area") || ""
      };
    }

    function update() {
      const d = data(), base = d.pkg.rate * d.n;
      $("#sum-event").textContent = d.event + (d.date ? " · " + new Date(d.date + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "");
      $("#sum-meal").textContent = d.meal || "—";
      $("#sum-pkg").textContent = `${d.pkg.name} · ${inr(d.pkg.rate)}/plate`;
      $("#sum-guests").textContent = d.n.toLocaleString("en-IN") + " guests";
      $("#sum-total").textContent = inr(base);
      $("#sum-addons").textContent = d.addons.length ? d.addons.join(", ") : "None selected";
      $("#sum-extras").textContent = d.extras.length ? d.extras.join(", ") : "None selected";
      $("#pay-1").textContent = inr(base * 0.25);
      $("#pay-2").textContent = inr(base * 0.5);
      $("#pay-3").textContent = inr(base * 0.25);
      const msg = buildMsg(d, base);
      $("#est-wa").href = waLink(msg);
      const q = new URLSearchParams({ event: d.event, guests: d.n, package: d.pkg.name, date: d.date, meal: d.meal, addons: d.addons.join(", "), extras: d.extras.join(", "), area: d.area });
      $("#est-form-link").href = "./contact.html?" + q.toString() + "#inquiry";
    }

    function buildMsg(d, base) {
      return [
        "Namaste Raddha Caterers! Please share a quote for:",
        `• Event: ${d.event}`,
        d.date ? `• Date: ${d.date}` : "",
        d.meal ? `• Meal: ${d.meal}` : "",
        d.area ? `• Venue area: ${d.area}` : "",
        `• Guests: ${d.n}`,
        `• Package: ${d.pkg.name} (₹${d.pkg.rate}/plate)`,
        d.addons.length ? `• Extra live counters: ${d.addons.join(", ")}` : "",
        d.extras.length ? `• Extras: ${d.extras.join(", ")}` : "",
        `• Website estimate (food only, before taxes): ${inr(base)}`
      ].filter(Boolean).join("\n");
    }
    update();
  }

  /* -------------------------------------------------------------------
     8. FAQ accordion
     ------------------------------------------------------------------- */
  function initFAQ() {
    $$(".faq-item").forEach((item, k) => {
      const q = $(".faq-q", item), a = $(".faq-a", item);
      const id = "faq-a-" + k;
      a.id = id; q.setAttribute("aria-controls", id); q.setAttribute("aria-expanded", "false");
      if (!$(".plus", q)) q.insertAdjacentHTML("beforeend", '<span class="plus" aria-hidden="true">+</span>');
      q.addEventListener("click", () => {
        const open = !item.classList.contains("open");
        item.classList.toggle("open", open);
        q.setAttribute("aria-expanded", String(open));
      });
    });
  }

  /* -------------------------------------------------------------------
     9. GALLERY — filter, lightbox, videos
     ------------------------------------------------------------------- */
  function initGallery() {
    const grid = $("#gallery-grid");
    if (!grid) return;
    const items = $$(".g-item", grid);
    $$("[data-gfilter]").forEach((b) => b.addEventListener("click", () => {
      const f = b.dataset.gfilter;
      $$("[data-gfilter]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      items.forEach((it) => it.classList.toggle("hide", f !== "all" && !it.dataset.cat.split(" ").includes(f)));
    }));

    const lb = $("#lightbox"), lbImg = $("img", lb), lbCap = $("figcaption", lb);
    let idx = 0, lastFocus;
    const visible = () => items.filter((it) => !it.classList.contains("hide"));
    const open = (it) => {
      const vis = visible(); idx = vis.indexOf(it);
      const img = $("img", it);
      lbImg.src = img.currentSrc || img.src; lbImg.alt = img.alt;
      lbCap.textContent = $("figcaption", it) ? $("figcaption", it).textContent : img.alt;
      lastFocus = document.activeElement;
      lb.classList.add("open"); lb.setAttribute("aria-hidden", "false");
      $(".lb-close", lb).focus();
    };
    const close = () => { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); lastFocus && lastFocus.focus(); };
    const go = (dir) => { const vis = visible(); open(vis[(idx + dir + vis.length) % vis.length]); };
    items.forEach((it) => it.addEventListener("click", () => open(it)));
    $(".lb-close", lb).addEventListener("click", close);
    $(".lb-prev", lb).addEventListener("click", () => go(-1));
    $(".lb-next", lb).addEventListener("click", () => go(1));
    lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    });
    let x0 = null;
    lb.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
    lb.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); x0 = null; });
  }

  function initVideos() {
    const wrap = $("#video-grid");
    if (!wrap) return;
    const fallbackCards = [
      { title: "Live counters in action", poster: "./assets/images/food/buffet-live-counter.jpg" },
      { title: "Wedding buffet set-up", poster: "./assets/images/food/paneer-tikka.jpg" },
      { title: "Chaat & farsan stations", poster: "./assets/images/food/pani-puri.jpg" }
    ];
    if (!SITE.videos.length) {
      wrap.innerHTML = fallbackCards.map((v) => `
        <article class="card video-card reveal">
          <div class="video-frame" style="background-image:url('${v.poster}')">
            <a class="play" href="${waLink("Namaste! Could you share videos of your recent event set-ups (" + v.title + ")?")}" target="_blank" rel="noopener" aria-label="Request video on WhatsApp">${I.play}</a>
          </div>
          <div class="card-body"><h3>${esc(v.title)}</h3><p>Ask us on WhatsApp and we'll send recent event videos straight to your phone.</p></div>
        </article>`).join("");
      return;
    }
    wrap.innerHTML = SITE.videos.map((v, k) => {
      const poster = v.poster || (v.youtube ? `https://i.ytimg.com/vi/${v.youtube}/hqdefault.jpg` : "./assets/images/food/buffet-live-counter.jpg");
      return `
        <article class="card video-card reveal" data-delay="${k % 3}">
          <div class="video-frame" style="background-image:url('${poster}')" data-yt="${v.youtube || ""}" data-src="${v.src || ""}">
            <button class="play" type="button" aria-label="Play: ${esc(v.title)}">${I.play}</button>
          </div>
          <div class="card-body"><h3>${esc(v.title)}</h3></div>
        </article>`;
    }).join("");
    $$(".video-frame", wrap).forEach((f) => $(".play", f).addEventListener("click", () => {
      if (f.dataset.yt) {
        f.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${f.dataset.yt}?autoplay=1&rel=0" title="Raddha Caterers event video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
      } else if (f.dataset.src) {
        f.innerHTML = `<video src="${f.dataset.src}" controls autoplay playsinline></video>`;
      }
    }));
  }

  /* -------------------------------------------------------------------
     10. CONTACT — validated inquiry form → WhatsApp / email
     ------------------------------------------------------------------- */
  function initInquiry() {
    const form = $("#inquiry-form");
    if (!form) return;
    const params = new URLSearchParams(location.search);
    ["event", "guests", "package", "date", "meal", "area"].forEach((k) => {
      const el = form.elements[k]; const v = params.get(k);
      if (el && v) el.value = v;
    });
    const extra = [params.get("addons") && "Extra live counters: " + params.get("addons"), params.get("extras") && "Extras: " + params.get("extras")].filter(Boolean).join("\n");
    if (extra && form.elements.message) form.elements.message.value = extra;
    const dateEl = form.elements.date;
    if (dateEl) dateEl.min = new Date().toISOString().slice(0, 10);

    const rules = {
      name: (v) => v.trim().length >= 2 || "Please enter your name.",
      phone: (v) => /^(\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/.test(v.trim()) || "Enter a valid 10-digit Indian mobile number.",
      email: (v) => !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || "That email doesn't look right.",
      event: (v) => !!v || "Choose the type of event.",
      date: (v) => !!v || "Pick your event date.",
      guests: (v) => (+v >= 10) || "Approximate guest count (10 or more)."
    };
    const check = (name) => {
      const el = form.elements[name]; if (!el || !rules[name]) return true;
      const res = rules[name](el.value);
      const field = el.closest(".field");
      field.classList.toggle("invalid", res !== true);
      if (res !== true) $(".error", field).textContent = res;
      return res === true;
    };
    Object.keys(rules).forEach((n) => form.elements[n] && form.elements[n].addEventListener("blur", () => check(n)));

    const compose = () => {
      const f = form.elements;
      return [
        "Namaste Raddha Caterers! New event inquiry:",
        `• Name: ${f.name.value.trim()}`,
        `• Mobile: ${f.phone.value.trim()}`,
        f.email.value.trim() ? `• Email: ${f.email.value.trim()}` : "",
        `• Event: ${f.event.value}`,
        `• Date: ${f.date.value}`,
        f.meal.value ? `• Meal: ${f.meal.value}` : "",
        `• Guests: ${f.guests.value}`,
        f.package.value ? `• Package: ${f.package.value}` : "",
        f.area.value.trim() ? `• Venue / area: ${f.area.value.trim()}` : "",
        f.diet.value ? `• Preparation: ${f.diet.value}` : "",
        f.message.value.trim() ? `• Notes: ${f.message.value.trim()}` : ""
      ].filter(Boolean).join("\n");
    };
    const valid = () => Object.keys(rules).map(check).every(Boolean);

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!valid()) { const bad = $(".field.invalid input, .field.invalid select", form); bad && bad.focus(); return; }
      window.open(waLink(compose()), "_blank", "noopener");
      const s = $("#form-status"); s.classList.add("show");
      s.textContent = "WhatsApp is opening with your inquiry — just press send. We usually reply within a few hours.";
    });
    $("#send-email").addEventListener("click", () => {
      if (!valid()) return;
      location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Event inquiry – " + form.elements.event.value + " – " + form.elements.date.value)}&body=${encodeURIComponent(compose())}`;
    });
  }

  function initContactInfo() {
    const map = $("#map");
    if (map) map.src = "https://maps.google.com/maps?q=" + encodeURIComponent(SITE.mapQuery) + "&z=15&output=embed";
    const hours = $("#hours");
    if (hours) hours.textContent = SITE.hours || "Call or WhatsApp to check your event date — we respond to inquiries every day.";
  }

  /* -------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------- */
  initImageFallback();
  document.addEventListener("DOMContentLoaded", () => {
    renderLayout();
    initHeader();
    initHero();
    initStats();
    initTestimonials();
    initMenuExplorer();
    initPackages();
    initFAQ();
    initGallery();
    initVideos();
    initInquiry();
    initContactInfo();
    initReveal();
  });
})();
