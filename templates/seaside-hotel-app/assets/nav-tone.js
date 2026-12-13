/* Marks html[data-nav-tone="footer"] while the top bar sits over the footer or the "home of your own" CTA,
   so the navbar can switch to plain white there (it keeps its blend tone elsewhere). */
(function () {
  var raf = 0;
  function check() {
    raf = 0;
    var on = false;
    ["footer", "cta"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      var r = el.getBoundingClientRect();
      if (r.top <= 90 && r.bottom > 90) on = true;
    });
    var root = document.documentElement;
    if (on) root.setAttribute("data-nav-tone", "footer");
    else root.removeAttribute("data-nav-tone");
  }
  function req() { if (!raf) raf = requestAnimationFrame(check); }
  window.addEventListener("scroll", req, { passive: true });
  window.addEventListener("resize", req);
  setInterval(req, 500);
  req();
})();
