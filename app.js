/* ============================================================
   AURA — app.js
   ============================================================ */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover:hover) and (pointer:fine)").matches;

  /* ---------- LOADER ---------- */
  var loaderDone = false;
  function dismissLoader() {
    if (loaderDone) return;
    loaderDone = true;
    var l = document.getElementById("loader");
    if (l) l.classList.add("is-done");
    var ht = document.querySelector(".hero__title");
    if (ht) ht.classList.add("is-in");
    kickReveals();
  }
  // Don't wait on heavy images/video — dismiss on a guaranteed timer.
  setTimeout(dismissLoader, reduced ? 300 : 2100);
  window.addEventListener("load", function () {
    setTimeout(dismissLoader, reduced ? 200 : 900);
  });

  /* ---------- CUSTOM CURSOR ---------- */
  (function cursor() {
    if (!fine) return;
    var c = document.getElementById("cursor");
    if (!c) return;
    var x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y;
    document.addEventListener("mousemove", function (e) { tx = e.clientX; ty = e.clientY; });
    document.addEventListener("mousedown", function () { c.classList.add("is-down"); });
    document.addEventListener("mouseup", function () { c.classList.remove("is-down"); });
    document.addEventListener("mouseleave", function () { c.style.opacity = 0; });
    document.addEventListener("mouseenter", function () { c.style.opacity = 1; });
    function loop() {
      x += (tx - x) * 0.2; y += (ty - y) * 0.2;
      c.style.transform = "translate(" + x + "px," + y + "px)";
      requestAnimationFrame(loop);
    }
    loop();
    function bind() {
      document.querySelectorAll("[data-cursor]").forEach(function (el) {
        if (el.__cb) return; el.__cb = 1;
        el.addEventListener("mouseenter", function () { c.classList.add("is-hover"); });
        el.addEventListener("mouseleave", function () { c.classList.remove("is-hover"); });
      });
    }
    bind();
    window.__bindCursor = bind;
  })();

  /* ---------- MAGNETIC BUTTONS ---------- */
  (function magnetic() {
    if (!fine) return;
    document.querySelectorAll(".btn--solid, .swatch, .nav__brand, .film__sound").forEach(function (el) {
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        var mx = e.clientX - r.left - r.width / 2;
        var my = e.clientY - r.top - r.height / 2;
        el.style.transform = "translate(" + mx * 0.22 + "px," + my * 0.3 + "px)";
      });
      el.addEventListener("mouseleave", function () { el.style.transform = ""; });
    });
  })();

  /* ---------- NAV STUCK ---------- */
  var nav = document.getElementById("nav");
  function onScrollNav() {
    if (window.scrollY > 40) nav.classList.add("is-stuck");
    else nav.classList.remove("is-stuck");
  }
  onScrollNav();
  window.addEventListener("scroll", onScrollNav, { passive: true });

  /* ---------- MOBILE MENU ---------- */
  var burger = document.getElementById("burger");
  if (burger) {
    burger.addEventListener("click", function () {
      document.querySelector(".nav__links").style.display =
        document.querySelector(".nav__links").style.display === "flex" ? "" : "flex";
    });
  }

  /* ---------- REVEAL ON SCROLL ---------- */
  function kickReveals() {
    document.querySelectorAll(".reveal-up").forEach(function (el) {
      var d = el.getAttribute("data-delay");
      if (d) el.style.setProperty("--d", d);
    });
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        en.target.classList.add("is-in");
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".reveal-up").forEach(function (el) { io.observe(el); });

  /* section-level word reveal for titles that animate in */
  var titleIo = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("is-in"); titleIo.unobserve(en.target); }
    });
  }, { threshold: 0.4 });
  document.querySelectorAll(".reserve__title").forEach(function (el) { titleIo.observe(el); });

  /* tech pulse trigger */
  var techIo = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      en.target.classList.toggle("is-in", en.isIntersecting);
    });
  }, { threshold: 0.25 });
  var tech = document.getElementById("tech");
  if (tech) techIo.observe(tech);

  /* ---------- PARALLAX ---------- */
  var pEls = [].slice.call(document.querySelectorAll("[data-parallax]"));
  var ticking = false;
  function parallax() {
    var vh = innerHeight;
    pEls.forEach(function (el) {
      var sp = parseFloat(el.getAttribute("data-parallax")) || 0.1;
      var r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      var mid = r.top + r.height / 2 - vh / 2;
      el.style.transform = "translate3d(0," + (-mid * sp).toFixed(2) + "px,0)";
    });
    ticking = false;
  }
  function reqP() { if (!ticking && !reduced) { ticking = true; requestAnimationFrame(parallax); } }
  window.addEventListener("scroll", reqP, { passive: true });
  window.addEventListener("resize", reqP);
  parallax();

  /* ---------- COLORWAY SWITCHER ---------- */
  (function switcher() {
    var prices = { iris: "$6,800", ember: "$7,400", cobalt: "$7,200" };
    var swatches = document.querySelectorAll(".swatch");
    var imgs = document.querySelectorAll("#swImgs img");
    var items = document.querySelectorAll("#swMeta .switch__item");
    var priceEl = document.getElementById("swPrice");
    function set(aura) {
      document.body.setAttribute("data-aura", aura);
      swatches.forEach(function (s) {
        var on = s.getAttribute("data-aura") === aura;
        s.classList.toggle("is-active", on);
        s.setAttribute("aria-selected", on ? "true" : "false");
      });
      imgs.forEach(function (im) { im.classList.toggle("is-active", im.getAttribute("data-aura") === aura); });
      items.forEach(function (it) { it.classList.toggle("is-active", it.getAttribute("data-aura") === aura); });
      if (priceEl) {
        priceEl.style.opacity = 0;
        setTimeout(function () { priceEl.textContent = prices[aura]; priceEl.style.opacity = 1; }, 200);
      }
    }
    swatches.forEach(function (s) {
      s.addEventListener("click", function () { set(s.getAttribute("data-aura")); });
    });
    if (priceEl) priceEl.style.transition = "opacity .4s ease";
  })();

  /* ---------- COUNT-UP STATS ---------- */
  var statIo = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var b = en.target;
      var target = parseInt(b.getAttribute("data-count"), 10);
      var start = 0, t0 = null, dur = 1400;
      function step(ts) {
        if (!t0) t0 = ts;
        var p = Math.min((ts - t0) / dur, 1);
        var e = 1 - Math.pow(1 - p, 3);
        b.textContent = Math.round(start + (target - start) * e);
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      statIo.unobserve(b);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll("[data-count]").forEach(function (b) { statIo.observe(b); });

  /* ---------- FILM ---------- */
  (function film() {
    var v = document.getElementById("filmVideo");
    var btn = document.getElementById("filmSound");
    if (!v) return;
    var vIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { v.play().catch(function () {}); }
        else { v.pause(); }
      });
    }, { threshold: 0.35 });
    vIo.observe(v);
    if (btn) {
      btn.addEventListener("click", function () {
        v.muted = !v.muted;
        var ico = btn.querySelector(".film__sound-ico");
        if (v.muted) { ico.textContent = "Sound on"; ico.setAttribute("data-state", "muted"); }
        else { ico.textContent = "Sound off"; ico.setAttribute("data-state", "on"); v.play().catch(function () {}); }
      });
    }
  })();

  /* ---------- RESERVE FORM ---------- */
  (function form() {
    var f = document.getElementById("reserveForm");
    var note = document.getElementById("reserveNote");
    if (!f) return;
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = f.querySelector("input");
      note.textContent = "You're on the list — welcome to the light.";
      input.value = "";
      input.blur();
    });
  })();
})();
