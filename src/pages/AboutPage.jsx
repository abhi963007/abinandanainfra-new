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
  { value: "2005", label: "Building since" },
  { value: "40+", label: "Projects delivered" },
  { value: String(ONGOING_PROJECTS.length), label: "Ongoing projects" },
  { value: String(completedProjects.length), label: "Completed landmarks" },
];

// Vision, Mission, Goal
const PILLAR_IMAGES = [REAL.vrindaSiteFields, REAL.mission, REAL.happyCustomers];

const initials = (name) =>
  name
    .replace(/^(Mr|Mrs|Ms|Dr)\.\s*/i, "")
    .split(/[\s.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

function TeamCard({ person, index }) {
  const [open, setOpen] = useState(false);
  return (
    <TiltCard delay={index * 0.12}>
      <div className="ip-team-card">
        <div className="ip-team-top">
          <span className="ip-team-mono" aria-hidden="true">
            {initials(person.name)}
          </span>
          <div>
            <h3 className="ip-team-name">{person.name}</h3>
            <p className="ip-label">{person.role}</p>
          </div>
        </div>
        <motion.div
          className="ip-team-bio"
          initial={false}
          animate={{ height: open ? "auto" : "7.5em" }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <p>{person.bio}</p>
          <AnimatePresence>{!open && <motion.span className="ip-team-fade" exit={{ opacity: 0 }} />}</AnimatePresence>
        </motion.div>
        <button type="button" className="ip-link-btn" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          {open ? "Read less" : "Read more"}
        </button>
      </div>
    </TiltCard>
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

      <section className="ip-section ip-stats-band">
        <div className="ip-wrap ip-stats">
          {STATS.map((s, i) => (
            <Reveal key={s.label} variant="scaleIn" className="ip-stat" delay={i * 0.1}>
              <Counter value={s.value} className="ip-stat-value" />
              <span className="ip-label">{s.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="ip-section">
        <div className="ip-wrap">
          <SectionHeading label="Our story" title="Setting new landmarks" />
          <ScrollText text={story} className="ip-story" />
          <div className="ip-two-col ip-two-col-media">
            <ParallaxImage src={REAL.aboutElevation} alt="Abinandana residential tower elevation" shape="arch" />
            <Reveal as="p" variant="blurUp" className="ip-body-lg">
              {more}
            </Reveal>
          </div>
        </div>
      </section>

      <KineticBand top="TRUST · INTEGRITY · CRAFT" bottom="HYDERABAD LANDMARKS · SINCE 2005" />

      <section className="ip-section ip-section-tint">
        <div className="ip-wrap">
          <SectionHeading label="What drives us" title="Vision, mission & goal" />
          <StickyStack
            items={about.pillars}
            renderCard={(p, i) => (
              <div className="ip-pillar">
                <div className="ip-pillar-text">
                  <span className="ip-pillar-num">0{i + 1}</span>
                  <h3 className="ip-pillar-title">{p.title}</h3>
                  <p className="ip-body-lg">{p.text}</p>
                </div>
                <div className="ip-pillar-media">
                  <img src={PILLAR_IMAGES[i % PILLAR_IMAGES.length]} alt="" loading="lazy" />
                </div>
              </div>
            )}
          />
        </div>
      </section>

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
    </PageShell>
  );
}
