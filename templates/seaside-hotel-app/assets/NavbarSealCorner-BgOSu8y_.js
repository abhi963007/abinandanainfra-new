import { a as e } from "./chunk-BEqpzyXh.js";
import { t } from "./react-CFRkDy7n.js";
import { t as n } from "./jsx-runtime-BAjjBXwY.js";
import { t as r } from "./react-azkLsmaj.js";
import { t as i } from "./use-scroll-BMRb2ahv.js";
import { t as a } from "./use-transform-BdtRuqdF.js";
import { t as o } from "./AnimatePresence-DVI7xi0-.js";
import { t as s } from "./use-reduced-motion-B32dfh5T.js";
import { t as c } from "./useMenuDialog-KT9BNh0j.js";
import MP from "./MenuPanel.js";
var l = e(t(), 1),
  u = n(),
  d = [0.25, 1, 0.5, 1],
  f = ({
    brand: e = `Villa Solenne`,
    navItems: t = [],
    cta: n = { text: `Book a stay`, href: `#contact` },
    menuText: f = `Menu`,
    closeText: p = `Close`,
    delay: m = 2.2,
  }) => {
    let h = s(),
      [g, _] = (0, l.useState)(!1),
      v = (0, l.useRef)(null),
      y = (0, l.useId)(),
      { scrollYProgress: b } = i(),
      x = a(b, (e) => String(Math.round(e * 100)).padStart(2, `0`));
    c(g, v, () => _(!1));
    let S = `${e} · ${e} · `;
    return (0, u.jsxs)(u.Fragment, {
      children: [
        (0, u.jsxs)(r.nav, {
          "aria-label": `Main`,
          initial: h || !m ? !1 : { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 0.8, delay: m },
          className: `ab-nav pointer-events-none fixed inset-0 z-50 text-white mix-blend-difference`,
          children: [
            (0, u.jsxs)(`a`, {
              href: `/templates/seaside-hotel`,
              "aria-label": e,
              className: `pointer-events-auto absolute left-[var(--gutter)] top-[clamp(1rem,3vh,1.75rem)] block size-[4.5rem]`,
              children: [
                (0, u.jsxs)(`svg`, {
                  viewBox: `0 0 100 100`,
                  fill: `none`,
                  className: `absolute inset-0 size-full animate-[spin_30s_linear_infinite] motion-reduce:animate-none`,
                  children: [
                    (0, u.jsx)(`defs`, {
                      children: (0, u.jsx)(`path`, {
                        id: y,
                        d: `M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0`,
                      }),
                    }),
                    (0, u.jsx)(`text`, {
                      fill: `currentColor`,
                      className: `text-[length:var(--text-label)] uppercase tracking-[0.3em]`,
                      children: (0, u.jsx)(`textPath`, {
                        href: `#${y}`,
                        textLength: `236`,
                        children: S,
                      }),
                    }),
                  ],
                }),
                (0, u.jsxs)(`svg`, {
                  viewBox: `0 0 24 24`,
                  fill: `none`,
                  stroke: `currentColor`,
                  strokeWidth: 1,
                  className: `absolute left-1/2 top-1/2 size-[1.25rem] -translate-x-1/2 -translate-y-1/2`,
                  children: [
                    [0, 45, 90, 135].map((e) =>
                      (0, u.jsx)(
                        `path`,
                        { d: `M12 1 V23`, transform: `rotate(${e} 12 12)` },
                        e,
                      ),
                    ),
                    (0, u.jsx)(`circle`, { cx: `12`, cy: `12`, r: `3.2` }),
                  ],
                }),
              ],
            }),
            (0, u.jsxs)(`div`, {
              className: `pointer-events-auto absolute right-[var(--gutter)] top-[clamp(1rem,3vh,1.75rem)] flex h-[4.5rem] items-center gap-[0.75rem]`,
              children: [
                n &&
                  (0, u.jsx)(`a`, {
                    href: n.href,
                    className: `flex h-[2.75rem] items-center whitespace-nowrap rounded-full border border-current px-[1.25rem] text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] transition-opacity duration-300 hover:opacity-70`,
                    children: n.text,
                  }),
                t.length > 0 &&
                  (0, u.jsxs)(`button`, {
                    type: `button`,
                    "aria-expanded": g,
                    "aria-label": g ? p : f,
                    onClick: () => _((e) => !e),
                    className: `flex size-[2.75rem] flex-col items-center justify-center gap-[0.3rem] rounded-full border border-current`,
                    children: [
                      (0, u.jsx)(`div`, {
                        "aria-hidden": `true`,
                        className: `h-px w-[1rem] bg-current`,
                      }),
                      (0, u.jsx)(`div`, {
                        "aria-hidden": `true`,
                        className: `h-px w-[1rem] bg-current`,
                      }),
                    ],
                  }),
              ],
            }),
            (0, u.jsxs)(`div`, {
              className: `absolute left-[calc(var(--gutter)+2.25rem)] top-1/2 hidden -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-[0.75rem] lg:flex`,
              children: [
                (0, u.jsx)(`div`, {
                  className: `relative h-[8rem] w-px bg-current/25`,
                  children: (0, u.jsx)(r.div, {
                    style: { scaleY: b },
                    className: `absolute inset-0 origin-top bg-current`,
                  }),
                }),
                (0, u.jsx)(r.p, {
                  "aria-hidden": `true`,
                  className: `text-[length:var(--text-label)] tabular-nums tracking-[0.1em]`,
                  children: x,
                }),
              ],
            }),
          ],
        }),
        (0, u.jsx)(o, {
          children:
            g &&
            (0, u.jsxs)(
              r.div,
              {
                ref: v,
                role: `dialog`,
                "aria-modal": `true`,
                "aria-label": f,
                initial: h
                  ? { opacity: 0 }
                  : { clipPath: `inset(0% 0% 100% 0% round 0 0 50vw 50vw)` },
                animate: h
                  ? { opacity: 1 }
                  : { clipPath: `inset(0% 0% 0% 0% round 0 0 0vw 0vw)` },
                exit: h
                  ? { opacity: 0 }
                  : { clipPath: `inset(0% 0% 100% 0% round 0 0 50vw 50vw)` },
                transition: { duration: 0.8, ease: [0.75, 0, 0.25, 1] },
                className: `ab-menu fixed inset-0 z-[70] bg-deep text-deep-foreground`,
                children: (0, u.jsx)(MP, { items: t, cta: n, close: () => _(!1), closeLabel: p, reduce: h, brand: e }),
              },
              `panel`,
            ),
        }),
      ],
    });
  };
export { f as default };
