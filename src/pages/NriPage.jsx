import { motion } from "motion/react";
import { nri } from "../data/pages";
import PageShell from "../components/page/PageShell";
import PageIntro from "../components/inner/PageIntro";
import SectionHeading from "../components/inner/SectionHeading";
import ScrollText from "../components/inner/ScrollText";
import Reveal from "../components/inner/Reveal";
import Marquee from "../components/inner/Marquee";
import { DrawOnScroll } from "../components/kit/DrawOnScroll";
import { IMAGES } from "../components/inner/images";
import { EASE } from "../components/inner/motion";

const PROJECT_LINKS = { "Vrinda Villas": "/projects/vrinda-villas", "Emerald Mall": "/projects/emerald-mall" };

// simple line icons for the six services
const ICONS = [
  "M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z M12 9.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z",
  "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6",
  "M6 3h9l4 4v14H6z M14 3v5h5 M9 13h7 M9 17h5",
  "M3 10l9-6 9 6 M5 10v10h14V10 M10 20v-6h4v6",
  "M4 20V9l8-5 8 5v11 M9 20v-5h6v5 M4 20h16",
  "M4 18l5-6 4 3 7-9 M15 6h5v5",
];

export default function NriPage() {
  const projectName = (name) => name.split(",")[0].trim();
  return (
    <PageShell>
      <PageIntro
        variant="poster"
        label="For overseas Indians"
        title="NRI services"
        text={nri.lead}
        image={IMAGES.aerialCove}
        imageAlt="Aerial view of a cove"
        marquee={["USA", "UK", "UAE", "Australia", "Wherever you are"]}
      />

      <section className="ip-section">
        <div className="ip-wrap">
          <SectionHeading label="Invest with confidence" title={nri.lead} />
          <ScrollText text={nri.body} className="ip-story" />
        </div>
      </section>

      <section className="ip-section ip-section-tint">
        <div className="ip-wrap">
          <SectionHeading label="Why Abinandana" title="Why choose us?" />
          <div className="ip-timeline">
            <div className="ip-timeline-line" aria-hidden="true">
              <DrawOnScroll d="M0.5 0 V400" viewBox="0 0 1 400" strokeWidth={1} className="h-full text-current" />
            </div>
            <ol className="ip-timeline-list">
            {nri.why.map((w, i) => (
              <Reveal as="li" key={w.title} className="ip-timeline-item" delay={i * 0.05}>
                <span className="ip-timeline-dot" aria-hidden="true" />
                <span className="ip-timeline-num">0{i + 1}</span>
                <h3 className="ip-timeline-title">{w.title}</h3>
                <p className="ip-body-lg">{w.text}</p>
              </Reveal>
            ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="ip-section">
        <div className="ip-wrap">
          <SectionHeading label="What we do for you" title="NRI services" />
          <div className="ip-service-grid">
            {nri.services.map((s, i) => (
              <motion.article
                key={s.title}
                className="ip-service"
                initial={{ opacity: 0, y: 50, rotateX: -12 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, ease: EASE, delay: (i % 3) * 0.1 }}
              >
                <svg viewBox="0 0 24 24" className="ip-service-icon" aria-hidden="true">
                  <path d={ICONS[i % ICONS.length]} />
                </svg>
                <h3 className="ip-service-title">{s.title}</h3>
                <p>{s.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="ip-section ip-section-deep ip-abroad">
        <div className="ip-abroad-ticker" aria-hidden="true">
          <Marquee items={["USA", "UK", "UAE", "Australia", "and beyond"]} speed={30} separator="·" />
        </div>
        <div className="ip-wrap ip-abroad-text">
          <SectionHeading label="Across borders" title={nri.abroad.title} align="center" />
          <Reveal as="p" className="ip-body-lg ip-center ip-measure">
            {nri.abroad.text}
          </Reveal>
        </div>
      </section>

      <section className="ip-section">
        <div className="ip-wrap">
          <SectionHeading label="Featured" title="NRI friendly projects" />
          <div className="ip-feature-list">
            {nri.featured.map((f, i) => {
              const name = projectName(f.name);
              const href = PROJECT_LINKS[name];
              const Tag = href ? "a" : "div";
              return (
                <Reveal key={f.name} delay={i * 0.1}>
                  <Tag className="ip-feature" {...(href ? { href } : {})}>
                    <span className="ip-row-num">0{i + 1}</span>
                    <span className="ip-feature-name">{f.name}</span>
                    <span className="ip-feature-text">{f.text}</span>
                    {href ? <span className="ip-feature-arrow">→</span> : null}
                  </Tag>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
