import { a as e } from "./chunk-BEqpzyXh.js";
import { t } from "./react-CFRkDy7n.js";
import { t as n } from "./jsx-runtime-BAjjBXwY.js";
var l = e(t(), 1),
  u = n();
const jsx = u.jsx,
  jsxs = u.jsxs;
const B = `/templates/seaside-hotel`;
const EXPLORE = [[`Home`, B], [`About us`, `${B}/about-us`], [`Projects`, `${B}/projects`], [`NRI services`, `${B}/nri`], [`Careers`, `${B}/careers`], [`Blogs`, `${B}/blogs`], [`Contact us`, `${B}/contact-us`]];
const PROJECTS = [[`Vrinda Villas`, `${B}/projects/vrinda-villas`], [`Skylark-1`, `${B}/projects/skylark`], [`Emerald Mall`, `${B}/projects/emerald-mall`], [`All projects`, `${B}/projects`]];
function Icon({ d }) {
  return jsx(`svg`, { viewBox: `0 0 24 24`, width: 16, height: 16, fill: `none`, stroke: `currentColor`, strokeWidth: 1.5, "aria-hidden": `true`, children: d.map((p, i) => jsx(`path`, { d: p }, i)) });
}
const IG = [`M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z`, `M12 8.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7z`, `M17.5 6.5h.01`];
const FB = [`M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8a1 1 0 0 1 1-1z`];
const list = (rows) => jsx(`ul`, { children: rows.map(([t, h], i) => jsx(`li`, { children: jsx(`a`, { href: h, children: t }) }, i)) });

/* Site footer: four aligned columns across the full width, a full-width
   ABINANDANA wordmark, and a slim legal bar. */
function SiteFooter() {
  const word = l.useRef(null);
  /* scale the wordmark so it spans exactly the footer width, whatever font loads */
  l.useEffect(() => {
    const el = word.current;
    if (!el) return;
    const fit = () => {
      const box = el.parentElement.clientWidth;
      el.style.fontSize = `100px`;
      const w = el.scrollWidth || 1;
      el.style.fontSize = `${Math.max(32, (100 * box) / w)}px`;
    };
    fit();
    window.addEventListener(`resize`, fit);
    const id = setInterval(fit, 1000);
    setTimeout(() => clearInterval(id), 8000);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    return () => {
      window.removeEventListener(`resize`, fit);
      clearInterval(id);
    };
  }, []);
  return jsx(`footer`, {
    className: `sf`,
    "aria-label": `Abinandana Infra`,
    children: jsxs(`div`, {
      className: `sf-in`,
      children: [
        jsxs(`div`, {
          className: `sf-grid`,
          children: [
            jsxs(`div`, {
              className: `sf-intro`,
              children: [
                jsx(`p`, { className: `sf-lead`, children: `Building world-class homes and commercial spaces in Hyderabad since 2005.` }),
                jsx(`a`, { href: `${B}/contact-us`, className: `sf-btn`, children: `Enquire now` }),
              ],
            }),
            jsxs(`nav`, { className: `sf-col`, "aria-label": `Explore`, children: [jsx(`p`, { className: `sf-h`, children: `Explore` }), list(EXPLORE)] }),
            jsxs(`nav`, { className: `sf-col`, "aria-label": `Projects`, children: [jsx(`p`, { className: `sf-h`, children: `Projects` }), list(PROJECTS)] }),
            jsxs(`div`, {
              className: `sf-col`,
              children: [
                jsx(`p`, { className: `sf-h`, children: `Contact` }),
                jsxs(`ul`, {
                  children: [
                    jsx(`li`, { children: jsx(`a`, { href: `tel:+919154156848`, children: `+91 91541 56848` }) }),
                    jsx(`li`, { children: jsx(`a`, { href: `tel:+919154156849`, children: `+91 91541 56849` }) }),
                    jsx(`li`, { children: jsx(`a`, { href: `mailto:info@abinandanainfra.com`, className: `sf-mail`, children: `info@abinandanainfra.com` }) }),
                  ],
                }),
                jsx(`p`, { className: `sf-addr`, children: `4th Floor, above Alanati Restaurant, Sai Gowtham Colony, Puppalaguda, Manikonda, Hyderabad 500089` }),
                jsxs(`div`, {
                  className: `sf-social`,
                  children: [
                    jsx(`a`, { href: `https://www.instagram.com/abinandana_infra/`, target: `_blank`, rel: `noopener`, "aria-label": `Instagram`, children: jsx(Icon, { d: IG }) }),
                    jsx(`a`, { href: `https://www.facebook.com/AbinandanaInfraReality/`, target: `_blank`, rel: `noopener`, "aria-label": `Facebook`, children: jsx(Icon, { d: FB }) }),
                  ],
                }),
              ],
            }),
          ],
        }),
        jsxs(`div`, {
          className: `sf-mark`,
          "aria-hidden": `true`,
          children: [jsx(`span`, { ref: word, className: `sf-word`, children: `Abinandana` }), jsx(`span`, { className: `sf-tag`, children: `Sunshine your dreams` })],
        }),
        jsxs(`div`, {
          className: `sf-bar`,
          children: [
            jsx(`p`, { children: `© 2026 Abinandana Infra Reality LLP` }),
            jsx(`a`, { href: `#`, onClick: (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: `smooth` }); }, children: `Back to top ↑` }),
          ],
        }),
      ],
    }),
  });
}
export { SiteFooter as default };
