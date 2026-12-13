import { t as n } from "./jsx-runtime-BAjjBXwY.js";
var u = n();
const jsx = u.jsx,
  jsxs = u.jsxs;
const B = `/templates/seaside-hotel`;
const COLS = [
  { title: `Quick links`, links: [[`Home`, B], [`About us`, `${B}/about-us`], [`Projects`, `${B}/projects`], [`NRI services`, `${B}/nri`], [`Careers`, `${B}/careers`], [`Blogs`, `${B}/blogs`]] },
  { title: `Projects`, links: [[`Vrinda Villas`, `${B}/projects/vrinda-villas`], [`Skylark-1`, `${B}/projects/skylark`], [`Emerald Mall`, `${B}/projects/emerald-mall`], [`All projects`, `${B}/projects`]] },
];
function Icon({ d }) {
  return jsx(`svg`, { viewBox: `0 0 24 24`, width: 18, height: 18, fill: `none`, stroke: `currentColor`, strokeWidth: 1.5, "aria-hidden": `true`, children: d.map((p, i) => jsx(`path`, { d: p }, i)) });
}
const IG = [`M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z`, `M12 8.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7z`, `M17.5 6.5h.01`];
const FB = [`M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8a1 1 0 0 1 1-1z`];
function FooterBottom() {
  return jsxs(`div`, {
    className: `fb-wrap`,
    children: [
      jsxs(`div`, {
        className: `fb-grid`,
        children: [
          jsxs(`div`, {
            className: `fb-brand`,
            children: [
              jsx(`p`, { className: `fb-name`, children: `Abinandana Infra` }),
              jsx(`p`, { className: `fb-tag`, children: `Sunshine your dreams` }),
              jsx(`p`, { className: `fb-blurb`, children: `One of Hyderabad's well-established real estate developers, building world-class residential projects and commercial spaces since 2005.` }),
            ],
          }),
          jsxs(`div`, { className: `fb-cols`, children: [
          ...COLS.map((c, i) =>
            jsxs(`nav`, {
              className: `fb-col`,
              "aria-label": c.title,
              children: [jsx(`p`, { className: `fb-head`, children: c.title }), jsx(`ul`, { children: c.links.map(([t, h], k) => jsx(`li`, { children: jsx(`a`, { href: h, children: t }) }, k)) })],
            }, i),
          ),
          jsxs(`div`, {
            className: `fb-col`,
            children: [
              jsx(`p`, { className: `fb-head`, children: `Connect with us` }),
              jsxs(`ul`, {
                children: [
                  jsx(`li`, { children: jsx(`a`, { href: `tel:+919154156848`, children: `+91 91541 56848` }) }),
                  jsx(`li`, { children: jsx(`a`, { href: `tel:+919154156849`, children: `+91 91541 56849` }) }),
                  jsx(`li`, { children: jsx(`a`, { href: `mailto:info@abinandanainfra.com`, children: `info@abinandanainfra.com` }) }),
                ],
              }),
              jsxs(`div`, {
                className: `fb-social`,
                children: [
                  jsx(`a`, { href: `https://www.instagram.com/abinandana_infra/`, target: `_blank`, rel: `noopener`, "aria-label": `Instagram`, children: jsx(Icon, { d: IG }) }),
                  jsx(`a`, { href: `https://www.facebook.com/AbinandanaInfraReality/`, target: `_blank`, rel: `noopener`, "aria-label": `Facebook`, children: jsx(Icon, { d: FB }) }),
                ],
              }),
            ],
          }),
          ] }),
        ],
      }),
      jsxs(`div`, {
        className: `fb-bar`,
        children: [
          jsx(`p`, { children: `© 2026 Abinandana Infra Reality LLP` }),
          jsx(`a`, { href: `#`, onClick: (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: `smooth` }); }, children: `Back to top ↑` }),
        ],
      }),
    ],
  });
}
export { FooterBottom as default };
