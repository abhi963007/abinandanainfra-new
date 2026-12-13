import { useEffect, useRef } from "react";
import LogoMark from "./LogoMark";
const EXPLORE = [
  [`Home`, `/`],
  [`About us`, `/about-us`],
  [`Projects`, `/projects`],
  [`NRI services`, `/nri`],
  [`Careers`, `/careers`],
  [`Blogs`, `/blogs`],
  [`Contact us`, `/contact-us`],
];
const PROJECTS = [
  [`Vrinda Villas`, `/projects/vrinda-villas`],
  [`Skylark-1`, `/projects/skylark`],
  [`Emerald Mall`, `/projects/emerald-mall`],
  [`All projects`, `/projects`],
];
function Icon({ d }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={16}
      height={16}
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
const YT = [
  `M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8z`,
  `M10 9.5v5l4.5-2.5z`,
];
const LI = [
  `M4 9h4v11H4zM6 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4z`,
  `M10 9h3.8v1.6c.6-1.1 2-1.9 3.7-1.9 3 0 3.5 2 3.5 4.6V20h-4v-5.8c0-1.4 0-2.6-1.6-2.6s-1.8 1.2-1.8 2.5V20h-4z`,
];
const FB = [
  `M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8a1 1 0 0 1 1-1z`,
];
const list = (rows) => (
  <ul>
    {rows.map(([t, h], i) => (
      <li key={i}>
        <a href={h}>{t}</a>
      </li>
    ))}
  </ul>
);

/* Site footer: four aligned columns across the full width, a full-width
   ABINANDANA wordmark, and a slim legal bar. */
function SiteFooter() {
  const word = useRef(null);
  /* scale the wordmark so it spans exactly the footer width, whatever font loads */
  useEffect(() => {
    const el = word.current;
    if (!el) {
      return;
    }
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
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(fit);
    }
    return () => {
      window.removeEventListener(`resize`, fit);
      clearInterval(id);
    };
  }, []);
  return (
    <footer className="sf" aria-label="Abinandana Infra">
      <div className="sf-in">
        <div className="sf-grid">
          <div className="sf-intro">
            <div className="sf-intro-top">
              <LogoMark className="sf-logo" />
              <p className="sf-lead">
                Building world-class homes and commercial spaces in Hyderabad
                since 2005.
              </p>
            </div>
            <a href={`/contact-us`} className="sf-btn">
              Enquire now
            </a>
          </div>
          <nav className="sf-col" aria-label="Explore">
            <p className="sf-h">Explore</p>
            {list(EXPLORE)}
          </nav>
          <nav className="sf-col" aria-label="Projects">
            <p className="sf-h">Projects</p>
            {list(PROJECTS)}
          </nav>
          <div className="sf-col">
            <p className="sf-h">Contact</p>
            <ul>
              <li>
                <a href="tel:+919154156848">+91 91541 56848</a>
              </li>
              <li>
                <a href="tel:+919154156849">+91 91541 56849</a>
              </li>
              <li>
                <a href="mailto:info@abinandanainfra.com" className="sf-mail">
                  info@abinandanainfra.com
                </a>
              </li>
            </ul>
            <p className="sf-addr">
              4th Floor, above Alanati Restaurant, Sai Gowtham Colony,
              Puppalaguda, Manikonda, Hyderabad 500089
            </p>
            <div className="sf-social">
              <a
                href="https://www.instagram.com/abinandana_infra/"
                target="_blank"
                rel="noopener"
                aria-label="Instagram"
              >
                <Icon d={IG} />
              </a>
              <a
                href="https://www.facebook.com/AbinandanaInfraReality/"
                target="_blank"
                rel="noopener"
                aria-label="Facebook"
              >
                <Icon d={FB} />
              </a>
              <a
                href="https://www.youtube.com/@AbhinandanaInfraReality/"
                target="_blank"
                rel="noopener"
                aria-label="YouTube"
              >
                <Icon d={YT} />
              </a>
              <a
                href="https://www.linkedin.com/company/abinandana-infra-official"
                target="_blank"
                rel="noopener"
                aria-label="LinkedIn"
              >
                <Icon d={LI} />
              </a>
            </div>
          </div>
        </div>
        <div className="sf-mark" aria-hidden="true">
          <span ref={word} className="sf-word">
            Abinandana
          </span>
          <span className="sf-tag">Sunshine your dreams</span>
        </div>
        <div className="sf-bar">
          <p>© 2026 Abinandana Infra Reality LLP</p>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({
                top: 0,
                behavior: `smooth`,
              });
            }}
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
export default SiteFooter;
