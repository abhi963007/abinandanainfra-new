import { a as e } from "./chunk-BEqpzyXh.js";
import { t } from "./react-CFRkDy7n.js";
import { C as n, i as r, j as i, z as a } from "./react-azkLsmaj.js";
import { t as o } from "./use-transform-BdtRuqdF.js";
import { t as s } from "./use-motion-value-CJiRt7Nm.js";
function c(e, t, r = {}) {
  let o = e.get(),
    s = null,
    c = o,
    d,
    f = typeof o == `string` ? o.replace(/[\d.-]/g, ``) : void 0,
    p = () => {
      ((s &&= (s.stop(), null)), (e.animation = void 0));
    },
    m = () => {
      let t = u(e.get()),
        n = u(c);
      if (t === n) {
        p();
        return;
      }
      let a = s ? s.getGeneratorVelocity() : e.getVelocity();
      (p(),
        (s = new i({
          keyframes: [t, n],
          velocity: a,
          type: `spring`,
          restDelta: 0.001,
          restSpeed: 0.01,
          ...r,
          onUpdate: d,
        })));
    },
    h = () => {
      (m(),
        (e.animation = s ?? void 0),
        e.events.animationStart?.notify(),
        s?.then(() => {
          ((e.animation = void 0), e.events.animationComplete?.notify());
        }));
    };
  if (
    (e.attach((e, t) => {
      ((c = e), (d = (e) => t(l(e, f))), a.postRender(h));
    }, p),
    n(t))
  ) {
    let n = r.skipInitialAnimation === !0,
      i = t.on(`change`, (t) => {
        n ? ((n = !1), e.jump(l(t, f), !1)) : e.set(l(t, f));
      }),
      a = e.on(`destroy`, i);
    return () => {
      (i(), a());
    };
  }
  return p;
}
function l(e, t) {
  return t ? e + t : e;
}
function u(e) {
  return typeof e == `number` ? e : parseFloat(e);
}
var d = e(t(), 1);
function f(e, t = {}) {
  let { isStatic: i } = (0, d.useContext)(r),
    a = () => (n(e) ? e.get() : e);
  if (i) return o(a);
  let l = s(a());
  return (
    (0, d.useInsertionEffect)(() => c(l, e, t), [l, JSON.stringify(t)]),
    l
  );
}
function p(e, t = {}) {
  return f(e, { type: `spring`, ...t });
}
export { p as t };
