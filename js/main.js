(function () {
  "use strict";
  var S = window.SITE;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  var AREA_NAME = { robotics: "Robotics", ai: "AI", ml: "Machine learning" };

  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- Toast and clipboard ---------- */
  var toastEl = $("#toast"), toastT;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove("show"); }, 1800);
  }
  function copyText(text, msg) {
    function done() { toast(msg); }
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { toast("Copy failed"); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
  }

  /* ---------- Render: hero, stats, about ---------- */
  $("#intro").textContent = S.intro;
  $("#aboutText").innerHTML = S.about.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("");
  $("#statGrid").innerHTML = S.stats.map(function (s) {
    return '<div class="stat reveal"><div class="num" data-value="' + s.value + '" data-dec="' + (s.decimals || 0) +
      '" data-suffix="' + esc(s.suffix || "") + '">0' + esc(s.suffix || "") + "</div><p>" + esc(s.label) + "</p></div>";
  }).join("");

  /* ---------- Render: projects ---------- */
  var projWrap = $("#projects");
  projWrap.innerHTML = S.projects.map(function (p, i) {
    var metrics = (p.metrics || []).map(function (m) {
      return '<div class="metric"><b>' + esc(m[0]) + "</b><span>" + esc(m[1]) + "</span></div>";
    }).join("");
    var tags = p.areas.map(function (a) { return '<span class="tag tag-area">' + esc(AREA_NAME[a]) + "</span>"; }).join("") +
      (p.stack || []).slice(0, 3).map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("");
    var meta = [p.org, p.period].filter(Boolean).map(esc).join(" · ");
    var details = (p.details || []).map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("");
    var links = (p.links || []).map(function (l) {
      return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + " ↗</a>";
    }).join("");
    return '<article class="proj reveal" data-areas="' + p.areas.join(" ") + '">' +
      '<div class="proj-head" role="button" tabindex="0" aria-expanded="false" aria-controls="d' + i + '">' +
      '<div class="proj-top"><h3>' + esc(p.title) + '</h3><span class="meta">' + meta + "</span></div>" +
      '<p class="sum">' + esc(p.summary) + '</p><div class="tags">' + tags + "</div>" +
      '<span class="more"><i>+</i><span class="more-t">Details</span></span></div>' +
      '<div class="detail" id="d' + i + '"><div>' +
      (metrics ? '<div class="metrics">' + metrics + "</div>" : "") + "<ul>" + details + "</ul>" +
      (links ? '<div class="links-row">' + links + "</div>" : "") + "</div></div></article>";
  }).join("") + '<p class="empty" id="empty" hidden>Nothing here yet.</p>';

  function toggleCard(head) {
    var card = head.parentElement, open = card.classList.toggle("open");
    head.setAttribute("aria-expanded", String(open));
    $(".more-t", head).textContent = open ? "Close" : "Details";
    if (open) card.style.transform = "";
  }
  projWrap.addEventListener("click", function (e) {
    var head = e.target.closest(".proj-head"); if (head) toggleCard(head);
  });
  projWrap.addEventListener("keydown", function (e) {
    var head = e.target.closest(".proj-head");
    if (head && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); toggleCard(head); }
  });

  var filterBar = $("#filters"), searchEl = $("#projSearch"), curF = "all", curQ = "";
  var haystack = S.projects.map(function (p) {
    return [p.title, p.org, p.summary].concat(p.stack || [], p.details || []).join(" ").toLowerCase();
  });
  function applyFilters() {
    $$(".chip", filterBar).forEach(function (c) {
      var on = c.getAttribute("data-f") === curF;
      c.classList.toggle("active", on); c.setAttribute("aria-pressed", String(on));
    });
    var shown = 0;
    $$(".proj", projWrap).forEach(function (card, i) {
      var ok = (curF === "all" || card.getAttribute("data-areas").split(" ").indexOf(curF) > -1) &&
               (!curQ || haystack[i].indexOf(curQ) > -1);
      card.classList.toggle("hide", !ok);
      if (ok) {
        shown++; card.classList.add("in");
        card.classList.remove("pop"); void card.offsetWidth;
        card.style.animationDelay = (shown * 45) + "ms"; card.classList.add("pop");
      }
    });
    var em = $("#empty"); em.hidden = shown > 0;
    em.textContent = curQ ? "No project mentions \u201C" + searchEl.value.trim() + "\u201D yet." : "Nothing here yet.";
  }
  function setFilter(f) { curF = f; applyFilters(); }
  filterBar.addEventListener("click", function (e) {
    var c = e.target.closest(".chip"); if (c) setFilter(c.getAttribute("data-f"));
  });
  searchEl.addEventListener("input", function () { curQ = searchEl.value.trim().toLowerCase(); applyFilters(); });

  /* ---------- Render: interests ---------- */
  $("#areas").innerHTML = S.interests.map(function (a, i) {
    var n = S.projects.filter(function (p) { return p.areas.indexOf(a.id) > -1; }).length;
    return '<div class="area reveal"><span class="n">0' + (i + 1) + "</span><h3>" + esc(a.title) + "</h3><p>" + esc(a.text) +
      '</p><p class="count">' + n + ' related projects</p><button type="button" data-area="' + a.id + '">Show them →</button></div>';
  }).join("");
  $("#areas").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-area]"); if (!b) return;
    setFilter(b.getAttribute("data-area"));
    $("#work").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  });

  /* ---------- Render: background ---------- */
  $("#experience").innerHTML = S.experience.map(function (x) {
    return '<li class="reveal"><span class="r">' + esc(x.role) + '</span><span class="p">' + esc(x.period) +
      '</span><span class="o">' + esc(x.org) + ", " + esc(x.place) + "</span></li>";
  }).join("");
  $("#education").innerHTML = S.education.map(function (x) {
    return '<li class="reveal"><span class="r">' + esc(x.degree) + '</span><span class="p">' + esc(x.period) +
      '</span><span class="o">' + esc(x.school) + "</span></li>";
  }).join("");
  $("#writing").innerHTML = S.writing.map(function (w, i) {
    return '<li class="reveal"><a class="r" href="' + esc(w.url) + '" target="_blank" rel="noopener">' + esc(w.title) + ' ↗</a><span class="p">' +
      esc(w.meta.split(",").slice(-1)[0].trim()) + '</span><span class="o">' + esc(w.meta) + " · DOI " + esc(w.doi) + "</span>" +
      '<span class="act"><button type="button" data-cite="' + i + '">Copy citation</button></span></li>';
  }).join("");
  $("#writing").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-cite]"); if (!b) return;
    var w = S.writing[+b.getAttribute("data-cite")];
    copyText(S.name + ". “" + w.title + ".” " + w.meta + ". DOI: " + w.doi + ". " + w.url, "Citation copied");
  });

  /* ---------- Stack tabs ---------- */
  var tabs = $("#stackTabs"), items = $("#stackItems");
  tabs.innerHTML = S.stack.map(function (g, i) {
    return '<button class="chip' + (i === 0 ? " active" : "") + '" type="button" role="tab" aria-selected="' + (i === 0) + '" data-g="' + i + '">' + esc(g.group) + "</button>";
  }).join("");
  function showStack(i) {
    $$(".chip", tabs).forEach(function (c, k) { c.classList.toggle("active", k === i); c.setAttribute("aria-selected", String(k === i)); });
    items.innerHTML = S.stack[i].items.map(function (t, k) {
      var used = haystack.some(function (h) { return h.indexOf(t.toLowerCase()) > -1; });
      return '<button type="button" class="item' + (used ? " used" : "") + '" data-tech="' + esc(t) + '"' + (used ? "" : " tabindex=\"-1\" aria-disabled=\"true\"") + ' style="animation-delay:' + (k * 28) + 'ms">' + esc(t) + "</button>";
    }).join("");
  }
  tabs.addEventListener("click", function (e) { var c = e.target.closest(".chip"); if (c) showStack(+c.getAttribute("data-g")); });
  items.addEventListener("click", function (e) {
    var b = e.target.closest(".item.used"); if (!b) return;
    var t = b.getAttribute("data-tech");
    searchEl.value = t; curQ = t.toLowerCase(); curF = "all"; applyFilters();
    var n = $$(".proj:not(.hide)", projWrap).length;
    toast(n ? n + (n === 1 ? " project uses " : " projects use ") + t : "No project mentions " + t + " yet");
    $("#work").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  });
  showStack(0);

  /* ---------- Contact, footer ---------- */
  $("#contactLine").textContent = S.contactLine;
  $("#mailBtn").href = "mailto:" + S.email;
  $("#ghBtn").href = S.github; $("#liBtn").href = S.linkedin; $("#cvBtn").href = S.cv;
  $("#copyMail").addEventListener("click", function () { copyText(S.email, "Email copied"); });
  $("#year").textContent = new Date().getFullYear();
  $("#kbdHint").textContent = isMac ? "⌘ K" : "Ctrl K";

  var clock = $("#clock");
  function tick() {
    try {
      clock.textContent = "East Newark, NJ · " + new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", second: "2-digit", timeZone: S.timezone, timeZoneName: "short" }).format(new Date());
    } catch (e) { clock.textContent = ""; }
  }
  tick(); setInterval(tick, 1000);

  /* ---------- Typed role line ---------- */
  var typedEl = $("#typed");
  if (reduce) typedEl.textContent = S.roles[0];
  else {
    var ri = 0, ci = 0, del = false;
    (function type() {
      var full = S.roles[ri];
      typedEl.textContent = full.slice(0, ci);
      var wait = del ? 24 : 52;
      if (!del && ci === full.length) { del = true; wait = 1800; }
      else if (del && ci === 0) { del = false; ri = (ri + 1) % S.roles.length; wait = 320; }
      else ci += del ? -1 : 1;
      setTimeout(type, wait);
    })();
  }

  /* ---------- Nav, progress ---------- */
  var nav = $("#nav"), burger = $("#burger"), links = $("#links"), progress = $("#progress");
  function onScroll() {
    var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
    nav.classList.toggle("scrolled", y > 10);
    progress.style.transform = "scaleX(" + (h > 0 ? Math.min(1, y / h) : 0) + ")";
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  function closeMenu() { links.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }
  burger.addEventListener("click", function () {
    var o = links.classList.toggle("open"); burger.setAttribute("aria-expanded", String(o));
  });
  $$("a", links).forEach(function (a) { a.addEventListener("click", closeMenu); });
  document.addEventListener("click", function (e) { if (!links.contains(e.target) && !burger.contains(e.target)) closeMenu(); });

  var navMap = {};
  $$("a", links).forEach(function (a) { navMap[a.getAttribute("href").slice(1)] = a; });
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (en.isIntersecting) Object.keys(navMap).forEach(function (k) { navMap[k].classList.toggle("active", k === en.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["top", "stats", "about", "work", "interests", "background", "stack", "contact"].forEach(function (id) {
      var el = document.getElementById(id); if (el) spy.observe(el);
    });
  }

  /* ---------- Reveal, counters, label scramble ---------- */
  function countUp(el) {
    var target = +el.getAttribute("data-value"), dec = +el.getAttribute("data-dec"), suf = el.getAttribute("data-suffix");
    if (reduce) { el.textContent = target.toFixed(dec) + suf; return; }
    var t0 = null;
    (function step(t) {
      if (t0 === null) t0 = t;
      var p = Math.min(1, (t - t0) / 1500), v = target * (1 - Math.pow(1 - p, 3));
      el.textContent = v.toFixed(dec) + suf;
      if (p < 1) requestAnimationFrame(step);
    })(performance.now());
  }
  function scramble(el) {
    if (reduce) return;
    var final = el.getAttribute("data-final") || el.textContent;
    el.setAttribute("data-final", final);
    var chars = "01<>/_#$%", frame = 0, total = 22;
    (function run() {
      var out = "";
      for (var i = 0; i < final.length; i++) {
        out += (i < (frame / total) * final.length) ? final[i] : chars[(Math.random() * chars.length) | 0];
      }
      el.textContent = out;
      if (frame++ < total) setTimeout(run, 28); else el.textContent = final;
    })();
  }
  var reveals = $$(".reveal");
  reveals.forEach(function (el) {
    var sib = $$(":scope > .reveal", el.parentElement), i = sib.indexOf(el);
    if (i > 0) el.style.setProperty("--d", Math.min(i, 5) * 70 + "ms");
  });
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target; el.classList.add("in");
        var n = $(".num", el); if (n) countUp(n);
        io.unobserve(el);
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -4% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
    var sio = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { scramble(en.target); sio.unobserve(en.target); } });
    }, { threshold: 0.6 });
    $$("[data-scramble]").forEach(function (el) { sio.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); var n = $(".num", el); if (n) countUp(n); });
  }

  /* ---------- Tilt cards, spotlight, magnetic buttons, cursor ---------- */
  if (fine && !reduce) {
    document.addEventListener("pointermove", function (e) {
      var card = e.target.closest && e.target.closest(".proj, .area");
      if (!card) return;
      var r = card.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      card.style.setProperty("--mx", x + "px"); card.style.setProperty("--my", y + "px");
      if (card.classList.contains("open")) { card.style.transform = ""; return; }
      var rx = ((y / r.height) - 0.5) * -3.2, ry = ((x / r.width) - 0.5) * 3.2;
      card.style.transform = "perspective(1000px) rotateX(" + rx + "deg) rotateY(" + ry + "deg) translateZ(0)";
    }, { passive: true });
    document.addEventListener("pointerout", function (e) {
      var card = e.target.closest && e.target.closest(".proj, .area");
      if (card && !card.contains(e.relatedTarget)) card.style.transform = "";
    });

    $$(".magnetic").forEach(function (b) {
      b.addEventListener("pointermove", function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * 0.22) + "px," + ((e.clientY - r.top - r.height / 2) * 0.3) + "px)";
      });
      b.addEventListener("pointerleave", function () { b.style.transform = ""; });
    });

    var cur = $("#cursor"), cx = 0, cy = 0, tx = 0, ty = 0, shown = false;
    document.addEventListener("pointermove", function (e) {
      tx = e.clientX; ty = e.clientY;
      if (!shown) { cx = tx; cy = ty; shown = true; }
      cur.classList.toggle("big", !!e.target.closest("a, button, .proj-head, .chip"));
    }, { passive: true });
    (function loop() {
      cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2;
      cur.style.transform = "translate(" + cx + "px," + cy + "px)";
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- Command palette ---------- */
  var pal = $("#palette"), palInput = $("#palInput"), palList = $("#palList");
  function go(id) { var el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); }
  function showWork(f) { setFilter(f); go("work"); }
  var commands = [
    { t: "Go to About", h: "Section", a: function () { go("about"); } },
    { t: "Go to Work", h: "Section", a: function () { go("work"); } },
    { t: "Go to Interests", h: "Section", a: function () { go("interests"); } },
    { t: "Go to Background", h: "Section", a: function () { go("background"); } },
    { t: "Go to Stack", h: "Section", a: function () { go("stack"); } },
    { t: "Go to Contact", h: "Section", a: function () { go("contact"); } },
    { t: "Show robotics work", h: "Filter", a: function () { showWork("robotics"); } },
    { t: "Show AI work", h: "Filter", a: function () { showWork("ai"); } },
    { t: "Show machine learning work", h: "Filter", a: function () { showWork("ml"); } },
    { t: "Run neural network training", h: "Demo", a: function () { go("top"); setTimeout(function () { window.NET.train(); }, 500); } },
    { t: "Open the Zenodo preprint", h: "Link", a: function () { window.open(S.writing[0].url, "_blank", "noopener"); } },
    { t: "Download CV (PDF)", h: "Action", a: function () { window.open(S.cv, "_blank", "noopener"); } },
    { t: "Copy email address", h: "Action", a: function () { copyText(S.email, "Email copied"); } },
    { t: "Open GitHub", h: "Link", a: function () { window.open(S.github, "_blank", "noopener"); } },
    { t: "Open LinkedIn", h: "Link", a: function () { window.open(S.linkedin, "_blank", "noopener"); } }
  ];
  var filtered = commands, sel = 0, lastFocus = null;
  function renderPal() {
    palList.innerHTML = "";
    filtered.forEach(function (c, i) {
      var li = document.createElement("li");
      li.setAttribute("role", "option"); li.setAttribute("aria-selected", i === sel ? "true" : "false");
      li.innerHTML = "<span></span><span class=\"hn\"></span>";
      li.children[0].textContent = c.t; li.children[1].textContent = c.h;
      li.addEventListener("click", function () { run(i); });
      li.addEventListener("mousemove", function () { if (sel !== i) { sel = i; mark(); } });
      palList.appendChild(li);
    });
    if (!filtered.length) { var e = document.createElement("li"); e.textContent = "No results"; e.style.cursor = "default"; palList.appendChild(e); }
  }
  function mark() {
    $$("li", palList).forEach(function (li, i) { li.setAttribute("aria-selected", i === sel ? "true" : "false"); });
    var cur = palList.children[sel]; if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: "nearest" });
  }
  function openPal() { lastFocus = document.activeElement; pal.hidden = false; palInput.value = ""; filtered = commands; sel = 0; renderPal(); palInput.focus(); document.body.style.overflow = "hidden"; }
  function closePal() { pal.hidden = true; document.body.style.overflow = ""; if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  function run(i) { var c = filtered[i]; if (!c) return; closePal(); setTimeout(c.a, 60); }
  palInput.addEventListener("input", function () {
    var q = palInput.value.trim().toLowerCase();
    filtered = commands.filter(function (c) { return c.t.toLowerCase().indexOf(q) > -1 || c.h.toLowerCase().indexOf(q) > -1; });
    sel = 0; renderPal();
  });
  palInput.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") { e.preventDefault(); sel = Math.min(filtered.length - 1, sel + 1); mark(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(0, sel - 1); mark(); }
    else if (e.key === "Enter") { e.preventDefault(); run(sel); }
  });
  pal.addEventListener("mousedown", function (e) { if (e.target === pal) closePal(); });
  $("#openPalette").addEventListener("click", openPal);
  document.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); pal.hidden ? openPal() : closePal(); }
    else if (e.key === "Escape") { if (!pal.hidden) closePal(); else closeMenu(); }
  });
})();
