import { E as e, P as t, rt as n } from "./react-azkLsmaj.js";
import { t as r } from "./use-combine-values-CGBPrihj.js";
function i(...e) {
  let n = !Array.isArray(e[0]),
    r = n ? 0 : -1,
    i = e[0 + r],
    a = e[1 + r],
    o = e[2 + r],
    s = e[3 + r],
    c = t(a, o, s);
  return n ? c(i) : c;
}
function a(t) {
  ((e.current = []), t());
  let n = r(e.current, t);
  return ((e.current = void 0), n);
}
function o(e, t, n, r) {
  if (typeof e == `function`) return a(e);
  if (n !== void 0 && !Array.isArray(n) && typeof t != `function`)
    return c(e, t, n, r);
  let o = typeof t == `function` ? t : i(t, n, r),
    l = Array.isArray(e) ? s(e, o) : s([e], ([e]) => o(e)),
    u = Array.isArray(e) ? void 0 : e.accelerate;
  return (
    u &&
      !u.isTransformed &&
      typeof t != `function` &&
      Array.isArray(n) &&
      r?.clamp !== !1 &&
      (l.accelerate = {
        ...u,
        times: t,
        keyframes: n,
        isTransformed: !0,
        ...(r?.ease ? { ease: r.ease } : {}),
      }),
    l
  );
}
function s(e, t) {
  let i = n(() => []);
  return r(e, () => {
    i.length = 0;
    let n = e.length;
    for (let t = 0; t < n; t++) i[t] = e[t].get();
    return t(i);
  });
}
function c(e, t, r, i) {
  let a = n(() => Object.keys(r)),
    s = n(() => ({}));
  for (let n of a) s[n] = o(e, t, r[n], i);
  return s;
}
export { o as t };
