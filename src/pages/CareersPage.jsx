import { useState } from "react";
import { careers } from "../data/pages";
import { EMAIL } from "../data/site";
import PageShell from "../components/page/PageShell";
import PageIntro from "../components/inner/PageIntro";
import SectionHeading from "../components/inner/SectionHeading";
import Accordion from "../components/inner/Accordion";
import FancyForm from "../components/inner/FancyForm";
import Reveal from "../components/inner/Reveal";
import KineticBand from "../components/inner/KineticBand";
import ScrollText from "../components/inner/ScrollText";
import { REAL } from "../components/inner/images";

export default function CareersPage() {
  const [role, setRole] = useState("");
  const roles = careers.positions.map((p) => p.title);
  const apply = (title) => {
    setRole(title);
    document.getElementById("apply")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const fields = [
    { name: "name", label: "Name", required: true },
    { name: "email", label: "Email", type: "email", required: true },
    { name: "mobile", label: "Mobile number", type: "tel", required: true },
    { name: "role", label: "Job role", type: "select", options: roles },
    { name: "qualifications", label: "Qualifications" },
    { name: "location", label: "Location" },
    { name: "experience", label: "Experience" },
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

      <section className="ip-section">
        <div className="ip-wrap">
          <SectionHeading label="Who we are" title="Building since 2005" />
          <ScrollText text={careers.intro} className="ip-story" />
        </div>
      </section>

      <section className="ip-section ip-section-tint">
        <div className="ip-wrap">
          <div className="ip-head-row">
            <SectionHeading label="Open positions" title="Find your role" />
            <Reveal as="p" variant="slideLeft" className="ip-lede ip-head-note">
              {careers.lead}
            </Reveal>
          </div>
          <Accordion
            items={careers.positions}
            renderHead={(p) => (
              <span className="ip-job-head">
                <span className="ip-job-title">{p.title}</span>
                <span className="ip-job-tags">
                  {p.location && <span>{p.location}</span>}
                  {p.department && <span>{p.department}</span>}
                </span>
              </span>
            )}
            renderBody={(p) => (
              <div className="ip-job-body">
                <p className="ip-body-lg">{p.summary}</p>
                <div className="ip-job-groups">
                  {p.groups.map((g) => (
                    <div key={g.title}>
                      <h4 className="ip-label">{g.title}</h4>
                      <ul className="ip-ticks">
                        {g.items.map((it) => (
                          <li key={it}>{it}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <button type="button" className="ip-submit ip-submit-sm" onClick={() => apply(p.title)}>
                  <span>Apply for this role</span>
                  <span className="ip-submit-arrow" aria-hidden="true">
                    →
                  </span>
                </button>
              </div>
            )}
          />
        </div>
      </section>

      <KineticBand top="BUILD WITH US · HYDERABAD" bottom="ARCHITECTURE · ENGINEERING · TRUST" />

      <section className="ip-section" id="apply">
        <div className="ip-wrap ip-two-col ip-two-col-form">
          <div>
            <SectionHeading label="Apply" title="Send your application" />
            <Reveal as="p" variant="blurUp" className="ip-body-lg">
              Share your details and we will get back to you. You can also send your resume to{" "}
              <a className="ip-inline-link" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
              .
            </Reveal>
          </div>
          <FancyForm id="apply-form" subject="Job application" fields={fields} values={{ role }} button="Submit application" />
        </div>
      </section>
    </PageShell>
  );
}
