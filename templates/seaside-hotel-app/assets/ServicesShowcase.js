import { t as n } from "./jsx-runtime-BAjjBXwY.js";
import { t as r } from "./react-azkLsmaj.js";
var u = n();
const jsx = u.jsx,
  jsxs = u.jsxs;
const EASE = [0.25, 1, 0.5, 1];
const inView = { once: !0, amount: 0.25 };

/* Heading that reveals word by word, each word rising out of a mask */
function RevealTitle({ text }) {
  return jsx(r.h2, {
    className: `sv-title`,
    initial: `hidden`,
    whileInView: `show`,
    viewport: inView,
    transition: { staggerChildren: 0.05 },
    children: text.split(/\s+/).map((w, i) =>
      jsx(
        `span`,
        {
          className: `sv-word-mask`,
          children: jsx(r.span, {
            className: `sv-word`,
            variants: { hidden: { y: `110%` }, show: { y: `0%`, transition: { duration: 0.9, ease: EASE, delay: 0.05 * i } } },
            children: w,
          }),
        },
        i,
      ),
    ),
  });
}

function Card({ item, index }) {
  return jsxs(r.a, {
    href: item.href,
    className: `sv-card`,
    initial: { opacity: 0, y: 80 },
    whileInView: { opacity: 1, y: 0 },
    viewport: inView,
    transition: { duration: 1, ease: EASE, delay: 0.15 * index },
    children: [
      jsx(`div`, {
        className: `sv-img`,
        children: jsx(r.img, {
          src: item.imageSrc,
          alt: item.imageAlt || ``,
          loading: `lazy`,
          initial: { scale: 1.25 },
          whileInView: { scale: 1 },
          viewport: inView,
          transition: { duration: 1.6, ease: EASE, delay: 0.15 * index },
        }),
      }),
      jsxs(`div`, {
        className: `sv-body`,
        children: [
          jsxs(`p`, {
            className: `sv-meta`,
            children: [jsx(`span`, { className: `sv-num`, children: `0${index + 1}` }), item.tag],
          }),
          jsx(`h3`, { className: `sv-card-title`, children: item.title }),
          jsx(`p`, { className: `sv-text`, children: item.description }),
          jsx(`span`, { className: `sv-link`, children: `Know more →` }),
        ],
      }),
    ],
  });
}

function ServicesShowcase({ label, title, description, points = [], items = [] }) {
  return jsx(`section`, {
    "aria-label": label || `Services`,
    className: `sv-section`,
    children: jsxs(`div`, {
      className: `sv-wrap`,
      children: [
        jsxs(`div`, {
          className: `sv-head`,
          children: [
            jsxs(`div`, {
              children: [
                jsx(r.p, {
                  className: `sv-label`,
                  initial: { opacity: 0, x: -30 },
                  whileInView: { opacity: 1, x: 0 },
                  viewport: inView,
                  transition: { duration: 0.8, ease: EASE },
                  children: label,
                }),
                jsx(RevealTitle, { text: title }),
              ],
            }),
            jsxs(r.div, {
              className: `sv-intro`,
              initial: { opacity: 0, y: 40 },
              whileInView: { opacity: 1, y: 0 },
              viewport: inView,
              transition: { duration: 1, ease: EASE, delay: 0.3 },
              children: [
                jsx(`p`, { children: description }),
                jsx(`ul`, {
                  className: `sv-points`,
                  children: points.map((p, i) => jsx(`li`, { children: p }, i)),
                }),
              ],
            }),
          ],
        }),
        jsx(r.div, {
          className: `sv-rule`,
          initial: { scaleX: 0 },
          whileInView: { scaleX: 1 },
          viewport: inView,
          transition: { duration: 1.4, ease: EASE },
        }),
        jsx(`div`, {
          className: `sv-grid`,
          children: items.map((it, i) => jsx(Card, { item: it, index: i }, i)),
        }),
      ],
    }),
  });
}
export { ServicesShowcase as default };
