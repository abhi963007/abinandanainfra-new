import { a as e } from "./chunk-BEqpzyXh.js";
import { t } from "./react-CFRkDy7n.js";
import { c as n, n as r, o as i } from "./chunk-QFMPRPBF-DR7tCLsz.js";
import { i as a, n as o, r as s, t as c } from "./kitPalettes-BD6R5VGE.js";
import { t as l } from "./jsx-runtime-BAjjBXwY.js";
var u = e(t(), 1),
  d = l();
function f() {
  let { pathname: e } = i(),
    [t, l] = n(),
    [f, p] = (0, u.useState)(!1),
    [m, h] = (0, u.useState)(null),
    g = (0, u.useRef)(0),
    _ = c(e),
    v = _ && m?.kit === _ && m.palettes.length > 0 ? m.palettes : void 0,
    y = _ && m?.kit === _ ? m.presets : [];
  ((0, u.useEffect)(() => {
    if (!_) return;
    let e = !0;
    return (
      Promise.all([o(_), s(_)]).then(
        ([t, n]) => e && h({ kit: _, palettes: t, presets: n }),
      ),
      () => {
        e = !1;
      }
    );
  }, [_]),
    (0, u.useEffect)(() => () => window.clearTimeout(g.current), []));
  let b = y.find((e) => e.key === t.get(`theme`)),
    x = b?.palette ?? t.get(`palette`),
    S = v?.find((e) => e.name.toLowerCase() === x?.toLowerCase());
  if (
    ((0, u.useLayoutEffect)(() => {
      if (!b) return;
      let e = document.documentElement,
        t = [...new Set([b.fonts.heading, b.fonts.body])],
        n = document.createElement(`link`);
      return (
        (n.rel = `stylesheet`),
        (n.href = `https://fonts.googleapis.com/css?family=${t.map((e) => `${encodeURIComponent(e).replace(/%20/g, `+`)}:300,400,500,600,700,800,900`).join(`|`)}&display=swap`),
        document.head.appendChild(n),
        e.style.setProperty(
          `--font-heading`,
          `"${b.fonts.heading}", sans-serif`,
        ),
        e.style.setProperty(`--font-body`, `"${b.fonts.body}", sans-serif`),
        e.style.setProperty(`font-synthesis-weight`, `none`),
        () => {
          (n.remove(),
            e.style.removeProperty(`--font-heading`),
            e.style.removeProperty(`--font-body`),
            e.style.removeProperty(`font-synthesis-weight`));
        }
      );
    }, [b]),
    (0, u.useLayoutEffect)(() => {
      if (!S) return;
      let e = document.documentElement,
        t = Object.entries(a(S)).filter(([, e]) => e);
      for (let [n, r] of t) e.style.setProperty(n, r);
      return (
        (e.style.colorScheme = S.mode),
        () => {
          for (let [n] of t) e.style.removeProperty(n);
          e.style.colorScheme = ``;
        }
      );
    }, [S]),
    !v)
  )
    return null;
  let C = (e, n) => {
    let r = new URLSearchParams(t);
    (r.delete(`palette`),
      r.delete(`theme`),
      n && r.set(e, n),
      l(r, { replace: !0 }));
  };
  return (0, d.jsxs)(`div`, {
    "data-kit-review": !0,
    className: `fixed bottom-3 left-3 z-[2147483000] flex items-center gap-1.5 rounded-full border border-black/10 bg-white/95 py-1 pl-1 pr-1 font-sans text-xs text-neutral-900 shadow-lg backdrop-blur`,
    style: { colorScheme: `light` },
    children: [
      (0, d.jsx)(`div`, {
        className: `flex shrink-0 gap-0.5 pl-1.5`,
        "aria-hidden": `true`,
        children: S
          ? [`--background`, `--primary`, `--accent`, `--deep`].map((e) =>
              (0, d.jsx)(
                `div`,
                {
                  className: `size-3 rounded-full border border-black/10`,
                  style: { background: S.vars[e] },
                },
                e,
              ),
            )
          : (0, d.jsx)(`div`, {
              className: `size-3 rounded-full border border-black/20`,
            }),
      }),
      (0, d.jsxs)(`select`, {
        "aria-label": `Palette`,
        value: S?.name ?? ``,
        onChange: (e) => C(`palette`, e.target.value),
        className: `max-w-40 cursor-pointer rounded-full bg-transparent py-1 pl-1 pr-1 text-xs text-neutral-900 outline-none`,
        children: [
          (0, d.jsx)(`option`, { value: ``, children: `Kit default` }),
          [`light`, `dark`].map((e) =>
            (0, d.jsx)(
              `optgroup`,
              {
                label: e === `light` ? `Light` : `Dark`,
                children: v
                  .filter((t) => t.mode === e)
                  .map((e) =>
                    (0, d.jsx)(
                      `option`,
                      {
                        value: e.name,
                        children: e.editor ? `${e.name} (editor)` : e.name,
                      },
                      e.name,
                    ),
                  ),
              },
              e,
            ),
          ),
        ],
      }),
      y.length > 0 &&
        (0, d.jsxs)(`select`, {
          "aria-label": `Theme`,
          value: b?.key ?? ``,
          onChange: (e) => C(`theme`, e.target.value),
          className: `max-w-40 cursor-pointer rounded-full border-l border-black/10 bg-transparent py-1 pl-2 pr-1 text-xs text-neutral-900 outline-none`,
          children: [
            (0, d.jsx)(`option`, { value: ``, children: `Theme` }),
            y.map((e) =>
              (0, d.jsxs)(
                `option`,
                { value: e.key, children: [e.name, ` · `, e.fonts.heading] },
                e.key,
              ),
            ),
          ],
        }),
      (0, d.jsx)(`button`, {
        type: `button`,
        onClick: async () => {
          try {
            await navigator.clipboard.writeText(window.location.href);
          } catch {
            return;
          }
          (p(!0),
            window.clearTimeout(g.current),
            (g.current = window.setTimeout(() => p(!1), 1200)));
        },
        className: `cursor-pointer rounded-full bg-neutral-900 px-2.5 py-1 text-xs text-white`,
        children: f ? `Copied` : `Copy link`,
      }),
      (0, d.jsx)(r, {
        to: `/palettes`,
        className: `rounded-full px-2 py-1 text-xs text-neutral-600 hover:text-neutral-900`,
        children: `All`,
      }),
    ],
  });
}
export { f as default };
