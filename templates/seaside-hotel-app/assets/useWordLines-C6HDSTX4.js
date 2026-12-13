import { a as e } from "./chunk-BEqpzyXh.js";
import { t } from "./react-CFRkDy7n.js";
var n = e(t(), 1),
  r = (e, t) => {
    let [r, i] = (0, n.useState)([]);
    return (
      (0, n.useLayoutEffect)(() => {
        let t = e.current;
        if (!t) return;
        let n = 0,
          r = !0,
          a = () => {
            let e = [],
              n = NaN,
              r = -1;
            (t.querySelectorAll(`[data-word]`).forEach((t) => {
              ((r < 0 || Math.abs(t.offsetTop - n) > 2) &&
                (r++, (n = t.offsetTop)),
                e.push(r));
            }),
              i((t) => (t.join() === e.join() ? t : e)));
          },
          o = () => {
            (cancelAnimationFrame(n), (n = requestAnimationFrame(a)));
          };
        (a(), document.fonts.ready.then(() => r && o()));
        let s = new ResizeObserver(o);
        return (
          s.observe(t),
          () => {
            ((r = !1), cancelAnimationFrame(n), s.disconnect());
          }
        );
      }, [e, t]),
      r
    );
  };
export { r as t };
