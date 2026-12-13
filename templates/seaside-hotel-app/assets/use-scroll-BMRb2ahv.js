import { a as e } from "./chunk-BEqpzyXh.js";
import { t } from "./react-CFRkDy7n.js";
import {
  $ as n,
  A as r,
  B as i,
  D as a,
  M as o,
  P as s,
  R as c,
  X as l,
  Y as u,
  Z as d,
  _ as f,
  h as p,
  k as m,
  nt as h,
  q as g,
  rt as _,
  v,
  y,
  z as b,
} from "./react-azkLsmaj.js";
function x(e, t) {
  let n,
    r = () => {
      let { currentTime: r } = t,
        i = (r === null ? 0 : r.value) / 100;
      (n !== i && e(i), (n = i));
    };
  return (b.preUpdate(r, !0), () => c(r));
}
var S = e(t(), 1);
function C(e) {
  return typeof window > `u` ? !1 : e ? r() : m();
}
var ee = 50,
  w = () => ({
    current: 0,
    offset: [],
    progress: 0,
    scrollLength: 0,
    targetOffset: 0,
    targetLength: 0,
    containerLength: 0,
    velocity: 0,
  }),
  T = () => ({ time: 0, x: w(), y: w() }),
  E = {
    x: { length: `Width`, position: `Left` },
    y: { length: `Height`, position: `Top` },
  };
function D(e, t, n, r) {
  let i = n[t],
    { length: a, position: o } = E[t],
    s = i.current,
    c = n.time;
  ((i.current = Math.abs(e[`scroll${o}`])),
    (i.scrollLength = e[`scroll${a}`] - e[`client${a}`]),
    (i.offset.length = 0),
    (i.offset[0] = 0),
    (i.offset[1] = i.scrollLength),
    (i.progress = u(0, i.scrollLength, i.current)));
  let l = r - c;
  i.velocity = l > ee ? 0 : g(i.current - s, l);
}
function O(e, t, n) {
  (D(e, `x`, t, n), D(e, `y`, t, n), (t.time = n));
}
function k(e, t) {
  let n = { x: 0, y: 0 },
    r = e;
  for (; r && r !== t;)
    if (y(r))
      ((n.x += r.offsetLeft), (n.y += r.offsetTop), (r = r.offsetParent));
    else if (r.tagName === `svg`) {
      let e = r.getBoundingClientRect();
      r = r.parentElement;
      let t = r.getBoundingClientRect();
      ((n.x += e.left - t.left), (n.y += e.top - t.top));
    } else if (r instanceof SVGGraphicsElement) {
      let { x: e, y: t } = r.getBBox();
      ((n.x += e), (n.y += t));
      let i = null,
        a = r.parentNode;
      for (; !i;) (a.tagName === `svg` && (i = a), (a = r.parentNode));
      r = i;
    } else break;
  return n;
}
var A = { start: 0, center: 0.5, end: 1 };
function j(e, t, n = 0) {
  let r = 0;
  if ((e in A && (e = A[e]), typeof e == `string`)) {
    let t = parseFloat(e);
    e.endsWith(`px`)
      ? (r = t)
      : e.endsWith(`%`)
        ? (e = t / 100)
        : e.endsWith(`vw`)
          ? (r = (t / 100) * document.documentElement.clientWidth)
          : e.endsWith(`vh`)
            ? (r = (t / 100) * document.documentElement.clientHeight)
            : (e = t);
  }
  return (typeof e == `number` && (r = t * e), n + r);
}
var M = [0, 0];
function N(e, t, n, r) {
  let i = Array.isArray(e) ? e : M,
    a = 0,
    o = 0;
  return (
    typeof e == `number`
      ? (i = [e, e])
      : typeof e == `string` &&
        ((e = e.trim()),
        (i = e.includes(` `) ? e.split(` `) : [e, A[e] ? e : `0`])),
    (a = j(i[0], n, r)),
    (o = j(i[1], t)),
    a - o
  );
}
var P = {
    Enter: [
      [0, 1],
      [1, 1],
    ],
    Exit: [
      [0, 0],
      [1, 0],
    ],
    Any: [
      [1, 0],
      [0, 1],
    ],
    All: [
      [0, 0],
      [1, 1],
    ],
  },
  te = { x: 0, y: 0 };
function ne(e) {
  return `getBBox` in e && e.tagName !== `svg`
    ? e.getBBox()
    : { width: e.clientWidth, height: e.clientHeight };
}
function re(e, t, r) {
  let { offset: i = P.All } = r,
    { target: a = e, axis: c = `y` } = r,
    l = c === `y` ? `height` : `width`,
    u = a === e ? te : k(a, e),
    d = a === e ? { width: e.scrollWidth, height: e.scrollHeight } : ne(a),
    f = { width: e.clientWidth, height: e.clientHeight };
  t[c].offset.length = 0;
  let p = !t[c].interpolate,
    m = i.length;
  for (let e = 0; e < m; e++) {
    let n = N(i[e], f[l], d[l], u[c]);
    (!p && n !== t[c].interpolatorOffsets[e] && (p = !0), (t[c].offset[e] = n));
  }
  (p &&
    ((t[c].interpolate = s(t[c].offset, o(i), { clamp: !1 })),
    (t[c].interpolatorOffsets = [...t[c].offset])),
    (t[c].progress = n(0, 1, t[c].interpolate(t[c].current))));
}
function ie(e, t = e, n) {
  if (((n.x.targetOffset = 0), (n.y.targetOffset = 0), t !== e)) {
    let r = t;
    for (; r && r !== e;)
      ((n.x.targetOffset += r.offsetLeft),
        (n.y.targetOffset += r.offsetTop),
        (r = r.offsetParent));
  }
  ((n.x.targetLength = t === e ? t.scrollWidth : t.clientWidth),
    (n.y.targetLength = t === e ? t.scrollHeight : t.clientHeight),
    (n.x.containerLength = e.clientWidth),
    (n.y.containerLength = e.clientHeight));
}
function ae(e, t, n, r = {}) {
  return {
    measure: (t) => {
      (ie(e, r.target, n), O(e, n, t), (r.offset || r.target) && re(e, n, r));
    },
    notify: () => t(n),
  };
}
var F = new WeakMap(),
  I = new WeakMap(),
  L = new WeakMap(),
  R = new WeakMap(),
  z = new WeakMap(),
  B = (e) => (e === document.scrollingElement ? window : e);
function V(
  e,
  {
    container: t = document.scrollingElement,
    trackContentSize: n = !1,
    ...r
  } = {},
) {
  if (!t) return l;
  let a = L.get(t);
  a || ((a = new Set()), L.set(t, a));
  let o = ae(t, e, T(), r);
  if ((a.add(o), !F.has(t))) {
    let e = () => {
        for (let e of a) e.measure(i.timestamp);
        b.preUpdate(n);
      },
      n = () => {
        for (let e of a) e.notify();
      },
      r = () => b.read(e);
    F.set(t, r);
    let o = B(t);
    (window.addEventListener(`resize`, r),
      t !== document.documentElement && I.set(t, p(t, r)),
      o.addEventListener(`scroll`, r),
      r());
  }
  if (n && !z.has(t)) {
    let e = F.get(t),
      n = { width: t.scrollWidth, height: t.scrollHeight };
    R.set(t, n);
    let r = b.read(() => {
      let r = t.scrollWidth,
        i = t.scrollHeight;
      (n.width !== r || n.height !== i) && (e(), (n.width = r), (n.height = i));
    }, !0);
    z.set(t, r);
  }
  let s = F.get(t);
  return (
    b.read(s, !1, !0),
    () => {
      c(s);
      let e = L.get(t);
      if (!e || (e.delete(o), e.size)) return;
      let n = F.get(t);
      (F.delete(t),
        n &&
          (B(t).removeEventListener(`scroll`, n),
          I.get(t)?.(),
          window.removeEventListener(`resize`, n)));
      let r = z.get(t);
      (r && (c(r), z.delete(t)), R.delete(t));
    }
  );
}
var H = [
    [P.Enter, `entry`],
    [P.Exit, `exit`],
    [P.Any, `cover`],
    [P.All, `contain`],
  ],
  U = { start: 0, end: 1 };
function W(e) {
  let t = e.trim().split(/\s+/);
  if (t.length !== 2) return;
  let n = U[t[0]],
    r = U[t[1]];
  if (!(n === void 0 || r === void 0)) return [n, r];
}
function G(e) {
  if (e.length !== 2) return;
  let t = [];
  for (let n of e)
    if (Array.isArray(n)) t.push(n);
    else if (typeof n == `string`) {
      let e = W(n);
      if (!e) return;
      t.push(e);
    } else return;
  return t;
}
function K(e, t) {
  let n = G(e);
  if (!n) return !1;
  for (let e = 0; e < 2; e++) {
    let r = n[e],
      i = t[e];
    if (r[0] !== i[0] || r[1] !== i[1]) return !1;
  }
  return !0;
}
function q(e) {
  if (!e) return { rangeStart: `contain 0%`, rangeEnd: `contain 100%` };
  for (let [t, n] of H)
    if (K(e, t)) return { rangeStart: `${n} 0%`, rangeEnd: `${n} 100%` };
}
var J = new Map();
function Y(e) {
  let t = { value: 0 };
  return {
    currentTime: t,
    cancel: V((n) => {
      t.value = n[e.axis].progress * 100;
    }, e),
  };
}
function X({ source: e, container: t, ...n }) {
  let { axis: r } = n;
  e && (t = e);
  let i = J.get(t);
  i || ((i = new Map()), J.set(t, i));
  let a = n.target ?? `self`,
    o = i.get(a);
  o || ((o = {}), i.set(a, o));
  let s = r + (n.offset ?? []).join(`,`);
  return (
    o[s] ||
      (n.target && C(n.target)
        ? q(n.offset)
          ? (o[s] = new ViewTimeline({ subject: n.target, axis: r }))
          : (o[s] = Y({ container: t, ...n }))
        : C()
          ? (o[s] = new ScrollTimeline({ source: t, axis: r }))
          : (o[s] = Y({ container: t, ...n }))),
    o[s]
  );
}
function oe(e, t) {
  let n = X(t),
    r = t.target ? q(t.offset) : void 0,
    i = t.target ? C(t.target) && !!r : C();
  return e.attachTimeline({
    timeline: i ? n : void 0,
    ...(r && i && { rangeStart: r.rangeStart, rangeEnd: r.rangeEnd }),
    observe: (e) => (
      e.pause(),
      x((t) => {
        e.time = e.iterationDuration * t;
      }, n)
    ),
  });
}
function se(e) {
  return e && (e.target || e.offset);
}
function ce(e) {
  return e.length === 2;
}
function le(e, t) {
  return ce(e) || se(t)
    ? V((n) => {
        e(n[t.axis].progress, n);
      }, t)
    : x(e, X(t));
}
function Z(
  e,
  { axis: t = `y`, container: n = document.scrollingElement, ...r } = {},
) {
  if (!n) return l;
  let i = { axis: t, container: n, ...r };
  return typeof e == `function` ? le(e, i) : oe(e, i);
}
var ue = () => ({
    scrollX: a(0),
    scrollY: a(0),
    scrollXProgress: a(0),
    scrollYProgress: a(0),
  }),
  Q = (e) => (e ? !e.current : !1);
function $(e, t, n, r) {
  return {
    factory: (i) => {
      let a,
        o = () => {
          if (Q(n) || Q(r)) {
            v.read(o);
            return;
          }
          a = Z(i, {
            ...t,
            axis: e,
            container: n?.current || void 0,
            target: r?.current || void 0,
          });
        };
      return (
        v.read(o),
        () => {
          (f(o), a?.());
        }
      );
    },
    times: [0, 1],
    keyframes: [0, 1],
    ease: (e) => e,
    duration: 1,
  };
}
function de(e, t) {
  return typeof window > `u` ? !1 : e ? r() && !!q(t) : m();
}
function fe({ container: e, target: t, ...n } = {}) {
  let r = _(ue);
  de(t, n.offset) &&
    ((r.scrollXProgress.accelerate = $(`x`, n, e, t)),
    (r.scrollYProgress.accelerate = $(`y`, n, e, t)));
  let i = (0, S.useRef)(null),
    a = (0, S.useRef)(!1),
    o = (0, S.useCallback)(
      () => (
        (i.current = Z(
          (e, { x: t, y: n }) => {
            (r.scrollX.set(t.current),
              r.scrollXProgress.set(t.progress),
              r.scrollY.set(n.current),
              r.scrollYProgress.set(n.progress));
          },
          {
            ...n,
            container: e?.current || void 0,
            target: t?.current || void 0,
          },
        )),
        () => {
          i.current?.();
        }
      ),
      [e, t, JSON.stringify(n.offset)],
    );
  return (
    h(() => {
      if (((a.current = !1), Q(e) || Q(t))) {
        a.current = !0;
        return;
      } else return o();
    }, [o]),
    (0, S.useEffect)(() => {
      if (!a.current) return;
      let n,
        r = () => {
          let r = Q(e),
            i = Q(t);
          (d(!r, `Container ref is defined but not hydrated`, `use-scroll-ref`),
            d(!i, `Target ref is defined but not hydrated`, `use-scroll-ref`),
            !r && !i && (n = o()));
        };
      return (
        v.read(r),
        () => {
          (f(r), n?.());
        }
      );
    }, [o]),
    r
  );
}
export { fe as t };
