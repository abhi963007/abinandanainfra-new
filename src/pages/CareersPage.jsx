import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { careers } from "../data/pages";
import { EMAIL } from "../data/site";
import PageShell from "../components/page/PageShell";
import PageIntro from "../components/inner/PageIntro";
import SectionHeading from "../components/inner/SectionHeading";
import FancyForm from "../components/inner/FancyForm";
import Reveal from "../components/inner/Reveal";
import ScrollText from "../components/inner/ScrollText";
import { REAL } from "../components/inner/images";
import { EASE } from "../components/inner/motion";

const FACTS = [
  { value: "2005", label: "Founded" },
  { value: "40+", label: "Projects delivered" },
  { value: "Hyderabad", label: "Where we build" },
];

export default function CareersPage() {
  const [role, setRole] = useState("");
  const [active, setActive] = useState(0);
  const roles = careers.positions.map((p) => p.title);
  const job = careers.positions[active];
  const apply = (title) => {
    setRole(title);
    document.getElementById("apply")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const fields = [
    { name: "name", label: "Name", required: true },
    { name: "email", label: "Email", type: "email", required: true },
    { name: "mobile", label: "Mobile number", type: "tel", required: true },
    { name: "location", label: "Current location" },
    { name: "role", label: "Job role", type: "select", options: roles, required: true, full: true },
    { name: "qualifications", label: "Qualifications" },
    { name: "experience", label: "Total experience" },
    { name: "related", label: "Experience in related field" },
    { name: "notice", label: "Notice period" },
    { name: "message", label: "Message", type: "textarea" },
  ];
  return (
    <PageShell>
      <PageIntro
        variant="split"
        label="Work with us"
        title="Careers"
        script="build with us"
        text="Join the team building Hyderabad's well-established residential and commercial projects."
        chips={[`${careers.positions.length} open roles`, "Hyderabad"]}
        image={REAL.careersHero}
        imageAlt="The Abinandana Infra team at work"
      />

      <section className="ip-section cr-section cr-about">
        <div className="ip-wrap cr-about-grid">
          <div className="cr-about-text">
            <SectionHeading label="Who we are" title="Building since 2005" align="left" className="cr-heading" />
            <ScrollText text={careers.intro} className="cr-intro" />
          </div>
          <ul className="cr-facts">
            {FACTS.map((f, i) => (
              <Reveal key={f.label} as="li" variant="rise" delay={i * 0.08} className="cr-fact">
                <span className="cr-fact-value">{f.value}</span>
                <span className="ip-label">{f.label}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="ip-section cr-section ip-section-tint" id="roles">
        <div className="ip-wrap">
          <div className="cr-roles-head cr-roles-head-center">
            <SectionHeading label="Open positions" title="Find your role" className="cr-heading" />
            <Reveal as="p" variant="blurUp" className="cr-lead">
              {careers.lead}
            </Reveal>
          </div>
          <div className="cr-board">
            <div className="cr-tabs" role="tablist" aria-label="Open positions">
              {careers.positions.map((p, i) => (
                <button
                  key={p.title}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  className={`cr-tab${i === active ? " is-active" : ""}`}
                  onClick={() => setActive(i)}
                >
                  <span className="cr-tab-no">{String(i + 1).padStart(2, "0")}</span>
                  <span className="cr-tab-main">
                    <span className="cr-tab-title">{p.title}</span>
                    <span className="cr-tab-meta">
                      {[p.location, p.department].filter(Boolean).join(" · ")}
                    </span>
                  </span>
                  <span className="cr-tab-arrow" aria-hidden="true">
                    →
                  </span>
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.article
                key={job.title}
                className="cr-panel"
                role="tabpanel"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <div className="cr-panel-top">
                  <h3 className="cr-panel-title">{job.title}</h3>
                  <div className="ip-job-tags">
                    {job.location && <span>{job.location}</span>}
                    {job.department && <span>{job.department}</span>}
                  </div>
                </div>
                <p className="cr-panel-sum">{job.summary}</p>
                <div className="cr-groups">
                  {job.groups.map((g) => (
                    <div key={g.title} className="cr-group">
                      <h4 className="ip-label">{g.title}</h4>
                      <ul className="ip-ticks">
                        {g.items.map((it) => (
                          <li key={it}>{it}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <motion.button
                  type="button"
                  className="ip-submit ip-submit-sm"
                  onClick={() => apply(job.title)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                >
                  <span>Apply for this role</span>
                  <span className="ip-submit-arrow" aria-hidden="true">
                    →
                  </span>
                </motion.button>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section className="ip-section cr-section" id="apply">
        <div className="ip-wrap">
          <SectionHeading label="Apply" title="Send your application" />
          <div className="ip-two-col ip-two-col-form">
            <Reveal variant="blurUp" className="cr-apply-card">
              <p className="ip-label">How it works</p>
              <ol className="cr-steps">
                <li>
                  <span>01</span>Pick the role you want and share your details.
                </li>
                <li>
                  <span>02</span>
                  <em>
                    Or send your resume to{" "}
                    <a className="ip-inline-link" href={`mailto:${EMAIL}`}>
                      {EMAIL}
                    </a>
                    .
                  </em>
                </li>
                <li>
                  <span>03</span>Our hiring team will review and get back to you.
                </li>
              </ol>
            </Reveal>
            <div className="cr-form-card">
              <FancyForm id="apply-form" subject="Job application" fields={fields} values={{ role }} button="Submit application" />
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
