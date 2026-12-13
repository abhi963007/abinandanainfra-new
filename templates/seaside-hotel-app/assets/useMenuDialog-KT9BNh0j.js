import { a as e } from "./chunk-BEqpzyXh.js";
import { t } from "./react-CFRkDy7n.js";
import { n } from "./lenis-react-DPHPAgo_.js";
var r = e(t(), 1),
  i = `a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])`,
  a = (e, t, a, o = !0) => {
    let s = n(),
      c = (0, r.useRef)(a);
    ((0, r.useEffect)(() => {
      c.current = a;
    }),
      (0, r.useEffect)(() => {
        if (!e) return;
        let n = document.documentElement,
          r = n.style.overflow,
          a =
            document.activeElement instanceof HTMLElement &&
            document.activeElement !== document.body
              ? document.activeElement
              : null;
        o && ((n.style.overflow = `hidden`), s?.stop());
        let l = () => {
            let e = t.current;
            if (!e) return [];
            let n = Array.from(e.querySelectorAll(i)).filter(
              (e) => !e.closest(`[inert]`) && e.getClientRects().length > 0,
            );
            return a &&
              !e.contains(a) &&
              a.isConnected &&
              a.hasAttribute(`aria-expanded`)
              ? [a, ...n]
              : n;
          },
          u = requestAnimationFrame(() => {
            let e = t.current;
            l()
              .find((t) => e?.contains(t))
              ?.focus({ preventScroll: !0 });
          }),
          d = (e) => {
            if (e.key === `Escape`) {
              c.current();
              return;
            }
            if (e.key !== `Tab`) return;
            let t = l();
            if (!t.length) return;
            let n = t[0],
              r = t[t.length - 1],
              i = t.indexOf(document.activeElement);
            e.shiftKey && i <= 0
              ? (e.preventDefault(), r.focus())
              : !e.shiftKey &&
                (i === -1 || i === t.length - 1) &&
                (e.preventDefault(), n.focus());
          };
        return (
          document.addEventListener(`keydown`, d),
          () => {
            (cancelAnimationFrame(u),
              document.removeEventListener(`keydown`, d),
              o && ((n.style.overflow = r), s?.start()),
              a?.isConnected && a.focus({ preventScroll: !0 }));
          }
        );
      }, [e, s, o, t]));
  };
export { a as t };
