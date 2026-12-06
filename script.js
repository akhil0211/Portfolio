(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Mobile menu
  var burger = document.getElementById("burger");
  var links = document.getElementById("links");
  burger.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
  links.addEventListener("click", function (e) {
    if (e.target.tagName === "A") links.classList.remove("open");
  });

  // Typing effect
  var roles = [
    "MBA Student at Lovely Professional University",
    "Aspiring Equity Research Analyst",
    "Finance & Marketing Enthusiast",
    "Published Researcher"
  ];
  var el = document.getElementById("typed");
  if (reduce) {
    el.textContent = roles[0];
  } else {
    var r = 0, c = 0, del = false;
    (function tick() {
      var word = roles[r];
      el.textContent = word.slice(0, c);
      var wait = del ? 28 : 55;
      if (!del && c === word.length) { del = true; wait = 1600; }
      else if (del && c === 0) { del = false; r = (r + 1) % roles.length; wait = 350; }
      else { c += del ? -1 : 1; }
      setTimeout(tick, wait);
    })();
  }

  // Reveal on scroll
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (i) { io.observe(i); });
  } else {
    items.forEach(function (i) { i.classList.add("in"); });
  }

  // Active nav link
  var sections = document.querySelectorAll("main section[id]");
  var navLinks = document.querySelectorAll(".links a");
  function setActive() {
    var y = window.scrollY + 120, current = "home";
    sections.forEach(function (s) { if (s.offsetTop <= y) current = s.id; });
    navLinks.forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("href") === "#" + current);
    });
  }

  // Back to top
  var top = document.getElementById("toTop");
  window.addEventListener("scroll", function () {
    top.classList.toggle("show", window.scrollY > 500);
    setActive();
  }, { passive: true });
  top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); });
  setActive();

  // Certificate filters
  var filters = document.querySelectorAll(".filter");
  var certs = document.querySelectorAll(".cert");
  filters.forEach(function (f) {
    f.addEventListener("click", function () {
      filters.forEach(function (x) { x.classList.remove("active"); x.setAttribute("aria-pressed", "false"); });
      f.classList.add("active"); f.setAttribute("aria-pressed", "true");
      var cat = f.getAttribute("data-filter");
      certs.forEach(function (c) {
        c.hidden = !(cat === "all" || c.getAttribute("data-cat") === cat);
      });
    });
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
