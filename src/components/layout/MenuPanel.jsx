import { useState } from "react";
import { motion } from "motion/react";
const EASE = [0.25, 1, 0.5, 1];
const IMG = `/images/`;
const PREVIEW = [
  [/about/, `luxury-villa-arches-pool-1600.webp`, `Since 2005`],
  [
    /projects/,
    `outdoor-swimming-pool-with-umbrella-chair-1600.webp`,
    `Villas · Apartments · Commercial`,
  ],
  [
    /careers/,
    `luxury-modern-spa-exterior-architecture-1600.webp`,
    `Work with us`,
  ],
  [/blogs/, `window-shadow-bedroom-wall-1600.webp`, `Insights & updates`],
  [
    /contact/,
    `trendy-modern-design-twolevel-apartment-with-1600.webp`,
    `Visit our office`,
  ],
  [/nri/, `santorini-garden-1600.webp`, `NRI services`],
  [/.*/, `hero-reveal-poster.jpg`, `Sunshine your dreams`],
];
const pick = (href) =>
  PREVIEW.find((p) => p[0].test(href || ``)) || PREVIEW[PREVIEW.length - 1];
function Ico({ d }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={18}
      height={18}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      {d.map((p, i) => (
        <path d={p} key={i} />
      ))}
    </svg>
  );
}
const IG = [
  `M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z`,
  `M12 8.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7z`,
  `M17.5 6.5h.01`,
];
const FB = [
  `M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8a1 1 0 0 1 1-1z`,
];

/* Full-screen menu: numbered links on the left with a live photo preview,
   contact details + enquiry button on the right. Layout per breakpoint in CSS. */
function MenuPanel({ items = [], cta, close, closeLabel, reduce, brand }) {
  const here =
    typeof window > `u` ? `` : window.location.pathname.replace(/\/+$/, ``);
  const [hover, setHover] = useState(() => {
    const i = items.findIndex((it) => it.href.replace(/\/+$/, ``) === here);
    return i < 0 ? 0 : i;
  });
  const prev = pick(items[hover] && items[hover].href);
  const rise = (i) => ({
    initial: reduce
      ? false
      : {
          y: `110%`,
        },
    animate: {
      y: `0%`,
    },
    transition: {
      duration: 0.9,
      ease: EASE,
      delay: 0.35 + i * 0.06,
    },
  });
  const fade = (dl) => ({
    initial: reduce
      ? false
      : {
          opacity: 0,
          y: 24,
        },
    animate: {
      opacity: 1,
      y: 0,
    },
    transition: {
      duration: 0.8,
      ease: EASE,
      delay: dl,
    },
  });
  return (
    <div className="mp-root">
      <div className="mp-top">
        <a href="/" onClick={close} className="mp-brand">
          {brand}
        </a>
        <button
          type="button"
          onClick={close}
          aria-label={closeLabel}
          className="mp-close"
        >
          <span className="mp-close-t">{closeLabel}</span>
          <span className="mp-x" aria-hidden="true" />
        </button>
      </div>
      <div className="mp-body">
        <nav className="mp-nav" aria-label="Menu">
          <ul>
            {items.map((it, i) => (
              <li
                className={
                  `mp-li` +
                  (it.href.replace(/\/+$/, ``) === here ? ` is-current` : ``)
                }
                key={it.href}
              >
                <motion.a
                  href={it.href}
                  onClick={close}
                  onMouseEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                  className={`mp-link` + (i === hover ? ` is-hover` : ``)}
                  {...rise(i)}
                >
                  <span className="mp-num">
                    {String(i + 1).padStart(2, `0`)}
                  </span>
                  <span className="mp-name">{it.name}</span>
                  <span className="mp-arrow" aria-hidden="true">
                    →
                  </span>
                </motion.a>
              </li>
            ))}
          </ul>
        </nav>
        <motion.aside className="mp-aside" {...fade(0.55)}>
          <div className="mp-preview">
            <motion.img
              src={IMG + prev[1]}
              alt=""
              initial={{
                opacity: 0,
                scale: 1.08,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                duration: 0.7,
                ease: EASE,
              }}
              key={prev[1]}
            />
            <span className="mp-cap">{prev[2]}</span>
          </div>
          <div className="mp-info">
            <div>
              <p className="mp-h">Call us</p>
              <a href="tel:+919154156848">+91 91541 56848</a>
              <a href="tel:+919154156849">+91 91541 56849</a>
            </div>
            <div>
              <p className="mp-h">Write to us</p>
              <a href="mailto:info@abinandanainfra.com">
                info@abinandanainfra.com
              </a>
            </div>
            <div className="mp-addr">
              <p className="mp-h">Visit us</p>
              <p>
                4th Floor, above Alanati Restaurant, Sai Gowtham Colony,
                Puppalaguda, Manikonda, Hyderabad 500089
              </p>
            </div>
          </div>
          <div className="mp-actions">
            {cta ? (
              <a href={cta.href} onClick={close} className="mp-cta">
                {cta.text}
              </a>
            ) : null}
            <div className="mp-social">
              <a
                href="https://www.instagram.com/abinandana_infra/"
                target="_blank"
                rel="noopener"
                aria-label="Instagram"
              >
                <Ico d={IG} />
              </a>
              <a
                href="https://www.facebook.com/AbinandanaInfraReality/"
                target="_blank"
                rel="noopener"
                aria-label="Facebook"
              >
                <Ico d={FB} />
              </a>
            </div>
          </div>
        </motion.aside>
      </div>
    </div>
  );
}
export default MenuPanel;
