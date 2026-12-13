import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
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

/** Centered popup: backdrop click / Esc / close button to dismiss. */
function Modal({ open, onClose, label, narrow = false, wide = false, children }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && onClose();
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);
  if (typeof document === "undefined") return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="cr-modal"
          role="dialog"
          aria-modal="true"
          aria-label={label}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
        >
          <motion.div
            className={`cr-modal-card${narrow ? " is-narrow" : ""}${wide ? " is-wide" : ""}`}
            initial={{ opacity: 0, y: 36, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.5, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className="cr-modal-close" onClick={onClose} aria-label="Close">
              ×
            </button>
            <div className="cr-modal-scroll" data-lenis-prevent>
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

const FACTS = [
  { value: "2005", label: "Founded" },
  { value: "40+", label: "Projects delivered" },
  { value: "Hyderabad", label: "Where we build" },
];

export default function CareersPage() {
  const [role, setRole] = useState("");
  const [openJob, setOpenJob] = useState(null);
  const [applyOpen, setApplyOpen] = useState(false);
  const roles = careers.positions.map((p) => p.title);
  const job = openJob === null ? null : careers.positions[openJob];
  const openApply = (title) => {
    setRole(title);
    setOpenJob(null);
    setApplyOpen(true);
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
          <div className="cr-jobs">
            {careers.positions.map((p, i) => (
              <Reveal key={p.title} variant="rise" delay={i * 0.1} className="cr-job-wrap">
                <button type="button" className="cr-job" onClick={() => setOpenJob(i)}>
                  <span className="cr-job-no">{String(i + 1).padStart(2, "0")}</span>
                  <span className="cr-job-title">{p.title}</span>
                  <span className="ip-job-tags">
                    {p.location && <span>{p.location}</span>}
                    {p.department && <span>{p.department}</span>}
                  </span>
                  <span className="cr-job-sum">{p.summary}</span>
                  <span className="cr-job-more">
                    View details <span aria-hidden="true">+</span>
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="ip-section cr-section" id="apply">
        <div className="ip-wrap">
          <div className="cr-cta">
            <SectionHeading label="Apply" title="Send your application" className="cr-heading cr-cta-heading" />
            <ol className="cr-steps cr-steps-row">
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
            <button type="button" className="ip-submit" onClick={() => openApply("")}>
              <span>Apply now</span>
              <span className="ip-submit-arrow" aria-hidden="true">
                →
              </span>
            </button>
          </div>
        </div>
      </section>

      <Modal open={openJob !== null} onClose={() => setOpenJob(null)} label={job?.title} wide>
        {job && (
          <div className="cr-modal-job">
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
                <div key={g.title} className={`cr-group${g.items.length > 8 ? " is-wide" : ""}`}>
                  <h4 className="ip-label">{g.title}</h4>
                  <ul className="ip-ticks">
                    {g.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <button type="button" className="ip-submit ip-submit-sm" onClick={() => openApply(job.title)}>
              <span>Apply for this role</span>
              <span className="ip-submit-arrow" aria-hidden="true">
                →
              </span>
            </button>
          </div>
        )}
      </Modal>

      <Modal open={applyOpen} onClose={() => setApplyOpen(false)} label="Send your application" narrow>
        <p className="ip-label">Apply</p>
        <h3 className="cr-panel-title cr-modal-title">Send your application</h3>
        <FancyForm id="apply-form" subject="Job application" fields={fields} values={{ role }} button="Submit application" />
      </Modal>
    </PageShell>
  );
}
