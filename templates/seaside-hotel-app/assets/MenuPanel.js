import { a as e } from "./chunk-BEqpzyXh.js";
import { t } from "./react-CFRkDy7n.js";
import { t as n } from "./jsx-runtime-BAjjBXwY.js";
import { t as r } from "./react-azkLsmaj.js";
var l = e(t(), 1),
  u = n();
const jsx = u.jsx,
  jsxs = u.jsxs;
const EASE = [0.25, 1, 0.5, 1];
const IMG = `/templates/seaside-hotel-app/images/`;
const PREVIEW = [
  [/about/, `luxury-villa-arches-pool-1600.webp`, `Since 2005`],
  [/projects/, `outdoor-swimming-pool-with-umbrella-chair-1600.webp`, `Villas · Apartments · Commercial`],
  [/careers/, `luxury-modern-spa-exterior-architecture-1600.webp`, `Work with us`],
  [/blogs/, `window-shadow-bedroom-wall-1600.webp`, `Insights & updates`],
  [/contact/, `trendy-modern-design-twolevel-apartment-with-1600.webp`, `Visit our office`],
  [/nri/, `santorini-garden-1600.webp`, `NRI services`],
  [/.*/, `hero-reveal-poster.jpg`, `Sunshine your dreams`],
];
const pick = (href) => PREVIEW.find((p) => p[0].test(href || ``)) || PREVIEW[PREVIEW.length - 1];
function Ico({ d }) {
  return jsx(`svg`, { viewBox: `0 0 24 24`, width: 18, height: 18, fill: `none`, stroke: `currentColor`, strokeWidth: 1.5, "aria-hidden": `true`, children: d.map((p, i) => jsx(`path`, { d: p }, i)) });
}
const IG = [`M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z`, `M12 8.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7z`, `M17.5 6.5h.01`];
const FB = [`M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8a1 1 0 0 1 1-1z`];

/* Full-screen menu: numbered links on the left with a live photo preview,
   contact details + enquiry button on the right. Layout per breakpoint in CSS. */
function MenuPanel({ items = [], cta, close, closeLabel, reduce, brand }) {
  const here = typeof window > `u` ? `` : window.location.pathname.replace(/\/+$/, ``);
  const [hover, setHover] = l.useState(() => {
    const i = items.findIndex((it) => it.href.replace(/\/+$/, ``) === here);
    return i < 0 ? 0 : i;
  });
  const prev = pick(items[hover] && items[hover].href);
  const rise = (i) => ({
    initial: reduce ? !1 : { y: `110%` },
    animate: { y: `0%` },
    transition: { duration: 0.9, ease: EASE, delay: 0.35 + i * 0.06 },
  });
  const fade = (dl) => ({
    initial: reduce ? !1 : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE, delay: dl },
  });
  return jsxs(`div`, {
    className: `mp-root`,
    children: [
      jsxs(`div`, {
        className: `mp-top`,
        children: [
          jsx(`a`, { href: `/templates/seaside-hotel`, onClick: close, className: `mp-brand`, children: brand }),
          jsxs(`button`, {
            type: `button`,
            onClick: close,
            "aria-label": closeLabel,
            className: `mp-close`,
            children: [jsx(`span`, { className: `mp-close-t`, children: closeLabel }), jsx(`span`, { className: `mp-x`, "aria-hidden": `true` })],
          }),
        ],
      }),
      jsxs(`div`, {
        className: `mp-body`,
        children: [
          jsx(`nav`, {
            className: `mp-nav`,
            "aria-label": `Menu`,
            children: jsx(`ul`, {
              children: items.map((it, i) =>
                jsx(
                  `li`,
                  {
                    className: `mp-li` + (it.href.replace(/\/+$/, ``) === here ? ` is-current` : ``),
                    children: jsxs(r.a, {
                      href: it.href,
                      onClick: close,
                      onMouseEnter: () => setHover(i),
                      onFocus: () => setHover(i),
                      className: `mp-link` + (i === hover ? ` is-hover` : ``),
                      ...rise(i),
                      children: [
                        jsx(`span`, { className: `mp-num`, children: String(i + 1).padStart(2, `0`) }),
                        jsx(`span`, { className: `mp-name`, children: it.name }),
                        jsx(`span`, { className: `mp-arrow`, "aria-hidden": `true`, children: `→` }),
                      ],
                    }),
                  },
                  it.href,
                ),
              ),
            }),
          }),
          jsxs(r.aside, {
            className: `mp-aside`,
            ...fade(0.55),
            children: [
              jsxs(`div`, {
                className: `mp-preview`,
                children: [
                  jsx(r.img, { src: IMG + prev[1], alt: ``, initial: { opacity: 0, scale: 1.08 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 0.7, ease: EASE } }, prev[1]),
                  jsx(`span`, { className: `mp-cap`, children: prev[2] }),
                ],
              }),
              jsxs(`div`, {
                className: `mp-info`,
                children: [
                  jsxs(`div`, {
                    children: [
                      jsx(`p`, { className: `mp-h`, children: `Call us` }),
                      jsx(`a`, { href: `tel:+919154156848`, children: `+91 91541 56848` }),
                      jsx(`a`, { href: `tel:+919154156849`, children: `+91 91541 56849` }),
                    ],
                  }),
                  jsxs(`div`, {
                    children: [
                      jsx(`p`, { className: `mp-h`, children: `Write to us` }),
                      jsx(`a`, { href: `mailto:info@abinandanainfra.com`, children: `info@abinandanainfra.com` }),
                    ],
                  }),
                  jsxs(`div`, {
                    className: `mp-addr`,
                    children: [
                      jsx(`p`, { className: `mp-h`, children: `Visit us` }),
                      jsx(`p`, { children: `4th Floor, above Alanati Restaurant, Sai Gowtham Colony, Puppalaguda, Manikonda, Hyderabad 500089` }),
                    ],
                  }),
                ],
              }),
              jsxs(`div`, {
                className: `mp-actions`,
                children: [
                  cta ? jsx(`a`, { href: cta.href, onClick: close, className: `mp-cta`, children: cta.text }) : null,
                  jsxs(`div`, {
                    className: `mp-social`,
                    children: [
                      jsx(`a`, { href: `https://www.instagram.com/abinandana_infra/`, target: `_blank`, rel: `noopener`, "aria-label": `Instagram`, children: jsx(Ico, { d: IG }) }),
                      jsx(`a`, { href: `https://www.facebook.com/AbinandanaInfraReality/`, target: `_blank`, rel: `noopener`, "aria-label": `Facebook`, children: jsx(Ico, { d: FB }) }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
export { MenuPanel as default };
