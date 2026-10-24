(function () {
  const D = window.PORTFOLIO;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} },
  };

  // ---------- Til
  const LANGS = ["uz", "ru", "en"];
  const fromUrl = new URLSearchParams(location.search).get("lang");
  let lang = LANGS.includes(fromUrl) ? fromUrl : LANGS.includes(store.get("lang")) ? store.get("lang") : "uz";
  // Matn {uz, ru, en} ko'rinishida bo'lsa joriy tildagisini, oddiy matn bo'lsa o'zini qaytaradi
  const tr = (v) => (v && typeof v === "object" && !Array.isArray(v) && ("uz" in v || "ru" in v || "en" in v) ? v[lang] ?? v.uz : v);
  const t = (k) => tr(D.ui[k]) ?? k;

  const ICONS = {
    web: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 8h18M8 21h8M12 18v3"/>',
    mobile: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
    bot: '<path d="M21 4 3 11l6 2 2 6 3-4 5 4z"/><path d="m9 13 8-6"/>',
    system: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    server: '<rect x="3" y="4" width="18" height="7" rx="1.5"/><rect x="3" y="13" width="18" height="7" rx="1.5"/><path d="M7 7.5h.01M7 16.5h.01"/>',
    support: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
    telegram: '<path d="M21 4 3 11l6 2 2 6 3-4 5 4z"/><path d="m9 13 8-6"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
    email: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>',
    instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    arrow: '<path d="M7 17 17 7M8 7h9v9"/>',
    images: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
  };
  const icon = (n, cls = "ic") =>
    `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ICONS.system}</svg>`;

  // ---------- Hamma matnlarni joriy tilda chizish
  let active = "hammasi";
  function render() {
    document.documentElement.lang = lang;
    document.title = t("title");
    document.querySelector('meta[name="description"]').content = t("desc");
    document.querySelectorAll("[data-i]").forEach((el) => (el.innerHTML = t(el.dataset.i)));
    document.querySelectorAll("[data-i-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.iAria)));
    document.querySelectorAll("#langs button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.l === lang)));
    $("heroImg").alt = t("photo_alt");
    $("cvBtn").href = `assets/cv/Sanjarbek-Rahmatov-CV-${lang}.pdf`;

    $("heroLead").textContent = tr(D.lead);
    $("rotator").textContent = tr(D.rotator)[0];
    $("aboutText").innerHTML = D.about.map((p) => `<p>${esc(tr(p))}</p>`).join("");
    $("stats").innerHTML = D.stats.map((s, k) => `<div class="stat reveal in" style="--d:${k}"><b>${esc(tr(s.value))}</b><span>${esc(tr(s.label))}</span></div>`).join("");
    $("skills").innerHTML = D.skills
      .map((g, k) => `<div class="skill-group reveal in" style="--d:${k}"><h3>${esc(tr(g.group))}</h3><div class="chips">${g.items.map((i) => `<span class="chip">${esc(i)}</span>`).join("")}</div></div>`)
      .join("");

    const types = ["hammasi", ...new Set(D.projects.map((p) => p.tur))];
    $("filters").innerHTML = types
      .map((ty) => `<button class="filter${ty === active ? " on" : ""}" data-t="${esc(ty)}">${esc(ty === "hammasi" ? t("all") : t("t_" + ty))}</button>`)
      .join("");
    renderProjects(false);

    $("services").innerHTML = D.services
      .map((s, k) => `<div class="service reveal in" style="--d:${k % 3}"><div class="service-ic">${icon(s.belgi)}</div><h3>${esc(tr(s.nom))}</h3><p>${esc(tr(s.matn))}</p></div>`)
      .join("");
    const row = (x) => {
      const m = tr(x.matn);
      return `<li class="reveal in"><span class="yil">${esc(tr(x.yil))}</span><div><h3>${esc(tr(x.nom))}</h3><div class="joy">${esc(tr(x.joy))}</div>${m ? `<p>${esc(m)}</p>` : ""}</div></li>`;
    };
    $("ish").innerHTML = (D.ish || []).map(row).join("");
    $("talim").innerHTML = (D.talim || []).map(row).join("");
    $("contacts").innerHTML = D.contacts
      .map((c, k) => `<a class="contact-link ${esc(c.tur)}" style="--d:${k}" href="${esc(c.havola)}"${c.havola.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>
        <span class="c-ic">${icon(c.tur)}</span><span><small>${esc(tr(c.nom))}</small><b>${esc(c.qiymat)}</b></span><span class="go">→</span></a>`)
      .join("");
  }

  function renderProjects(animate = true) {
    const list = D.projects.map((p, i) => [p, i]).filter(([p]) => active === "hammasi" || p.tur === active);
    $("projects").innerHTML = list
      .map(([p, i], k) => {
        const links = p.havolalar || [];
        const tags = tr(p.teglar) || [];
        const pics = p.rasmlar || [];
        const cover = p.muqova
          ? `<button class="cover" data-p="${i}" style="--c:${esc(p.rang || "#0b1430")}" aria-label="${esc(p.nom)} — ${pics.length} ${esc(t("photos"))}">
              <img src="${esc(p.muqova)}" alt="${esc(p.nom)}" loading="lazy" width="1600" height="1000" />
              ${pics.length ? `<span class="count">${icon("images")}${pics.length}</span>` : ""}
            </button>`
          : "";
        return `<article class="project${animate ? " pop" : ""}" style="--d:${k}">
          ${cover}
          <div class="project-body">
            <div class="project-top"><span class="num">${String(k + 1).padStart(2, "0")}</span><span class="tag">${esc(t("t_" + p.tur))}</span></div>
            <h3>${esc(p.nom)}</h3>
            <p>${esc(tr(p.tavsif))}</p>
            <div class="chips small">${tags.map((x) => `<span class="chip">${esc(x)}</span>`).join("")}</div>
            ${links.length ? `<div class="links">${links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(tr(l.nom))}${icon("arrow", "ic arrow")}</a>`).join("")}</div>` : ""}
          </div>
        </article>`;
      })
      .join("");
  }

  $("filters").addEventListener("click", (e) => {
    const b = e.target.closest(".filter");
    if (!b) return;
    active = b.dataset.t;
    document.querySelectorAll(".filter").forEach((x) => x.classList.toggle("on", x === b));
    renderProjects();
  });

  $("langs").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-l]");
    if (!b || b.dataset.l === lang) return;
    lang = b.dataset.l;
    store.set("lang", lang);
    const u = new URL(location.href);
    if (lang === "uz") u.searchParams.delete("lang"); else u.searchParams.set("lang", lang);
    history.replaceState(null, "", u);
    render();
    restartRotator();
  });

  // ---------- Mavzu
  const root = document.documentElement;
  $("themeBtn").addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.classList.add("theme-anim");
    root.dataset.theme = next;
    store.set("theme", next);
    setTimeout(() => root.classList.remove("theme-anim"), 450);
  });

  // ---------- Almashib turadigan so'z
  let rotTimer = null;
  function restartRotator() {
    clearInterval(rotTimer);
    const words = tr(D.rotator) || [];
    if (words.length < 2 || calm) return;
    let i = 0;
    const el = $("rotator");
    rotTimer = setInterval(() => {
      el.classList.add("out");
      setTimeout(() => {
        i = (i + 1) % words.length;
        el.textContent = tr(D.rotator)[i] ?? "";
        el.classList.remove("out");
      }, 350);
    }, 2600);
  }

  const all = D.skills.flatMap((g) => g.items);
  const strip = all.map((s) => `<span>${esc(s)}</span><i>✦</i>`).join("");
  $("marquee").innerHTML = strip + strip;
  $("year").textContent = new Date().getFullYear();

  render();
  restartRotator();

  // ---------- Galereya
  const lb = $("lightbox");
  let gal = [], gi = 0, lastFocus = null;
  function show(i) {
    gi = (i + gal.length) % gal.length;
    $("lbImg").src = gal[gi].src;
    $("lbImg").alt = gal[gi].cap;
    $("lbCap").textContent = `${gal[gi].cap} · ${gi + 1} / ${gal.length}`;
    lb.classList.toggle("single", gal.length < 2);
  }
  function openGallery(p) {
    const pics = p.rasmlar && p.rasmlar.length ? p.rasmlar : [p.muqova];
    gal = pics.map((src) => ({ src, cap: p.nom }));
    lastFocus = document.activeElement;
    show(0);
    lb.hidden = false;
    requestAnimationFrame(() => lb.classList.add("open"));
    document.body.classList.add("no-scroll");
    $("lbClose").focus();
    gal.forEach((g) => (new Image().src = g.src));
  }
  function closeGallery() {
    lb.classList.remove("open");
    document.body.classList.remove("no-scroll");
    setTimeout(() => (lb.hidden = true), 250);
    lastFocus && lastFocus.focus();
  }
  $("projects").addEventListener("click", (e) => {
    const c = e.target.closest(".cover");
    if (c) openGallery(D.projects[+c.dataset.p]);
  });
  $("lbClose").addEventListener("click", closeGallery);
  $("lbPrev").addEventListener("click", () => show(gi - 1));
  $("lbNext").addEventListener("click", () => show(gi + 1));
  lb.addEventListener("click", (e) => e.target === lb && closeGallery());
  addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeGallery();
    if (e.key === "ArrowLeft") show(gi - 1);
    if (e.key === "ArrowRight") show(gi + 1);
  });
  let sx = null;
  lb.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) show(gi + (dx < 0 ? 1 : -1));
    sx = null;
  });

  // ---------- Xabar formasi (Telegram'ga boradi)
  const form = $("msgForm");
  const note = $("formNote");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (!data.name.trim() || !data.contact.trim() || !data.message.trim()) {
      note.className = "form-note bad";
      note.textContent = t("f_fill");
      return;
    }
    const btn = form.querySelector("button[type=submit]");
    btn.disabled = true;
    btn.firstElementChild.textContent = t("f_sending");
    try {
      const r = await fetch("/api/xabar", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, lang }) });
      if (!r.ok) throw new Error(r.status);
      form.reset();
      note.className = "form-note ok";
      note.textContent = t("f_ok");
    } catch (err) {
      note.className = "form-note bad";
      note.innerHTML = `${esc(t("f_err"))} <a href="https://t.me/rakhmatov_s_1" target="_blank" rel="noopener">@rakhmatov_s_1</a>`;
    } finally {
      btn.disabled = false;
      btn.firstElementChild.textContent = t("f_send");
    }
  });

  // ---------- Menyu
  const burger = $("burger");
  burger.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    burger.setAttribute("aria-expanded", String(open));
  });
  $("navLinks").addEventListener("click", () => document.body.classList.remove("menu-open"));
  const nav = $("nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 10);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------- Ko'ringanda paydo bo'lish (faqat birinchi ochilishda)
  const fresh = document.querySelectorAll(".reveal:not(.in), #stats .reveal, #skills .reveal, #services .reveal, .timeline .reveal");
  if ("IntersectionObserver" in window && !calm) {
    fresh.forEach((el) => el.classList.remove("in"));
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    fresh.forEach((el) => io.observe(el));
  } else {
    fresh.forEach((el) => el.classList.add("in"));
  }

  // ---------- Rasm sichqoncha bilan biroz egiladi (faqat kompyuterda)
  const photo = document.querySelector(".hero-photo");
  if (photo && !calm && matchMedia("(hover: hover)").matches) {
    photo.addEventListener("mousemove", (e) => {
      const r = photo.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      photo.style.setProperty("--rx", `${(-y * 6).toFixed(2)}deg`);
      photo.style.setProperty("--ry", `${(x * 6).toFixed(2)}deg`);
    });
    photo.addEventListener("mouseleave", () => {
      photo.style.setProperty("--rx", "0deg");
      photo.style.setProperty("--ry", "0deg");
    });
  }
})();
