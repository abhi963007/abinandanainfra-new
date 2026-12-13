import { a as e } from "./chunk-BEqpzyXh.js";
import { t } from "./react-CFRkDy7n.js";
import { t as n } from "./jsx-runtime-BAjjBXwY.js";
import { t as r } from "./react-azkLsmaj.js";
var l = e(t(), 1),
  u = n();
const jsx = u.jsx,
  jsxs = u.jsxs;
const EASE = [0.25, 1, 0.5, 1];

/* Two images on one card that flip (3D, around the Y axis) every few seconds */
function FlipCard({ images, alt, delay }) {
  const [flipped, setFlipped] = l.useState(!1);
  l.useEffect(() => {
    let id;
    const start = setTimeout(() => {
      id = setInterval(() => setFlipped((f) => !f), 4500);
    }, delay || 0);
    return () => {
      clearTimeout(start);
      clearInterval(id);
    };
  }, [delay]);
  return jsx(`div`, {
    className: `mv-flip`,
    onMouseEnter: () => setFlipped((f) => !f),
    children: jsxs(`div`, {
      className: `mv-flip-inner` + (flipped ? ` is-flipped` : ``),
      children: [
        jsx(`img`, { src: images[0], alt, loading: `lazy`, className: `mv-face mv-front` }),
        jsx(`img`, { src: images[1], alt: ``, "aria-hidden": `true`, loading: `lazy`, className: `mv-face mv-back` }),
      ],
    }),
  });
}

function Row({ item, index }) {
  const fromLeft = index % 2 === 0;
  const media = jsx(
    r.div,
    {
      initial: { opacity: 0, x: fromLeft ? -120 : 120 },
      whileInView: { opacity: 1, x: 0 },
      viewport: { once: !0, amount: 0.3 },
      transition: { duration: 1.1, ease: EASE },
      className: `mv-media`,
      children: jsx(FlipCard, { images: item.images, alt: item.alt, delay: index * 2200 }),
    },
    `m`,
  );
  const text = jsxs(
    r.div,
    {
      initial: { opacity: 0, x: fromLeft ? 80 : -80 },
      whileInView: { opacity: 1, x: 0 },
      viewport: { once: !0, amount: 0.3 },
      transition: { duration: 1.1, ease: EASE, delay: 0.15 },
      className: `mv-text`,
      children: [
        jsxs(`p`, {
          className: `mv-label`,
          children: [jsx(`span`, { className: `mv-num`, children: `0${index + 1}` }), item.label],
        }),
        jsx(`h3`, { className: `mv-quote`, children: item.quote }),
        jsx(`p`, { className: `mv-role`, children: item.role }),
      ],
    },
    `t`,
  );
  return jsx(`div`, {
    className: `mv-row` + (fromLeft ? `` : ` mv-row-rev`),
    children: [media, text],
  });
}

function MissionVisionFlip({ label, title, items = [] }) {
  return jsx(`section`, {
    "aria-label": title || `Mission and vision`,
    className: `mv-section`,
    children: jsxs(`div`, {
      className: `mv-wrap`,
      children: [
        jsxs(`header`, {
          className: `mv-head`,
          children: [
            label ? jsx(`p`, { className: `mv-label`, children: label }) : null,
            title ? jsx(`h2`, { className: `mv-title`, children: title }) : null,
          ],
        }),
        ...items.map((it, i) => jsx(Row, { item: it, index: i }, i)),
      ],
    }),
  });
}
export { MissionVisionFlip as default };
