(function () {
  var g = document.querySelector(".grid");
  for (var i = 0; i < 36; i++) {
    var s = document.createElement("span");
    s.style.setProperty("--i", i);
    g.appendChild(s);
  }
  document.getElementById("y").textContent = new Date().getFullYear();
  var bg = document.getElementById("bg"),
    lk = document.getElementById("links"),
    hdr = document.getElementById("hd");
  function menu(o) {
    bg.setAttribute("aria-expanded", o);
    bg.setAttribute("aria-label", o ? "Close menu" : "Open menu");
    lk.classList.toggle("open", o);
    hdr.classList.toggle("open", o);
  }
  bg.addEventListener("click", function () {
    menu(bg.getAttribute("aria-expanded") !== "true");
  });
  lk.addEventListener("click", function (e) {
    if (e.target.tagName === "A") menu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") menu(false);
  });
  addEventListener("resize", function () {
    if (innerWidth > 760) menu(false);
  });
  var hd = document.getElementById("hd"),
    bar = document.getElementById("bar");
  function sc() {
    var y = window.scrollY;
    hd.classList.toggle("s", y > 40);
    var h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    g.style.transform = "translateY(" + Math.min(y * 0.15, 80) + "px)";
  }
  addEventListener("scroll", sc, { passive: true });
  sc();
  var io = new IntersectionObserver(
    function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15 },
  );
  document.querySelectorAll(".rv").forEach(function (el) {
    io.observe(el);
  });
  function count(el) {
    var n = +el.dataset.n,
      t = 0,
      st = performance.now();
    (function f(now) {
      t = Math.min((now - st) / 1600, 1);
      el.textContent = Math.round(n * t) + (t === 1 ? "+" : "");
      if (t < 1) requestAnimationFrame(f);
    })(st);
  }
  var co = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) {
        count(e.target);
        co.unobserve(e.target);
      }
    });
  });
  document.querySelectorAll("[data-n]").forEach(function (el) {
    co.observe(el);
  });
  document.getElementById("f").addEventListener("submit", function (e) {
    e.preventDefault();
    var d = new FormData(e.target);
    var m =
      "Quote request%0AName: " +
      encodeURIComponent(d.get("n")) +
      "%0APhone: " +
      encodeURIComponent(d.get("p")) +
      "%0AService: " +
      encodeURIComponent(d.get("s")) +
      "%0AArea: " +
      encodeURIComponent(d.get("a")) +
      "%0ADetails: " +
      encodeURIComponent(d.get("d"));
    document.getElementById("ok").style.display = "block";
    window.open("https://wa.me/919999999999?text=" + m, "_blank");
  });
})();
