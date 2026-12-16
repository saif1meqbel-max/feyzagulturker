/* ==========================================================
   EDITABLE CONTENT
   ========================================================== */

// BOOKING LINK: paste Feyzagül's Calendly or Cal.com link between the quotes,
// e.g. "https://cal.com/feyzagul/30min" or "https://calendly.com/feyzagul/30min".
// While it's empty, picking a day opens an email meeting request instead.
const BOOKING_URL = "https://calendly.com/feyzagulturkerr";

// CONTACT FORM (Formspree: free, 50 messages a month).
// 1. Sign up at https://formspree.io with the email the messages should go to.
// 2. Create a form and copy its endpoint, e.g. "https://formspree.io/f/abcdwxyz".
// 3. Put it between the quotes. While it's empty, the form opens the visitor's email app instead.
const FORM_ENDPOINT = "";

// VISITOR STATS (GoatCounter: free, no cookies, no cookie banner needed).
// 1. Sign up at https://www.goatcounter.com/signup and pick a code, e.g. "feyzagul".
// 2. Put that code between the quotes. Stats then appear at https://CODE.goatcounter.com
const GOATCOUNTER_CODE = "feyzagul";

// NO-MEETING DAYS: UK (England & Wales) bank holidays and Türkiye public holidays.
// Format "YYYY-MM-DD": "name". Add new years here when they're announced.
const HOLIDAYS = {
  "2026-12-25": "Christmas Day (UK)",
  "2026-12-28": "Boxing Day, substitute (UK)",
  "2027-01-01": "New Year's Day (UK & Türkiye)",
  "2027-03-08": "Ramazan Bayramı eve (Türkiye)",
  "2027-03-09": "Ramazan Bayramı (Türkiye)",
  "2027-03-10": "Ramazan Bayramı (Türkiye)",
  "2027-03-11": "Ramazan Bayramı (Türkiye)",
  "2027-03-26": "Good Friday (UK)",
  "2027-03-29": "Easter Monday (UK)",
  "2027-04-23": "National Sovereignty and Children's Day (Türkiye)",
  "2027-05-03": "Early May bank holiday (UK)",
  "2027-05-17": "Kurban Bayramı (Türkiye)",
  "2027-05-18": "Kurban Bayramı (Türkiye)",
  "2027-05-19": "Kurban Bayramı & Youth and Sports Day (Türkiye)",
  "2027-05-31": "Spring bank holiday (UK)",
  "2027-07-15": "Democracy and National Unity Day (Türkiye)",
  "2027-08-30": "Summer bank holiday (UK) & Victory Day (Türkiye)",
  "2027-10-28": "Republic Day eve (Türkiye)",
  "2027-10-29": "Republic Day (Türkiye)",
  "2027-12-27": "Christmas Day, substitute (UK)",
  "2027-12-28": "Boxing Day, substitute (UK)"
};

// Personality quiz. Each answer adds a point to one side of the world.
// Sides: brand, biz, culture, founder
/* ==========================================================
   COMPANY POP-UPS (the logo strip at the bottom of the page)
   Click a logo to see this. Edit the text freely.
   url: the company website. Leave it as "" to show "coming soon".
   ========================================================== */
const COMPANIES = {
  after: {
    name: "AFTER", img: "assets/img/logo-after.webp", url: "https://aftertaps.com",
    en: { role: "Founder · 2026", sum: "My own start-up concept: a smart vending machine for university campuses. Students pick a coffee, matcha or shake in an app and pay with a QR code. It made the Global Talent Hub top five in 2026." },
    tr: { role: "Kurucu · 2026", sum: "Kendi girişim fikrim: üniversite kampüsleri için akıllı bir otomat. Öğrenciler uygulamadan kahve, matcha ya da shake seçip QR kodla ödüyor. 2026'da Global Talent Hub'da ilk beşe girdi." }
  },
  olea: {
    name: "Olea Social", img: "assets/img/logo-olea.webp", url: "https://oleasocial.co.uk/",
    en: { role: "Hospitality Assistant · 2026", sum: "A Mediterranean restaurant and bar in Covent Garden, London. It serves Turkish, Spanish and Italian dishes in an olive-themed space with a garden dining room and a terrace." },
    tr: { role: "Misafirperverlik Asistanı · 2026", sum: "Londra Covent Garden'da bir Akdeniz restoranı ve barı. Zeytin temalı mekanında, bahçe salonu ve terasıyla Türk, İspanyol ve İtalyan yemekleri sunuyor." }
  },
  fnv: {
    name: "FNV Elektronik", img: "assets/img/logo-fnv.webp", url: "https://fnvelektronik.com",
    en: { role: "Marketing & Administrative Assistant (remote) · 2026 to now", sum: "A security systems provider working on projects around the world, including data centres, hospitals and government buildings." },
    tr: { role: "Pazarlama ve İdari Asistan (uzaktan) · 2026'dan beri", sum: "Dünya genelinde veri merkezleri, hastaneler ve kamu binaları gibi projelerde çalışan bir güvenlik sistemleri sağlayıcısı." }
  },
  carib: {
    name: "Caribbean Elective", img: "assets/img/logo-caribbean.webp", url: "https://caribbeanelective.com",
    en: { role: "Junior Business Consultant · Jan to Apr 2026", sum: "Runs four-week internship and volunteering placements in Saint Lucia, in areas like mental health, business, law and politics. I helped research the US market with a team spread across three countries." },
    tr: { role: "Junior İş Danışmanı · Ocak-Nisan 2026", sum: "Saint Lucia'da ruh sağlığı, iş, hukuk ve siyaset gibi alanlarda dört haftalık staj ve gönüllülük programları düzenliyor. Üç ülkeye yayılmış bir ekiple ABD pazarını araştırdım." }
  },
  ref: {
    name: "REF Yapı", img: "assets/img/logo-ref.webp", url: "https://refyapi.com",
    en: { role: "Marketing & Sales Intern · 2023 to 2025", sum: "An Istanbul company in the building sector, where I worked on marketing and sales from 2023 to 2025." },
    tr: { role: "Pazarlama ve Satış Stajyeri · 2023-2025", sum: "İstanbul'da yapı sektöründe bir şirket. 2023-2025 yılları arasında burada pazarlama ve satış üzerine çalıştım." }
  }
};

const QUIZ = [
  { q: "It's Saturday morning. What are you doing?", a: [
    ["Scrolling ads and judging the copywriting", "brand"],
    ["Reading the business news with a strong coffee", "biz"],
    ["At a record shop or a gallery", "culture"],
    ["Sketching a side hustle in your notes app", "founder"] ] },
  { q: "Pick a superpower.", a: [
    ["Knowing exactly what people want before they do", "brand"],
    ["Seeing the numbers behind everything", "biz"],
    ["Spotting the next big trend early", "culture"],
    ["Turning any idea into a plan by Monday", "founder"] ] },
  { q: "Your group project needs you. You take…", a: [
    ["The pitch deck and the storytelling", "brand"],
    ["The market research and the spreadsheet", "biz"],
    ["The look, the feel and the playlist", "culture"],
    ["The lead, obviously", "founder"] ] },
  { q: "Which headline would you click first?", a: [
    ["How a tiny brand went viral overnight", "brand"],
    ["Why this company is expanding into the US", "biz"],
    ["The artists changing music marketing", "culture"],
    ["She started with a vending machine. Now look.", "founder"] ] },
  { q: "Choose your drink.", a: [
    ["Something with beautiful packaging", "brand"],
    ["Whatever is fastest, there's a meeting", "biz"],
    ["A new place nobody has found yet", "culture"],
    ["One tap from a self-service machine", "founder"] ] }
];

const RESULTS = {
  brand:   { name: "The Storyteller",   label: "Brand & marketing",  text: "You see the story first. Brands, campaigns and the people they talk to are your thing. We'd get along very well." },
  biz:     { name: "The Strategist",    label: "Business thinking",  text: "You like knowing why things work. Give you a market and a question and you'll come back with an answer and a chart." },
  culture: { name: "The Culture Scout", label: "Music & culture",    text: "You notice what's next before everyone else. Creative industries, trends and art keep you curious." },
  founder: { name: "The Founder",       label: "Entrepreneurship",   text: "You can't see a problem without wanting to build something to fix it. Starting from scratch? Yes please." }
};

// "Get to know me" conversation cards. Questions you can ask Feyzagül.
const ASK = [
  "What made you want to start AFTER?",
  "Which brand do you think tells the best story right now?",
  "London or Istanbul: where do the best ideas happen?",
  "What's the last campaign that made you stop scrolling?",
  "What would you build if you had one year and no limits?",
  "What's on your playlist this week?",
  "What did consulting on a US expansion teach you?",
  "Which creative tool are you obsessed with lately?",
  "What's one trend you think is overrated?",
  "What does a perfect workday look like for you?"
];

/* ==========================================================
   BEHAVIOUR (no need to edit below)
   ========================================================== */
{
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- language: ?lang= in the URL wins, then the visitor's own toggle choice,
  // then their browser language (Turkish browsers get Turkish, everyone else English)
  const browserLang = ((navigator.languages && navigator.languages[0]) || navigator.language || "en").toLowerCase();
  let lang = browserLang.startsWith("tr") ? "tr" : "en";
  try { const saved = localStorage.getItem("fz-lang"); if (saved === "tr" || saved === "en") lang = saved; } catch {}
  { const q = new URLSearchParams(location.search).get("lang"); if (q === "tr" || q === "en") lang = q; }
  const t = s => (lang === "tr" && TR[s]) || s;
  const ui = k => UI[lang][k];
  const Q = () => lang === "tr" ? QUIZ_TR : QUIZ;
  const R = () => lang === "tr" ? RESULTS_TR : RESULTS;
  const A = () => lang === "tr" ? ASK_TR : ASK;
  const textNodes = [], attrNodes = [];
  {
    const norm = s => s.replace(/\s+/g, " ").trim();
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: n => n.parentElement.closest("script,style,svg,#qbody,#lang") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    let n;
    while ((n = w.nextNode())) {
      const key = norm(n.nodeValue);
      if (key && TR[key] !== undefined) textNodes.push({ n, key, raw: n.nodeValue });
    }
    document.querySelectorAll("[alt],[aria-label]").forEach(el => ["alt", "aria-label"].forEach(a => {
      const v = el.getAttribute(a); if (v && TR[v]) attrNodes.push({ el, a, key: v });
    }));
  }
  const applyLang = () => {
    document.documentElement.lang = lang;
    textNodes.forEach(o => {
      const lead = o.raw.match(/^\s*/)[0], trail = o.raw.match(/\s*$/)[0];
      o.n.nodeValue = lead + t(o.key) + trail;
    });
    attrNodes.forEach(o => o.el.setAttribute(o.a, t(o.key)));
    document.title = "Feyzagül Türker";
    document.querySelectorAll("#lang span").forEach(s => s.classList.toggle("on", s.dataset.l === lang));
  };

  // ---- nav: solid background, active link, progress bar
  const nav = $("#nav"), bar = $("#bar");
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle("solid", y > innerHeight * 0.7);
    bar.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const links = $$("#menu a[href^='#']:not(.btn)");
  const spy = new IntersectionObserver(es => {
    es.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["about", "universe", "projects", "fun", "connect"].forEach(id => { const s = document.getElementById(id); if (s) spy.observe(s); });

  // ---- mobile menu
  const burger = $("#burger"), menu = $("#menu");
  const setMenu = open => {
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", t(open ? "Close menu" : "Open menu"));
    document.body.style.overflow = open ? "hidden" : "";
  };
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  $$("#menu a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  // ---- reveal on scroll
  const revealer = new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); revealer.unobserve(e.target); } });
  }, { threshold: 0.12 });
  $$(".reveal").forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 70 + "ms";
    revealer.observe(el);
  });

  // ---- hero parallax on stickers (desktop only)
  const hero = $("#hero");
  if (!reduce && matchMedia("(pointer:fine)").matches) {
    const layers = $$(".hero-art .badge, .blob");
    hero.addEventListener("pointermove", e => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      layers.forEach((l, i) => { const d = (i + 1) * 8; l.style.translate = `${x * d}px ${y * d}px`; });
    });
  }

  // ---- case study dialogs
  $$("[data-open]").forEach(btn => btn.addEventListener("click", () => {
    const d = document.getElementById(btn.dataset.open);
    if (d && d.showModal) { d.showModal(); document.body.style.overflow = "hidden"; }
  }));
  $$("dialog.case").forEach(d => {
    d.addEventListener("click", e => { if (e.target === d || e.target.closest("[data-close]")) d.close(); });
    d.addEventListener("close", () => { document.body.style.overflow = ""; });
  });

  // ---- company pop-ups from the logo strip
  const coDlg = $("#coDlg");
  let coKey = null;
  const fillCo = () => {
    const c = COMPANIES[coKey]; if (!c) return;
    const txt = c[lang] || c.en;
    $("#coImg").src = c.img; $("#coImg").alt = c.name;
    $("#coName").textContent = c.name;
    $("#coRole").textContent = txt.role;
    $("#coSum").textContent = txt.sum;
    const link = $("#coLink");
    link.hidden = !c.url; $("#coSoon").hidden = !!c.url;
    if (c.url) { link.href = c.url; link.dataset.track = "site-" + coKey; }
    coDlg.querySelector(".co-logo").className = "co-logo co-" + coKey;
  };
  $$("[data-co]").forEach(b => b.addEventListener("click", () => {
    coKey = b.dataset.co; fillCo();
    if (coDlg.showModal) { coDlg.showModal(); document.body.style.overflow = "hidden"; }
  }));
  coDlg.addEventListener("click", e => { if (e.target === coDlg || e.target.closest("[data-close]")) coDlg.close(); });
  coDlg.addEventListener("close", () => { document.body.style.overflow = ""; });

  // ---- DJ record: drag the vinyl to scratch it, it spins back up when you let go
  const vinyl = $("#vinyl");
  if (vinyl) {
    const BASE = reduce ? 0 : 60; // degrees per second when nobody touches it
    let angle = 0, vel = BASE, dragging = false, lastA = 0, lastT = 0, prev = performance.now();
    let ac = null, gain = null, filt = null, src = null;
    const startSound = () => {
      try {
        if (!ac) {
          ac = new (window.AudioContext || window.webkitAudioContext)();
          const buf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), d = buf.getChannelData(0);
          for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
          src = ac.createBufferSource(); src.buffer = buf; src.loop = true;
          filt = ac.createBiquadFilter(); filt.type = "bandpass"; filt.Q.value = 2.5; filt.frequency.value = 900;
          gain = ac.createGain(); gain.gain.value = 0;
          src.connect(filt).connect(gain).connect(ac.destination); src.start();
        }
        if (ac.state === "suspended") ac.resume();
      } catch { ac = null; }
    };
    const scratch = v => {
      if (!ac || !gain) return;
      const s = Math.min(Math.abs(v) / 900, 1), t = ac.currentTime;
      gain.gain.setTargetAtTime(dragging ? s * 0.35 : 0, t, 0.02);
      filt.frequency.setTargetAtTime(500 + s * 2500, t, 0.02);
    };
    const angleAt = e => { const r = vinyl.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI; };
    vinyl.addEventListener("pointerdown", e => {
      dragging = true; vinyl.classList.add("grab"); vinyl.setPointerCapture(e.pointerId);
      lastA = angleAt(e); lastT = performance.now(); vel = 0; startSound(); track("vinyl-scratch");
    });
    vinyl.addEventListener("pointermove", e => {
      if (!dragging) return;
      const a = angleAt(e), now = performance.now();
      let d = a - lastA; if (d > 180) d -= 360; if (d < -180) d += 360;
      const dt = Math.max((now - lastT) / 1000, 0.008);
      angle += d; vel = vel * 0.5 + (d / dt) * 0.5; lastA = a; lastT = now;
      scratch(vel);
    });
    const release = () => { if (!dragging) return; dragging = false; vinyl.classList.remove("grab"); scratch(0); };
    vinyl.addEventListener("pointerup", release); vinyl.addEventListener("pointercancel", release);
    const loop = now => {
      const dt = Math.min((now - prev) / 1000, 0.05); prev = now;
      if (!dragging) { vel += (BASE - vel) * Math.min(1, dt * 1.8); angle += vel * dt; }
      else if (now - lastT > 60) { vel *= 0.8; scratch(vel); }
      vinyl.style.transform = `rotate(${angle % 360}deg)`;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  // ---- video in Creative Experiments: plays while the gallery is open
  const vid = $(".vid video"), vbtn = $(".vid-btn");
  if (vid) {
    const setBtn = () => { const p = vid.paused; vbtn.textContent = p ? "▶" : "❚❚"; vbtn.setAttribute("aria-label", t(p ? "Play video" : "Pause video")); };
    const play = () => { const pr = vid.play(); if (pr && pr.catch) pr.catch(() => {}); };
    const dlg = $("#case-exp");
    new MutationObserver(() => { if (dlg.open && !reduce) play(); else vid.pause(); }).observe(dlg, { attributes: true, attributeFilter: ["open"] });
    vid.addEventListener("play", setBtn); vid.addEventListener("pause", setBtn);
    vbtn.addEventListener("click", () => { vid.paused ? play() : vid.pause(); });
    vid.addEventListener("click", () => { vid.paused ? play() : vid.pause(); });
    setBtn();
  }

  // ---- gallery prev/next
  const gal = $("#gallery");
  const step = dir => {
    const w = gal.querySelector("figure").getBoundingClientRect().width + 16;
    gal.scrollBy({ left: dir * w, behavior: reduce ? "auto" : "smooth" });
  };
  $("#gprev").addEventListener("click", () => step(-1));
  $("#gnext").addEventListener("click", () => step(1));
  gal.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  });

  // ---- personality quiz with score tracking
  const qbody = $("#qbody"), qcount = $("#qcount"), qbar = $("#qbar");
  let qi = 0, score = {};
  const resetScore = () => { score = { brand: 0, biz: 0, culture: 0, founder: 0 }; };
  resetScore();

  const showQ = () => {
    const item = Q()[qi];
    qcount.textContent = `${qi + 1} / ${Q().length}`;
    qbar.style.width = ((qi + 1) / Q().length) * 100 + "%";
    qbody.innerHTML = `<p class="qtext"></p><div class="opts"></div>`;
    qbody.querySelector(".qtext").textContent = item.q;
    const opts = qbody.querySelector(".opts");
    item.a.forEach(([label, side]) => {
      const b = document.createElement("button");
      b.className = "opt"; b.type = "button"; b.textContent = label;
      b.addEventListener("click", () => {
        $$(".opt", opts).forEach(o => o.disabled = true);
        b.classList.add("pick");
        score[side]++;
        setTimeout(() => { qi++; qi < Q().length ? showQ() : showResult(); }, reduce ? 0 : 380);
      });
      opts.appendChild(b);
    });
    
  };

  const showResult = () => {
    const order = Object.keys(score).sort((a, b) => score[b] - score[a]);
    const RS = R(), top = RS[order[0]];
    if (qi >= Q().length && !showResult.sent) { showResult.sent = true; track("quiz-result-" + order[0]); }
    qcount.textContent = ui("done");
    qbar.style.width = "100%";
    qbody.innerHTML = `<div class="result"><p class="qtext">${ui("youAre")}</p><h4></h4><p class="rtext"></p>
      <div class="scores">${Object.keys(RS).map(k => `<div class="score"><span>${RS[k].label}</span><span class="t"><i data-w="${(score[k] / QUIZ.length) * 100}"></i></span><span>${score[k]}/${QUIZ.length}</span></div>`).join("")}</div>
      <button class="btn btn-y" type="button" id="again">${ui("again")}</button></div>`;
    qbody.querySelector("h4").textContent = top.name;
    qbody.querySelector(".rtext").textContent = top.text + ui("me");
    requestAnimationFrame(() => setTimeout(() => $$(".score i", qbody).forEach(i => i.style.width = i.dataset.w + "%"), 60));
    $("#again").addEventListener("click", () => { qi = 0; showResult.sent = false; resetScore(); showQ(); });
  };
  showQ();

  // ---- conversation cards
  const card = $("#askcard");
  let last = -1;
  $("#shuffle").addEventListener("click", () => {
    const list = A();
    let n; do { n = Math.floor(Math.random() * list.length); } while (n === last && list.length > 1);
    last = n;
    card.classList.remove("flip"); void card.offsetWidth; card.classList.add("flip");
    setTimeout(() => { card.firstElementChild.textContent = list[n]; }, reduce ? 0 : 250);
  });

  // ---- sticker board: drag + tap to flip
  const board = $("#board");
  const stickers = $$(".stk", board);
  const place = () => {
    const W = board.clientWidth, H = board.clientHeight, narrow = W < 640;
    const spots = narrow
      ? [[.04,.03],[.5,.1],[.06,.27],[.48,.36],[.05,.55],[.5,.66]]
      : [[.04,.08],[.3,.5],[.5,.06],[.68,.42],[.1,.6],[.78,.06]];
    stickers.forEach((s, i) => {
      const [px, py] = spots[i % spots.length];
      const x = Math.min(px * W, W - s.offsetWidth - 8), y = Math.min(py * H, H - s.offsetHeight - 8);
      s.style.left = x + "px"; s.style.top = y + "px";
      s.style.rotate = ((i % 2 ? 1 : -1) * (3 + (i * 2) % 7)) + "deg";
    });
  };
  place();
  let resizeT; addEventListener("resize", () => { clearTimeout(resizeT); resizeT = setTimeout(place, 150); });

  let z = 10;
  stickers.forEach(s => {
    let sx, sy, ox, oy, moved = false, dragging = false;
    s.addEventListener("pointerdown", e => {
      dragging = true; moved = false;
      sx = e.clientX; sy = e.clientY; ox = s.offsetLeft; oy = s.offsetTop;
      s.style.zIndex = ++z; s.setPointerCapture(e.pointerId);
    });
    s.addEventListener("pointermove", e => {
      if (!dragging) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) + Math.abs(dy) > 5) moved = true;
      const maxX = board.clientWidth - s.offsetWidth, maxY = board.clientHeight - s.offsetHeight;
      s.style.left = Math.max(0, Math.min(maxX, ox + dx)) + "px";
      s.style.top = Math.max(0, Math.min(maxY, oy + dy)) + "px";
    });
    const end = () => { dragging = false; };
    s.addEventListener("pointerup", end);
    s.addEventListener("pointercancel", end);
    s.addEventListener("click", () => { if (!moved) s.classList.toggle("flipped"); moved = false; });
  });

  // ---- copy email
  const copy = $("#copy");
  copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(copy.dataset.email); copy.textContent = ui("copied"); }
    catch { copy.textContent = ui("copyFail"); }
    setTimeout(() => copy.textContent = t("Copy"), 2200);
  });

  // ---- collaboration form: builds an email to Feyzagül
  let topic = t("A job opportunity");
  $$(".pill").forEach(p => p.addEventListener("click", () => {
    $$(".pill").forEach(x => x.classList.remove("on")); p.classList.add("on"); topic = p.textContent;
  }));
  const fnote = $("#fnote"), fsend = $("#fsend");
  $("#collab").addEventListener("submit", async e => {
    e.preventDefault();
    const form = e.target;
    const name = $("#fname").value.trim(), from = $("#femail").value.trim(), msg = $("#fmsg").value.trim();
    const email = copy.dataset.email;
    const subject = topic + " | " + ui("from") + " " + name;
    const mailto = () => { fnote.textContent = ui("opening")(email); location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg + "\n\n" + name + "\n" + from)}`; };
    if (!FORM_ENDPOINT) return mailto();
    if (form._gotcha.value) return; // spam bot filled the hidden box
    fsend.disabled = true; fnote.className = "form-note"; fnote.textContent = ui("sending");
    try {
      const r = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email: from, topic, message: msg, _subject: subject, language: lang }) });
      if (!r.ok) throw new Error(r.status);
      form.reset(); fnote.className = "form-note ok"; fnote.textContent = ui("sent")(name.split(" ")[0]);
      track("form-sent");
    } catch {
      fnote.className = "form-note err"; fnote.textContent = ui("sendFail")(email);
    } finally { fsend.disabled = false; }
  });

  // ---- 60-second version
  const quickDlg = $("#quickDlg"), fab = $("#quickFab");
  if (BOOKING_URL) $("#quickBook").href = BOOKING_URL;
  $$("[data-quick]").forEach(b => b.addEventListener("click", () => {
    if (quickDlg.showModal) { quickDlg.showModal(); document.body.style.overflow = "hidden"; }
  }));
  quickDlg.addEventListener("click", e => { if (e.target === quickDlg || e.target.closest("[data-close]")) quickDlg.close(); });
  quickDlg.addEventListener("close", () => { document.body.style.overflow = ""; });
  if ("IntersectionObserver" in window) {
    let pastHero = false, atEnd = false;
    const upd = () => fab.classList.toggle("show", pastHero && !atEnd);
    new IntersectionObserver(([en]) => { pastHero = !en.isIntersecting; upd(); }).observe($("#hero"));
    new IntersectionObserver(([en]) => { atEnd = en.isIntersecting; upd(); }).observe($("#connect"));
  }

  // ---- booking calendar: month view from this month to December next year, weekdays only
  const calGrid = $("#calGrid"), bookBtn = $("#bookBtn"), bookNote = $("#bookNote");
  let picked = null;
  const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const locale = () => lang === "tr" ? "tr-TR" : "en-GB";
  const ukToday = () => { let d; try { d = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/London" })); } catch { d = new Date(); } d.setHours(0, 0, 0, 0); return d; };
  const now0 = ukToday();
  const firstMonth = new Date(now0.getFullYear(), now0.getMonth(), 1);
  const lastMonth = new Date(now0.getFullYear() + 1, 11, 1); // December next year
  let view = new Date(firstMonth);
  const renderCal = () => {
    const today = ukToday();
    const dows = [...Array(7)].map((_, i) => new Date(2024, 0, 1 + i).toLocaleDateString(locale(), { weekday: "short" }));
    let html = dows.map(d => `<span class="cal-dow" aria-hidden="true">${d}</span>`).join("");
    const y = view.getFullYear(), m = view.getMonth();
    const lead = (new Date(y, m, 1).getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate();
    for (let i = 0; i < lead; i++) html += `<span class="cal-blank"></span>`;
    for (let n = 1; n <= days; n++) {
      const d = new Date(y, m, n);
      const key = ymd(d), hol = HOLIDAYS[key];
      const off = d < today || d.getDay() === 0 || d.getDay() === 6 || !!hol;
      let label = d.toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long", year: "numeric" });
      if (hol) label += ", " + ui("holiday") + ": " + hol;
      html += `<button type="button" class="day${key === ymd(today) ? " today" : ""}${hol && d >= today ? " hol" : ""}${picked === key ? " on" : ""}" data-d="${key}" aria-label="${label}"${hol ? ` title="${hol}"` : ""} aria-pressed="${picked === key}" ${off ? "disabled" : ""}>${n}</button>`;
    }
    calGrid.innerHTML = html;
    $("#calMonth").textContent = view.toLocaleDateString(locale(), { month: "long", year: "numeric" });
    $("#calPrev").disabled = view <= firstMonth;
    $("#calNext").disabled = view >= lastMonth;
    $("#calPrev").setAttribute("aria-label", t("Previous month"));
    $("#calNext").setAttribute("aria-label", t("Next month"));
    $("#calTz").textContent = ui("tz");
    updateBook();
  };
  const moveMonth = step => {
    const nx = new Date(view.getFullYear(), view.getMonth() + step, 1);
    if (nx < firstMonth || nx > lastMonth) return;
    view = nx; renderCal();
  };
  $("#calPrev").addEventListener("click", () => moveMonth(-1));
  $("#calNext").addEventListener("click", () => moveMonth(1));
  // swipe left/right on the calendar to change month
  let sx0 = null;
  calGrid.addEventListener("touchstart", e => { sx0 = e.touches[0].clientX; }, { passive: true });
  calGrid.addEventListener("touchend", e => {
    if (sx0 === null) return; const dx = e.changedTouches[0].clientX - sx0; sx0 = null;
    if (Math.abs(dx) > 50) moveMonth(dx < 0 ? 1 : -1);
  });
  const updateBook = () => {
    if (!picked) { bookBtn.textContent = t("Pick a time ✦"); bookNote.textContent = ui("pickDay"); return; }
    const d = new Date(picked + "T12:00:00");
    const nice = d.toLocaleDateString(locale(), { weekday: "short", day: "numeric", month: "short" });
    bookBtn.textContent = `${ui("bookOn")} ${nice} ✦`;
    bookNote.textContent = BOOKING_URL ? ui("opensCal") : ui("viaEmail");
  };
  calGrid.addEventListener("click", e => {
    const b = e.target.closest(".day"); if (!b || b.disabled) return;
    picked = b.dataset.d; renderCal();
    calGrid.querySelector(`[data-d="${picked}"]`).focus();
  });
  bookBtn.addEventListener("click", () => {
    if (!picked) { bookNote.textContent = ui("pickFirst"); const f = calGrid.querySelector(".day:not(:disabled)"); if (f) f.focus(); return; }
    if (BOOKING_URL) {
      const u = new URL(BOOKING_URL);
      u.searchParams.set("date", picked); u.searchParams.set("month", picked.slice(0, 7));
      const a = document.createElement("a"); a.href = u.toString(); a.target = "_blank"; a.rel = "noopener"; a.click();
    } else {
      const email = copy.dataset.email;
      const d = new Date(picked + "T12:00:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
      location.href = `mailto:${email}?subject=${encodeURIComponent("Meeting request: new project, " + d)}&body=${encodeURIComponent("Hi Feyzagül,\n\nI'd love to talk about a new project. Would " + d + " work for a 30-minute call? Times that suit me:\n\n")}`;
      bookNote.textContent = ui("opening")(email);
    }
  });
  renderCal();

  // nav "Book a meeting" follows the booking link above
  if (BOOKING_URL) $("#navBook").href = BOOKING_URL;


  // ---- visitor stats: page views + which buttons people click
  const track = name => { try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: "click/" + name, title: name, event: true }); } catch {} };
  if (GOATCOUNTER_CODE && !/claude|localhost|127\.0\.0\.1/.test(location.hostname)) {
    const gc = document.createElement("script");
    gc.async = true; gc.src = "https://gc.zgo.at/count.js";
    gc.dataset.goatcounter = `https://${GOATCOUNTER_CODE}.goatcounter.com/count`;
    document.body.appendChild(gc);
  }
  document.addEventListener("click", e => {
    const el = e.target.closest("[data-track],[data-open],#bookBtn,#lang,#shuffle,#again,.stk");
    if (!el) return;
    const name = el.dataset.track || (el.dataset.open ? "open-" + el.dataset.open : el.id ? el.id : "sticker");
    track(name);
  });

  // ---- language toggle
  const switchLang = () => {
    lang = lang === "en" ? "tr" : "en";
    try { localStorage.setItem("fz-lang", lang); } catch {}
    applyLang();
    qi < Q().length ? showQ() : showResult();
    card.firstElementChild.textContent = t("Ready when you are.");
    const on = document.querySelector(".pill.on"); if (on) topic = on.textContent;
    $("#fnote").textContent = "";
    renderCal();
    if (coKey) fillCo();
  };
  $("#lang").addEventListener("click", switchLang);
  if (lang === "tr") { applyLang(); showQ(); const on = document.querySelector(".pill.on"); if (on) topic = on.textContent; }
  else applyLang();
}
