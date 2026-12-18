// ---------------------------------------------------------------
// Recommendations, taken from LinkedIn.
// Each entry: { quote, name, role, relation }
// ---------------------------------------------------------------
const TESTIMONIALS = [
  {
    quote: [
      "I had the opportunity to work with Ali and he was always someone I could rely on to take ownership and follow things through.",
      "What stood out to me was that he never looked at development as just implementing requirements. He regularly brought technical ideas to the table, challenged existing approaches when he saw room for improvement, and genuinely cared about the quality of both the code and the final product.",
      "He is a responsible engineer with a strong technical mindset, a high sense of ownership, and a real concern for building products the right way. I really enjoyed working with him and would be happy to recommend him to any team looking for a dependable and thoughtful engineer.",
    ],
    name: "Mojtaba Taherzadeh",
    role: "Engineering Manager @ Digikala",
    relation: "Managed Ali directly at Snappfood",
  },
  {
    quote: [
      "I had the opportunity to work closely with Ali for about a year at Torob, where I was the Product Manager and he was an engineer on the team.",
      "Ali consistently impressed me with how quickly and effectively he handled complex requirements. He takes full ownership, from understanding the problem and researching solutions to architecture, implementation, and evaluation.",
      "A great example was our mapping infrastructure and Local Business Search. In less than two months, Ali built an in-house map tile server and reverse geocoding system from scratch, while also tackling several challenging technical problems around location-based business search and successfully turning them into a working product. He used AI effectively to accelerate his R&D and development process without compromising quality.",
      "Beyond his technical skills, Ali brings strong product thinking and genuinely cares about solving the right problem and creating value for users. He is reliable, curious, and someone I would gladly work with again.",
    ],
    name: "Ashkan Shahyadi",
    role: "Product Manager @ Aban Tether",
    relation: "Worked with Ali on the same team at Torob",
  },
  {
    quote: [
      "I really enjoyed working with Ali as a fellow Android Developer. He's passionate about what he does, always eager to learn, and brings great energy to the team. He's also a supportive and reliable teammate, and it was genuinely great working with him. I'd happily recommend Ali to any team!",
    ],
    name: "Forough Mirkarimzade",
    role: "Android Engineer @ Delivery Hero",
    relation: "Worked with Ali on the same team at MCI",
  },
];

// ---------------------------------------------------------------
// Work projects. To add a picture, drop a file with the name given in
// `image` into assets/work/. Until the file exists, the card shows
// its key metric instead, so nothing looks broken.
// ---------------------------------------------------------------
const COMPANIES = {
  torob: "Torob",
  snappfood: "Snappfood",
  mci: "Hamrahe Aval (MCI)",
  bitanik: "Bitanik System",
  freelance: "Freelance",
};

const LOGOS = {
  torob: "assets/logos/torob.png",
  snappfood: "assets/logos/snappfood.png",
  mci: "assets/logos/mci.png",
};

const WORK_PROJECTS = [
  {
    company: "torob", image: "assets/work/torob-map-tiles.png",
    title: "In-house map tiles & reverse geocoding",
    challenge: "Paid third-party map providers were a growing cost, and the requirements for a replacement were ambiguous.",
    solution: "Researched OpenStreetMap / OpenMapTiles, clarified the real requirements, and shipped tile-serving and reverse-geocoding services with Python, Bash, Kubernetes and Argo CD.",
    metric: "$92K", metricLabel: "saved per year", caseStudy: "#case-maps",
  },
  {
    company: "torob", image: "assets/work/torob-local-map.png",
    title: "GPU-accelerated local business map",
    challenge: "The map lagged with thousands of store markers in dense areas.",
    solution: "Moved from Leaflet's DOM rendering to MapLibre on the GPU with Next.js and TypeScript, adding backend-driven clustering, score-based POI prioritization, viewport fitting and search-on-map-move.",
    metric: "0 lag", metricLabel: "with thousands of POIs",
  },
  {
    company: "torob", image: "assets/work/torob-local-growth.png",
    title: "Local commerce growth & location prompt",
    challenge: "Grow discovery of nearby stores without cannibalizing online product traffic.",
    solution: "Owned the initiative end to end with AI-assisted discovery, design and frontend work, plus a contextual location prompt for in-store queries. Validated with A/B tests.",
    metric: "5×", metricLabel: "local store & product clicks", caseStudy: "#case-growth",
  },
  {
    company: "torob", image: "assets/work/torob-notifications.png",
    title: "End-to-end notification monitoring",
    challenge: "Android and backend bugs were silently breaking marketing push campaigns.",
    solution: "Built monitoring that tracked delivery and open events across the backend and Firebase Analytics, plus JUnit, Mockito and Espresso tests to catch the defects.",
    metric: "+70%", metricLabel: "notification delivery",
  },
  {
    company: "torob", image: "assets/work/torob-geoservice.png",
    title: "Faster geoservices",
    challenge: "High-volume location services were slow at the tail: 1.5s P99.",
    solution: "In-memory caching and geohashing across 900K daily requests.",
    metric: "−73%", metricLabel: "P99 latency (1.5s → 0.4s)",
  },
  {
    company: "torob", image: "assets/work/torob-ci.png",
    title: "Faster, reliable CI & smaller APK",
    challenge: "Slow monorepo pipeline, flaky legacy Espresso tests and a heavy APK.",
    solution: "Split CI/CD into granular independent jobs, replaced fixed waits with Idling Resources, adopted Test Orchestrator, and removed unused libraries, resources and dead code.",
    metric: "−40%", metricLabel: "pipeline time · −50% test time · −38% APK",
  },
  {
    company: "snappfood", image: "assets/work/snappfood-biker-trip.png",
    title: "Biker app modernization & Trip redesign",
    challenge: "Business-critical Trip, Financial and Quest flows were legacy code, and development couldn't stop.",
    solution: "As the sole Android developer in a 10-person cross-functional team: migrated to Clean Architecture, Kotlin, Coroutines and Flow, led the Trip redesign, moved XML to Jetpack Compose step by step, and designed a mapper layer that made the UI dynamic and testable.",
    metric: "~60%", metricLabel: "of core flows, no dev freeze",
  },
  {
    company: "snappfood", image: "assets/work/snappfood-message-box.png",
    title: "In-app Message Box",
    challenge: "Communicating with bikers over SMS was expensive.",
    solution: "Built an in-app Message Box integrated with Firebase push notifications to replace SMS.",
    metric: "$40K", metricLabel: "saved per year",
  },
  {
    company: "mci", image: "assets/work/mci-b2b-app.png",
    title: "B2B Android app from scratch",
    challenge: "A new business app needed a solid foundation from day one.",
    solution: "Owned architecture, implementation, debugging and production stability with Jetpack Compose, Clean Architecture, Hilt, Coroutines and Flow.",
    metric: "0 → 1", metricLabel: "architecture to release",
  },
  {
    company: "mci", image: "assets/work/mci-video-player.png",
    title: "Video streaming & expandable player",
    challenge: "Play video inside scrolling lists and keep playback state across rotations.",
    solution: "Reused a single ExoPlayer instance across list items and built a YouTube-style expand/collapse player with MotionLayout and custom views.",
    metric: "1", metricLabel: "shared ExoPlayer instance",
  },
  {
    company: "mci", image: "assets/work/mci-stories.png",
    title: "Interactive Stories components",
    challenge: "The social section needed rich, reusable story stickers.",
    solution: "Built custom Views in Java for polls, mentions, location tags and emoji stickers.",
    metric: "12+", metricLabel: "reusable custom views",
  },
  {
    company: "bitanik", image: "assets/projects/bandaroff.png",
    title: "BandarOff: local discount marketplace",
    challenge: "Local businesses needed a simple way to sell discounts and redeem them in store, similar to Takhfifan.",
    solution: "As the sole Android engineer: discount tickets, QR redemption, wallet and paged transactions with Kotlin, Dagger 2, RxJava and Paging 3.",
    metric: "1", metricLabel: "engineer, wireframes to release",
    link: "https://github.com/Ali-Mostaghimi/BandarOff-Public",
  },
  {
    company: "freelance", image: "assets/work/southern-planes.png",
    title: "Southern Planes (Unity game)",
    challenge: "Ship a game with a team that had never built one.",
    solution: "Formed and led a 5-person team and mentored them through building a 2D aviation game in Unity.",
    metric: "1K+", metricLabel: "installs",
  },
  {
    company: "freelance", image: "assets/work/math-game.png",
    title: "Educational math game",
    challenge: "Make math learning more engaging for first graders.",
    solution: "Designed and released a Unity-based Android educational game, tested in a classroom pilot.",
    metric: "90%", metricLabel: "of pilot students learned faster",
  },
  {
    company: "freelance", image: "assets/work/dictionary-crawler.png",
    title: "Dictionary data crawler",
    challenge: "Collecting dictionary entries and audio by hand would take two people about a year.",
    solution: "Built a Java web crawler using GoF design patterns to automate the whole collection.",
    metric: "1 yr → hours", metricLabel: "of manual work automated",
  },
];

// ---------------------------------------------------------------
// Translations: a page can define window.I18N (see i18n-fa.js) to
// replace the labels, company names, work projects and the role /
// relation lines of the recommendations. English is the default.
// ---------------------------------------------------------------
const I18N = window.I18N || {};
// Pages in a subfolder (like /cv/) set window.ASSET_BASE = "../"
// so image paths in this file still point at the site's assets/.
const BASE = window.ASSET_BASE || "";
const T = Object.assign({
  all: "All",
  challenge: "Challenge",
  did: "What I did",
  caseStudy: "Read the case study ↓",
  github: "View on GitHub →",
  readMore: "Read more",
  showLess: "Show less",
  allRecs: "See all recommendations on LinkedIn →",
  showMoreWork: "Show {n} more projects",
  showFewerWork: "Show fewer",
  backToTop: "Back to top",
  formNote: "Your message comes straight to me.",
  formSending: "Sending…",
  formSent: "Thanks! Your message was sent. I'll get back to you by email.",
  formFailed: "The message couldn't be sent. You can send it from your email app instead:",
  formEmailLink: "Send by email",
}, I18N.labels);
if (I18N.companies) Object.assign(COMPANIES, I18N.companies);
// Work cards shown before "Show more", in this order. The rest follow.
const FEATURED_WORK = [
  "assets/work/torob-local-growth.png",
  "assets/work/torob-notifications.png",
  "assets/work/snappfood-biker-trip.png",
  "assets/work/snappfood-message-box.png",
  "assets/work/dictionary-crawler.png",
];
const WORK = (I18N.work || WORK_PROJECTS).map(p => ({ ...p, featured: FEATURED_WORK.includes(p.image) }))
  .sort((a, b) => {
    const ia = FEATURED_WORK.indexOf(a.image), ib = FEATURED_WORK.indexOf(b.image);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
  });
if (I18N.testimonialMeta) {
  I18N.testimonialMeta.forEach((m, i) => Object.assign(TESTIMONIALS[i], m));
}

// Numbers like "+70%" must read left to right even on the RTL page,
// unless the metric contains words (e.g. Persian text).
const HAS_LETTERS = /[A-Za-z\u0621-\u064A\u067E\u0686\u0698\u06A9\u06AF\u06CC]/;
function metricEl(text) {
  const m = el("strong", null, text);
  if (!HAS_LETTERS.test(text.replace(/[KM]/g, ""))) m.dir = "ltr";
  return m;
}

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

function renderWork() {
  const grid = document.getElementById("workGrid");
  const filters = document.getElementById("workFilters");
  if (!grid || !filters) return;

  const keys = ["all", ...Object.keys(COMPANIES)];
  keys.forEach((k, i) => {
    const b = el("button", "filter" + (i === 0 ? " active" : ""), k === "all" ? T.all : COMPANIES[k]);
    b.type = "button";
    b.dataset.filter = k;
    b.setAttribute("role", "tab");
    filters.append(b);
  });

  for (const p of WORK) {
    const card = el("article", "work-card");
    card.dataset.company = p.company;
    if (p.featured) card.dataset.featured = "";

    const media = el("div", "w-media noimg");
    const ph = el("div", "w-placeholder");
    ph.append(metricEl(p.metric), el("span", null, p.metricLabel));
    media.append(ph);
    const img = new Image();
    img.alt = p.title;
    img.onload = () => { media.classList.remove("noimg"); media.prepend(img); };
    img.src = BASE + p.image;

    const body = el("div", "w-body");
    const co = el("span", "w-company");
    if (LOGOS[p.company]) {
      const lg = new Image();
      lg.src = BASE + LOGOS[p.company]; lg.alt = ""; lg.className = "w-logo";
      co.append(lg);
    }
    co.append(document.createTextNode(COMPANIES[p.company]));
    body.append(co, el("h3", null, p.title));
    const dl = el("dl");
    dl.append(el("dt", null, T.challenge), el("dd", null, p.challenge), el("dt", null, T.did), el("dd", null, p.solution));
    body.append(dl);
    const kpi = el("div", "w-kpi");
    kpi.append(metricEl(p.metric), el("span", null, p.metricLabel));
    body.append(kpi);
    if (p.caseStudy || p.link) {
      const a = el("a", "p-link", p.caseStudy ? T.caseStudy : T.github);
      a.href = p.caseStudy || p.link;
      if (p.link) { a.target = "_blank"; a.rel = "noopener"; }
      body.append(a);
    }
    card.append(media, body);
    grid.append(card);
  }

  // "All" shows the featured cards plus a Show more button.
  // A company filter shows every card of that company.
  let filter = "all", expanded = false;
  const extra = WORK.filter(p => !p.featured).length;
  const more = el("button", "btn btn-ghost work-more");
  more.type = "button";
  grid.after(more);
  function apply() {
    grid.querySelectorAll(".work-card").forEach(c => {
      c.hidden = filter === "all"
        ? !expanded && !("featured" in c.dataset)
        : c.dataset.company !== filter;
    });
    more.hidden = filter !== "all" || extra === 0;
    more.textContent = expanded ? T.showFewerWork : T.showMoreWork.replace("{n}", extra.toLocaleString(document.documentElement.lang === "fa" ? "fa-IR" : "en"));
  }
  more.addEventListener("click", () => {
    expanded = !expanded;
    apply();
    if (!expanded) document.getElementById("work").scrollIntoView();
  });
  filters.addEventListener("click", e => {
    const b = e.target.closest(".filter");
    if (!b) return;
    filters.querySelectorAll(".filter").forEach(x => x.classList.toggle("active", x === b));
    filter = b.dataset.filter;
    apply();
  });
  apply();
}

const LINKEDIN_RECS = "https://www.linkedin.com/in/ali-mostaghimi/details/recommendations/";

function renderTestimonials() {
  const grid = document.getElementById("testimonials-grid");
  if (!grid) return;
  if (TESTIMONIALS.length === 0) {
    grid.innerHTML = `
      <div class="quote empty">
        <p>Read what managers and teammates have said about working with me on my LinkedIn profile.</p>
        <a class="btn btn-ghost" href="${LINKEDIN_RECS}" target="_blank" rel="noopener">Read recommendations on LinkedIn →</a>
      </div>`;
    return;
  }
  grid.innerHTML = "";
  for (const t of TESTIMONIALS) {
    const fig = el("figure", "quote");
    const bq = el("blockquote");
    // Quotes are English unless a translation (I18N.testimonialMeta) sets lang.
    bq.lang = t.lang || "en"; bq.dir = t.lang === "fa" ? "rtl" : "ltr";
    t.quote.forEach(par => bq.append(el("p", null, par)));
    fig.append(bq);
    if (t.quote.join(" ").length > 420) {
      bq.classList.add("clamped");
      const btn = el("button", "read-more", T.readMore);
      btn.type = "button";
      btn.addEventListener("click", () => {
        const open = bq.classList.toggle("clamped");
        btn.textContent = open ? T.readMore : T.showLess;
      });
      fig.append(btn);
    }
    const cap = el("figcaption");
    const initials = t.name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
    const who = el("div");
    who.append(el("strong", null, t.displayName || t.name), el("span", null, t.role), el("em", null, t.relation));
    cap.append(el("span", "avatar", initials), who);
    fig.append(cap);
    grid.append(fig);
  }
  const more = el("a", "p-link more-recs", T.allRecs);
  more.href = LINKEDIN_RECS; more.target = "_blank"; more.rel = "noopener";
  grid.after(more);
}

// Theme
(function theme() {
  const root = document.documentElement;
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (_) {}
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = saved || (prefersDark ? "dark" : "light");
  document.getElementById("themeToggle").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (_) {}
  });
})();

// Mobile menu
const navLinks = document.getElementById("navLinks");
document.getElementById("menuBtn").addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

// Contact form. Sends the message as JSON to the Cloudflare Worker in
// worker/ (see worker/SETUP.md). While CONTACT_ENDPOINT is empty, or when
// sending fails, the visitor can send the message from their email app.
const CONTACT_ENDPOINT = window.CONTACT_ENDPOINT ?? "";
(function contactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;
  const startedAt = Date.now();
  const note = form.querySelector(".form-note");
  const btn = form.querySelector('button[type="submit"]');

  // Hidden field that people never see; bots that fill it are ignored.
  const hp = el("label", "hp");
  hp.setAttribute("aria-hidden", "true");
  const hpInput = el("input");
  Object.assign(hpInput, { name: "website", tabIndex: -1, autocomplete: "off" });
  hp.append("Website", hpInput);
  form.prepend(hp);

  if (CONTACT_ENDPOINT && note) note.textContent = T.formNote;

  const mailto = f => {
    const subject = `[${f.get("topic")}] from ${f.get("name")}`;
    const extra = [
      f.get("company") && `Company: ${f.get("company")}`,
      f.get("budget") && `Budget & timeline: ${f.get("budget")}`,
    ].filter(Boolean).join("\n");
    const body = `${f.get("message")}\n\n${extra ? extra + "\n\n" : ""}— ${f.get("name")} (${f.get("email")})`;
    return `mailto:alimostaghimi.bo@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  const status = (kind, text, href) => {
    if (!note) return;
    note.className = "form-note" + (kind ? " " + kind : "");
    note.textContent = text;
    if (href) {
      const a = el("a", null, T.formEmailLink);
      a.href = href;
      note.append(" ", a);
    }
  };

  form.addEventListener("submit", async e => {
    e.preventDefault();
    const f = new FormData(form);
    if (!CONTACT_ENDPOINT) { window.location.href = mailto(f); return; }
    btn.disabled = true;
    status("", T.formSending);
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(f), startedAt, lang: document.documentElement.lang, page: location.pathname }),
        signal: AbortSignal.timeout(15000),
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || !out.ok) throw new Error(out.error || String(res.status));
      form.reset();
      status("ok", T.formSent);
    } catch (_) {
      status("err", T.formFailed, mailto(f));
    } finally {
      btn.disabled = false;
    }
  });
})();

document.getElementById("year").textContent = new Date().getFullYear();

renderTestimonials();
renderWork();

// Reveal on scroll
const revealTargets = document.querySelectorAll(".section h2, .t-item, .case, .project, .work-card, .service, .skill-card, .info-card, .quote, .stat, .looking");
revealTargets.forEach(el => el.classList.add("reveal"));
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  revealTargets.forEach(el => io.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add("in"));
}

// Active nav link
const sections = [...document.querySelectorAll("main section[id]")];
const links = [...navLinks.querySelectorAll("a")];
window.addEventListener("scroll", () => {
  const y = window.scrollY + 120;
  let current = "";
  for (const s of sections) if (s.offsetTop <= y) current = s.id;
  links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === `#${current}`));
}, { passive: true });

// Contact paths preselect the topic
document.querySelectorAll(".path").forEach(a => a.addEventListener("click", () => {
  document.getElementById("topicSelect").value = a.dataset.topic;
}));

// Back to top. "#top" is the sticky header, which the browser treats as
// already visible, so links to it are handled here. The floating button
// appears once the visitor has scrolled down.
(function backToTop() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const toTop = e => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    history.replaceState(null, "", location.pathname + location.search);
  };
  document.querySelectorAll('a[href="#top"]').forEach(a => a.addEventListener("click", toTop));
  const fab = el("button", "to-top", "↑");
  fab.type = "button";
  fab.setAttribute("aria-label", T.backToTop);
  fab.title = T.backToTop;
  fab.addEventListener("click", toTop);
  document.body.append(fab);
  const update = () => fab.classList.toggle("show", window.scrollY > 600);
  window.addEventListener("scroll", update, { passive: true });
  update();
})();
