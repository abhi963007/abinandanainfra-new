import { a as e } from "./chunk-BEqpzyXh.js";
import { t } from "./react-CFRkDy7n.js";
import { t as n } from "./jsx-runtime-BAjjBXwY.js";
import { n as r, t as i } from "./lenis-react-DPHPAgo_.js";
import { t as a } from "./gsap-Ddm5rcqc.js";
import { t as o } from "./ScrollTrigger-C_v7le1v.js";
var s = e(t(), 1),
  c = n(),
  l = () => {
    let e = r(o.update);
    return (
      (0, s.useEffect)(() => {
        if (!e) return;
        let t = (t) => e.raf(t * 1e3);
        return (
          a.ticker.add(t),
          a.ticker.lagSmoothing(0),
          () => {
            (a.ticker.remove(t), a.ticker.lagSmoothing(500, 33));
          }
        );
      }, [e]),
      null
    );
  },
  u = ({ syncGsap: e = !1, options: t }) => {
    let [n, r] = (0, s.useState)(!1);
    return (
      (0, s.useEffect)(() => {
        r(!window.matchMedia(`(prefers-reduced-motion: reduce)`).matches);
      }, []),
      n
        ? e
          ? (0, c.jsxs)(c.Fragment, {
              children: [
                (0, c.jsx)(i, {
                  root: !0,
                  options: { lerp: 0.1, anchors: !0, ...t, autoRaf: !1 },
                }),
                (0, c.jsx)(l, {}),
              ],
            })
          : (0, c.jsx)(i, {
              root: !0,
              options: { lerp: 0.1, anchors: !0, ...t },
            })
        : null
    );
  };
export { u as t };
