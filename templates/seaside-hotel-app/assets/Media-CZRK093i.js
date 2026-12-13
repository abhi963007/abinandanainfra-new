import { a as e } from "./chunk-BEqpzyXh.js";
import { t } from "./react-CFRkDy7n.js";
import "./videoPlayback-4KU2ziDk.js";
import { t as n } from "./jsx-runtime-BAjjBXwY.js";
import { t as r } from "./react-azkLsmaj.js";
import { n as i, r as a, t as o } from "./mediaSrc-z4bRx4eO.js";
import { t as s } from "./earlyImages-BFA5BCiF.js";
var c = e(t(), 1),
  l = n(),
  u = [
    `alt`,
    `onLoad`,
    `srcSet`,
    `sizes`,
    `loading`,
    `decoding`,
    `fetchPriority`,
  ],
  d = (e) => {
    let t = { ...e };
    for (let e of u) delete t[e];
    return {
      ...t,
      "aria-label": e.alt || void 0,
      onLoadedData: e.onLoad,
      autoPlay: !0,
      muted: !0,
      loop: !0,
      playsInline: !0,
    };
  },
  f = (e) => {
    if (e.srcSet) return e;
    let t = a(e.src);
    return t ? { ...e, srcSet: t, sizes: e.sizes ?? `100vw` } : e;
  };
function p(e) {
  (0, c.useEffect)(s, []);
  let t = { ...e, src: i(e.src) };
  return o(t.src)
    ? (0, l.jsx)(`video`, { "data-webild-media": ``, ...d(t) })
    : (0, l.jsx)(`img`, { "data-webild-media": ``, ...f(t) });
}
function m(e) {
  (0, c.useEffect)(s, []);
  let t = { ...e, src: i(e.src) };
  return o(t.src)
    ? (0, l.jsx)(r.video, { "data-webild-media": ``, ...d(t) })
    : (0, l.jsx)(r.img, { "data-webild-media": ``, ...f(t) });
}
export { m as n, p as t };
