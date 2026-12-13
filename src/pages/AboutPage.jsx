import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { about, completedProjects } from "../data/pages";
import { ONGOING_PROJECTS } from "../data/site";
import PageShell from "../components/page/PageShell";
import PageIntro from "../components/inner/PageIntro";
import SectionHeading from "../components/inner/SectionHeading";
import ScrollText from "../components/inner/ScrollText";
import StickyStack from "../components/inner/StickyStack";
import ParallaxImage from "../components/inner/ParallaxImage";
import Counter from "../components/inner/Counter";
import Reveal from "../components/inner/Reveal";
import TiltCard from "../components/inner/TiltCard";
import KineticBand from "../components/inner/KineticBand";
import { REAL } from "../components/inner/images";
import { EASE } from "../components/inner/motion";

const STATS = [
  { value: "2005", label: "Building since", note: "Two decades in Hyderabad" },
  { value: "40+", label: "Projects delivered", note: "Residential & commercial" },
  { value: String(ONGOING_PROJECTS.length), label: "Ongoing projects", note: "Velimela & Manikonda" },
  { value: String(completedProjects.length), label: "Completed landmarks", note: "Across West Hyderabad" },
];

const MILESTONES = [
  { year: "2005", text: "Founded with a focus on transparent, quality-first construction." },
  { year: "Manikonda", text: "Delivered landmark residences and Emerald Mall near ORR." },
  { year: "Kollur", text: "Expanding with Vrinda Villas & Skylark-1 gated communities." },
];

// Vision, Mission, Goal
const PILLAR_IMAGES = [REAL.aboutVision, REAL.mission, REAL.aboutCraftDetail];

const teamSlug = (name) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function TeamCard({ person, index }) {
  const [open, setOpen] = useState(false);
  return (
    <Reveal variant="rise" delay={index * 0.12} className="ip-team-wrap">
      <div className={`ip-team-card ip-team-full${open ? " is-open" : ""}`}>
        <img
          className="ip-team-bg"
          src={`/images/ab-team-${teamSlug(person.name)}-1600.webp`}
          alt={person.name}
          loading="lazy"
        />
        <div className="ip-team-shade" aria-hidden="true" />
        <motion.span
          className="ip-team-idx"
          animate={{ opacity: open ? 0 : 1, y: open ? -10 : 0 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          0{index + 1}
        </motion.span>
        <motion.div
          className="ip-team-id"
          animate={{ opacity: open ? 0 : 1, y: open ? 20 : 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          style={{ pointerEvents: open ? "none" : "auto" }}
        >
          <h3 className="ip-team-name">{person.name}</h3>
          <p className="ip-label">{person.role}</p>
          <motion.button
            type="button"
            className="ip-team-more"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
          >
            Read more <span aria-hidden="true">+</span>
          </motion.button>
        </motion.div>
        <AnimatePresence>
          {open && (
            <motion.div
              className="ip-team-panel"
              initial={{ clipPath: "inset(100% 0 0 0 round 1.5rem)", opacity: 0.4 }}
              animate={{ clipPath: "inset(0% 0 0 0 round 0rem)", opacity: 1 }}
              exit={{ clipPath: "inset(100% 0 0 0 round 1.5rem)", opacity: 0 }}
              transition={{ duration: 0.65, ease: EASE }}
            >
              <motion.div
                className="ip-team-panel-in"
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.45, delay: 0.14, ease: EASE }}
              >
                <p className="ip-label">{person.role}</p>
                <h3 className="ip-team-name">{person.name}</h3>
                <p className="ip-team-panel-bio">{person.bio}</p>
              </motion.div>
              <motion.button
                type="button"
                className="ip-team-more ip-team-close"
                onClick={() => setOpen(false)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
              >
                Close <span aria-hidden="true">×</span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  );
}

export default function AboutPage() {
  const [story, more] = about.intro;
  return (
    <PageShell>
      <PageIntro
        variant="arch"
        label="Who we are"
        title="About Abinandana"
        script="since 2005"
        text="Residential and commercial developers in Hyderabad, building with trust, integrity and growth."
        image={REAL.aboutHero}
        imageAlt="Tower crane over a building under construction at sunset"
      />

      <section className="ip-section ip-stats-band ip-stats-band-deep">
        <div className="ip-wrap ip-stats">
          {STATS.map((s, i) => (
            <Reveal key={s.label} variant="scaleIn" className="ip-stat" delay={i * 0.1}>
              <Counter value={s.value} className="ip-stat-value" />
              <span className="ip-label">{s.label}</span>
              <span className="ip-stat-note">{s.note}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="ip-section as-story">
        <div className="ip-wrap">
          <SectionHeading label="Our story" title="Setting new landmarks" />
          <div className="as-grid">
            <div className="as-text">
              <ScrollText text={story} className="as-lead" />
              <Reveal as="p" variant="blurUp" className="as-body" delay={0.1}>
                {more}
              </Reveal>
            </div>
            <div className="as-media">
              <ParallaxImage
                src={REAL.aboutStoryArch}
                alt="Double-height travertine and teakwood courtyard at Abinandana Infra"
                shape="arch"
              />
              <Reveal variant="curtain" delay={0.15} className="as-inset">
                <img
                  src={REAL.aboutCraftDetail}
                  alt="Honed travertine stone louvers and warm teakwood detailing"
                  loading="lazy"
                />
              </Reveal>
            </div>
          </div>
          <ol className="as-timeline">
            {MILESTONES.map((m, i) => (
              <li key={m.year} className="as-step">
                <motion.span
                  aria-hidden="true"
                  className="as-step-line"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{ duration: 1.2, ease: EASE, delay: i * 0.15 }}
                />
                <Reveal variant="rise" delay={0.1 + i * 0.12} className="as-step-body">
                  <span className="as-step-no">{String(i + 1).padStart(2, "0")}</span>
                  <span className="as-step-yr">{m.year}</span>
                  <p className="as-step-tx">{m.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <KineticBand top="TRUST · INTEGRITY · CRAFT" bottom="HYDERABAD LANDMARKS · SINCE 2005" />

      <section className="ip-section">
        <div className="ip-wrap">
          <SectionHeading label="Leadership" title="Management team" />
          <div className="ip-team-grid">
            {about.team.map((p, i) => (
              <TeamCard key={p.name} person={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="ip-section ip-section-tint">
        <div className="ip-wrap">
          <SectionHeading title="What drives us" />
          <StickyStack
            items={about.pillars}
            renderCard={(p, i) => (
              <div className="ip-pillar">
                <div className="ip-pillar-media">
                  <img src={PILLAR_IMAGES[i % PILLAR_IMAGES.length]} alt={p.title} loading="lazy" />
                </div>
                <div className="ip-pillar-shade" aria-hidden="true" />
                <div className="ip-pillar-text">
                  <span className="ip-pillar-num">0{i + 1}</span>
                  <h3 className="ip-pillar-title">{p.title}</h3>
                  <p className="ip-body-lg">{p.text}</p>
                </div>
              </div>
            )}
          />
        </div>
      </section>
    </PageShell>
  );
}
