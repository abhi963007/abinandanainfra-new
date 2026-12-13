/* Marks html[data-nav-tone="footer"] while the top bar sits over the footer,
   so the navbar can switch to plain white there (it keeps its blend tone elsewhere). */
(function () {
  var raf = 0;
  function check() {
    raf = 0;
    var foot = document.getElementById("footer");
    var on = false;
    if (foot) {
      var r = foot.getBoundingClientRect();
      on = r.top <= 90 && r.bottom > 0;
    }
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
