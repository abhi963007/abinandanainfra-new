import { a as e } from "./chunk-BEqpzyXh.js";
import { t } from "./react-CFRkDy7n.js";
import { t as n } from "./lenis-DkV2Wnxd.js";
import { t as r } from "./jsx-runtime-BAjjBXwY.js";
var i = e(t(), 1),
  a = r(),
  o = class {
    listeners = [];
    constructor(e) {
      this.state = e;
    }
    set(e) {
      this.state = e;
      for (let e of this.listeners) e(this.state);
    }
    subscribe(e) {
      return (
        (this.listeners = [...this.listeners, e]),
        () => {
          this.listeners = this.listeners.filter((t) => t !== e);
        }
      );
    }
    get() {
      return this.state;
    }
  };
function s(e) {
  let [t, n] = (0, i.useState)(e.get());
  return ((0, i.useEffect)(() => e.subscribe((e) => n(e)), [e]), t);
}
var c = (0, i.createContext)(null),
  l = new o(null),
  u = (0, i.forwardRef)(
    (
      {
        children: e,
        root: t = !1,
        options: r = {},
        autoRaf: o = !0,
        className: s = ``,
        ...u
      },
      d,
    ) => {
      let f = (0, i.useRef)(null),
        p = (0, i.useRef)(null),
        [m, h] = (0, i.useState)(void 0);
      ((0, i.useImperativeHandle)(
        d,
        () => ({ wrapper: f.current, content: p.current, lenis: m }),
        [m],
      ),
        (0, i.useEffect)(() => {
          let e = new n({
            ...r,
            ...(f.current &&
              p.current && { wrapper: f.current, content: p.current }),
            autoRaf: r?.autoRaf ?? o,
          });
          return (
            h(e),
            () => {
              (e.destroy(), h(void 0));
            }
          );
        }, [o, JSON.stringify({ ...r, wrapper: null, content: null })]));
      let g = (0, i.useRef)([]),
        _ = (0, i.useCallback)((e, t) => {
          (g.current.push({ callback: e, priority: t }),
            g.current.sort((e, t) => e.priority - t.priority));
        }, []),
        v = (0, i.useCallback)((e) => {
          g.current = g.current.filter((t) => t.callback !== e);
        }, []);
      return (
        (0, i.useEffect)(() => {
          if (t && m)
            return (
              l.set({ lenis: m, addCallback: _, removeCallback: v }),
              () => l.set(null)
            );
        }, [t, m, _, v]),
        (0, i.useEffect)(() => {
          if (!m) return;
          let e = (e) => {
            for (let { callback: t } of g.current) t(e);
          };
          return (
            m.on(`scroll`, e),
            () => {
              m.off(`scroll`, e);
            }
          );
        }, [m]),
        e
          ? (0, a.jsx)(c.Provider, {
              value: { lenis: m, addCallback: _, removeCallback: v },
              children:
                t && t !== `asChild`
                  ? e
                  : (0, a.jsx)(`div`, {
                      ref: f,
                      className: `${s} ${m?.className ?? ``}`.trim(),
                      ...u,
                      children: (0, a.jsx)(`div`, { ref: p, children: e }),
                    }),
            })
          : null
      );
    },
  ),
  d = {};
function f(e, t = [], n = 0) {
  let r = (0, i.useContext)(c),
    a = s(l),
    { lenis: o, addCallback: u, removeCallback: f } = r ?? a ?? d;
  return (
    (0, i.useEffect)(() => {
      if (e && u && f && o)
        return (
          u(e, n),
          e(o),
          () => {
            f(e);
          }
        );
    }, [o, u, f, n, ...t, e]),
    o
  );
}
export { f as n, u as t };
