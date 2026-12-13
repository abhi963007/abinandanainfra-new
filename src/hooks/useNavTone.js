import { useEffect } from "react";

/**
 * Sets html[data-nav-tone="footer"] while the top bar sits over the footer or
 * the "A home of your own" CTA, so the navbar can switch to plain white there
 * (it keeps its colour-inverting blend everywhere else). See abinandana.css.
 */
export function useNavTone(sectionIds = ["footer", "cta"]) {
  useEffect(() => {
    let raf = 0;
    const root = document.documentElement;
    const check = () => {
      raf = 0;
      const on = sectionIds.some((id) => {
        const el = document.getElementById(id);
        if (!el) {
          return false;
        }
        const r = el.getBoundingClientRect();
        return r.top <= 90 && r.bottom > 90;
      });
      if (on) {
        root.setAttribute("data-nav-tone", "footer");
      } else {
        root.removeAttribute("data-nav-tone");
      }
    };
    const request = () => {
      if (!raf) {
        raf = requestAnimationFrame(check);
      }
    };
    window.addEventListener("scroll", request, {
      passive: true,
    });
    window.addEventListener("resize", request);
    const timer = setInterval(request, 500);
    request();
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      clearInterval(timer);
      cancelAnimationFrame(raf);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
}
