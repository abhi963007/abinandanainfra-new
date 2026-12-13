import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import PageShell from "../components/page/PageShell";
import SectionHeading from "../components/inner/SectionHeading";
import ScrollText from "../components/inner/ScrollText";
import Reveal from "../components/inner/Reveal";
import TiltCard from "../components/inner/TiltCard";
import LogoMark from "../components/layout/LogoMark";
import { EASE, EASE_IN_OUT } from "../components/inner/motion";
import { completedList } from "../data/completed";
import { ENQUIRE_CTA, PHONE, PHONE_HREF, EMAIL } from "../data/site";

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, ease: EASE, delay },
});

function Visual({ project }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  return (
    <motion.div
      ref={ref}
      className="cp-visual"
      initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0% round 999px 999px 1.75rem 1.75rem)" }}
      animate={{ clipPath: "inset(0% 0% 0% 0% round 999px 999px 1.75rem 1.75rem)" }}
      transition={{ duration: 1.4, ease: EASE_IN_OUT, delay: 0.15 }}
    >
      {project.image ? (
        <motion.img
          src={project.image}
          alt={`${project.name} elevation`}
          fetchPriority="high"
          style={reduce ? undefined : { y }}
        />
      ) : (
        <div className="cp-visual-empty">
          <LogoMark className="cp-visual-logo" delay={0.9} />
          <span>{project.name}</span>
        </div>
      )}
    </motion.div>
  );
}

function ProjectCard({ p, index }) {
  return (
    <TiltCard delay={index * 0.1}>
      <a href={`/projects/${p.slug}`} className="cp-card">
        <span className="cp-card-media">
          {p.image ? <img src={p.image} alt="" loading="lazy" /> : <LogoMark className="cp-card-logo" />}
        </span>
        <span className="cp-card-body">
          <span className="ip-label">{p.place}</span>
          <span className="cp-card-title">{p.name}</span>
          <span className="cp-card-meta">{p.config || p.type}</span>
        </span>
      </a>
    </TiltCard>
  );
}

export default function CompletedProjectPage({ project }) {
  const n = completedList.length;
  const prev = completedList[(project.index + n - 1) % n];
  const next = completedList[(project.index + 1) % n];
  const more = completedList.filter((p) => p.slug !== project.slug && p.image);
  // the three neighbours that have a photo, starting after this project
  const start = more.findIndex((p) => p.index > project.index);
  const related = [...more.slice(start < 0 ? 0 : start), ...more.slice(0, start < 0 ? 0 : start)].slice(0, 3);
  const [lead, ...rest] = project.paragraphs;
  const facts = [
    { label: "Location", value: project.place },
    project.config && { label: "Configuration", value: project.config },
    { label: "Type", value: project.type },
    { label: "Status", value: "Delivered" },
  ].filter(Boolean);

  return (
    <PageShell>
      <section className="cp-hero">
        <div className="ip-wrap cp-hero-grid">
          <div className="cp-hero-text">
            <motion.p className="ip-label" {...fadeUp(0.2)}>
              Completed project · {project.type}
            </motion.p>
            <motion.h1 className="cp-title" {...fadeUp(0.35)}>
              {project.name}
            </motion.h1>
            <motion.ul className="ip-chips" {...fadeUp(0.55)}>
              <li>{project.place}</li>
              {project.config && <li>{project.config}</li>}
              <li>Delivered</li>
            </motion.ul>
            <motion.div className="cp-actions" {...fadeUp(0.7)}>
              <a href={ENQUIRE_CTA.href} className="cp-btn cp-btn-solid">
                Enquire about {project.name}
              </a>
              <a href="/projects#completed" className="ip-link-btn">
                ← All projects
              </a>
            </motion.div>
          </div>
          <Visual project={project} />
        </div>
      </section>

      <section className="cp-facts-band">
        <div className="ip-wrap cp-facts">
          {facts.map((f, i) => (
            <Reveal key={f.label} variant="rise" delay={i * 0.08} className="cp-fact">
              <span className="ip-label">{f.label}</span>
              <span className="cp-fact-value">{f.value}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="ip-section">
        <div className="ip-wrap">
          <SectionHeading label="Overview" title={`About ${project.name}`} />
          {lead ? (
            <ScrollText text={lead} className="ip-story" />
          ) : (
            <Reveal as="p" variant="blurUp" className="ip-body-lg ip-measure">
              A completed Abinandana Infra project in {project.place}. Get in touch and we will share its full details.
            </Reveal>
          )}
          {rest.map((p, i) => (
            <Reveal key={i} as="p" variant="blurUp" className="ip-body-lg ip-measure cp-para" delay={0.08}>
              {p}
            </Reveal>
          ))}
        </div>
      </section>

      {project.area && (
        <section className="ip-section ip-section-tint">
          <div className="ip-wrap cp-area">
            <div>
              <SectionHeading label="The neighbourhood" title={project.area.name} />
              <Reveal as="p" variant="blurUp" className="ip-body-lg ip-measure">
                {project.area.intro}
              </Reveal>
            </div>
            <ol className="cp-points">
              {project.area.points.map((pt, i) => (
                <Reveal as="li" key={pt} variant="slideLeft" delay={i * 0.1}>
                  <span className="cp-point-num">{String(i + 1).padStart(2, "0")}</span>
                  <span>{pt}</span>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section className="ip-section ip-section-deep cp-enquire">
        <div className="ip-wrap">
          <Reveal as="p" className="ip-label">
            Interested?
          </Reveal>
          <Reveal as="h2" variant="blurUp" className="cp-enquire-title">
            Speak to us about {project.name}
          </Reveal>
          <Reveal className="cp-actions" delay={0.15}>
            <a href={PHONE_HREF} className="cp-btn cp-btn-light">
              Call {PHONE}
            </a>
            <a href={`mailto:${EMAIL}`} className="cp-btn cp-btn-ghost">
              {EMAIL}
            </a>
          </Reveal>
        </div>
      </section>

      <section className="ip-section">
        <div className="ip-wrap">
          <div className="cp-pager">
            <a href={`/projects/${prev.slug}`} className="cp-pager-link">
              <span className="ip-label">← Previous</span>
              <span className="cp-pager-name">{prev.name}</span>
            </a>
            <a href={`/projects/${next.slug}`} className="cp-pager-link cp-pager-next">
              <span className="ip-label">Next →</span>
              <span className="cp-pager-name">{next.name}</span>
            </a>
          </div>
          <SectionHeading label="Explore more" title="More completed projects" />
          <div className="cp-card-row">
            {related.map((p, i) => (
              <ProjectCard key={p.slug} p={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
