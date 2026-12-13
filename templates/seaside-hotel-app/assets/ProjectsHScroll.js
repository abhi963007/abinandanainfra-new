import { a as e } from "./chunk-BEqpzyXh.js";
import { t } from "./react-CFRkDy7n.js";
import { t as n } from "./jsx-runtime-BAjjBXwY.js";
var l = e(t(), 1),
  u = n();
const jsx = u.jsx,
  jsxs = u.jsxs;

/* Ongoing projects: the section pins while you scroll and the project
   panels glide sideways; each photo un-zooms and its caption lifts in as
   the panel reaches the centre. Below 900px it falls back to stacked cards. */
function ProjectsHScroll({ label, title, script, items = [] }) {
  const sec = l.useRef(null),
    track = l.useRef(null),
    bar = l.useRef(null);
  l.useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0;
      const s = sec.current,
        tr = track.current;
      if (!s || !tr) return;
      const wide = window.innerWidth >= 900;
      const vh = window.innerHeight;
      if (!wide) {
        tr.style.transform = ``;
        s.style.height = ``;
        tr.querySelectorAll(`.ph-panel`).forEach((p) => p.style.setProperty(`--p`, `1`));
        return;
      }
      const dist = Math.max(0, tr.scrollWidth - window.innerWidth);
      s.style.height = `${vh + dist}px`;
      const r = s.getBoundingClientRect();
      const prog = Math.min(1, Math.max(0, -r.top / Math.max(1, dist)));
      tr.style.transform = `translate3d(${-prog * dist}px,0,0)`;
      if (bar.current) bar.current.style.transform = `scaleX(${prog})`;
      const cx = window.innerWidth / 2;
      tr.querySelectorAll(`.ph-panel`).forEach((p) => {
        const b = p.getBoundingClientRect();
        const c = b.left + b.width / 2;
        const v = 1 - Math.min(1, Math.abs(c - cx) / (window.innerWidth * 0.9));
        p.style.setProperty(`--p`, v.toFixed(3));
      });
    };
    const req = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    run();
    window.addEventListener(`scroll`, req, { passive: !0 });
    window.addEventListener(`resize`, req);
    const imgs = track.current ? track.current.querySelectorAll(`img`) : [];
    imgs.forEach((i) => i.addEventListener(`load`, req));
    return () => {
      window.removeEventListener(`scroll`, req);
      window.removeEventListener(`resize`, req);
      cancelAnimationFrame(raf);
    };
  }, [items.length]);
  return jsx(`section`, {
    ref: sec,
    "aria-label": title || `Ongoing projects`,
    className: `ph-section`,
    children: jsxs(`div`, {
      className: `ph-sticky`,
      children: [
        jsxs(`div`, {
          ref: track,
          className: `ph-track`,
          children: [
            jsxs(`div`, {
              className: `ph-intro`,
              children: [
                jsx(`p`, { className: `ph-label`, children: label }),
                jsxs(`h2`, {
                  className: `ph-title`,
                  children: [title, script ? jsx(`span`, { className: `ph-script`, children: script }) : null],
                }),
                jsx(`p`, { className: `ph-hint`, children: `Scroll to explore →` }),
              ],
            }),
            ...items.map((it, i) =>
              jsxs(
                `article`,
                {
                  className: `ph-panel`,
                  children: [
                    jsxs(`a`, {
                      href: it.href,
                      className: `ph-media`,
                      children: [
                        jsx(`img`, { src: it.imageSrc, alt: it.imageAlt || it.name, loading: `lazy` }),
                        jsx(`span`, { className: `ph-badge`, children: it.badge }),
                      ],
                    }),
                    jsxs(`div`, {
                      className: `ph-info`,
                      children: [
                        jsxs(`p`, {
                          className: `ph-count`,
                          children: [jsx(`span`, { children: String(i + 1).padStart(2, `0`) }), ` / ${String(items.length).padStart(2, `0`)}`],
                        }),
                        jsx(`h3`, { className: `ph-name`, children: it.name }),
                        jsx(`p`, { className: `ph-loc`, children: it.location }),
                        jsx(`p`, { className: `ph-desc`, children: it.description }),
                        jsx(`dl`, {
                          className: `ph-specs`,
                          children: (it.specs || []).map((s, k) =>
                            jsxs(`div`, { children: [jsx(`dt`, { children: s.label }), jsx(`dd`, { children: s.value })] }, k),
                          ),
                        }),
                        jsx(`a`, { href: it.href, className: `ph-cta`, children: `View project →` }),
                      ],
                    }),
                  ],
                },
                i,
              ),
            ),
          ],
        }),
        jsx(`div`, { className: `ph-progress`, children: jsx(`div`, { ref: bar, className: `ph-bar` }) }),
      ],
    }),
  });
}
export { ProjectsHScroll as default };
