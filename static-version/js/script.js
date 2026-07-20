/* SHUBH FIT | THE GYM — interactions */
(function () {
  "use strict";

  /* ── Navbar: scrolled state + mobile menu ─────────── */
  const navbar = document.getElementById("navbar");
  const burger = document.getElementById("navBurger");
  const navLinks = document.getElementById("navLinks");

  const onScrollNav = () => navbar.classList.toggle("scrolled", window.scrollY > 30);
  window.addEventListener("scroll", onScrollNav, { passive: true });
  onScrollNav();

  burger.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  });

  // close menu when a link is tapped
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      burger.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    })
  );

  /* ── Active link highlighting via section observer ── */
  const sections = document.querySelectorAll("section[id]");
  const linkMap = {};
  document.querySelectorAll(".nav__link").forEach((l) => {
    linkMap[l.getAttribute("href").slice(1)] = l;
  });

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && linkMap[entry.target.id]) {
          document.querySelectorAll(".nav__link").forEach((l) => l.classList.remove("active"));
          linkMap[entry.target.id].classList.add("active");
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => sectionObserver.observe(s));

  /* ── Reveal on scroll ─────────────────────────────── */
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  /* ── Animated stat counters ───────────────────────── */
  const counters = document.querySelectorAll(".stat__num");
  const countObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const duration = 1600;
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);
          el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))); // ease-out cubic
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        obs.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((c) => countObserver.observe(c));

  /* ── Testimonial slider ───────────────────────────── */
  const track = document.getElementById("testiTrack");
  const dotsWrap = document.getElementById("testiDots");
  const slides = track.children.length;
  let index = 0;
  let autoTimer;

  for (let i = 0; i < slides; i++) {
    const dot = document.createElement("button");
    dot.setAttribute("aria-label", "Go to testimonial " + (i + 1));
    dot.addEventListener("click", () => goTo(i, true));
    dotsWrap.appendChild(dot);
  }
  const dots = dotsWrap.children;

  function goTo(i, manual) {
    index = (i + slides) % slides;
    track.style.transform = "translateX(-" + index * 100 + "%)";
    [...dots].forEach((d, j) => d.classList.toggle("active", j === index));
    if (manual) restartAuto();
  }
  function restartAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(index + 1), 5500);
  }

  document.getElementById("testiPrev").addEventListener("click", () => goTo(index - 1, true));
  document.getElementById("testiNext").addEventListener("click", () => goTo(index + 1, true));

  // swipe support
  let touchX = null;
  track.addEventListener("touchstart", (e) => (touchX = e.touches[0].clientX), { passive: true });
  track.addEventListener(
    "touchend",
    (e) => {
      if (touchX === null) return;
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 40) goTo(index + (dx < 0 ? 1 : -1), true);
      touchX = null;
    },
    { passive: true }
  );

  goTo(0);
  restartAuto();

  /* ── BMI calculator ───────────────────────────────── */
  document.getElementById("bmiForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const h = parseFloat(document.getElementById("bmiHeight").value) / 100;
    const w = parseFloat(document.getElementById("bmiWeight").value);
    if (!h || !w) return;

    const bmi = w / (h * h);
    const result = document.getElementById("bmiResult");
    const value = document.getElementById("bmiValue");
    const verdict = document.getElementById("bmiVerdict");

    let label, color;
    if (bmi < 18.5) { label = "Underweight — let's build some muscle! 💪"; color = "#5ab4ff"; }
    else if (bmi < 25) { label = "Healthy — now let's get strong! 🔥"; color = "#d4ff3f"; }
    else if (bmi < 30) { label = "Overweight — we'll torch it together. 🏃"; color = "#ffab3f"; }
    else { label = "Obese — day one starts today. We've got you. ❤️"; color = "#ff5f56"; }

    value.textContent = bmi.toFixed(1);
    value.style.color = color;
    verdict.textContent = label;
    result.hidden = false;
  });

  /* ── Contact form (front-end demo) ────────────────── */
  document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.target;
    const name = document.getElementById("cfName").value.trim();
    const phone = document.getElementById("cfPhone").value.trim();
    const goal = document.getElementById("cfGoal").value;
    const msg = document.getElementById("cfMsg").value.trim();

    // Open WhatsApp pre-filled with the enquiry (works with the gym's number)
    const text = encodeURIComponent(
      "Hi SHUBH FIT! I'd like to book a free trial.\n" +
      "Name: " + name + "\nPhone: " + phone + "\nGoal: " + goal +
      (msg ? "\nNote: " + msg : "")
    );
    window.open("https://wa.me/919999999999?text=" + text, "_blank", "noopener");

    document.getElementById("cfSuccess").hidden = false;
    form.reset();
    setTimeout(() => (document.getElementById("cfSuccess").hidden = true), 6000);
  });

  /* ── Back to top ──────────────────────────────────── */
  const toTop = document.getElementById("toTop");
  window.addEventListener(
    "scroll",
    () => toTop.classList.toggle("show", window.scrollY > 600),
    { passive: true }
  );
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ── Footer year ──────────────────────────────────── */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
