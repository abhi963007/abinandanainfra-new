import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { completedProjects } from "../data/pages";
import { ONGOING } from "../data/home";
import { ONGOING_PROJECTS } from "../data/site";
import PageShell from "../components/page/PageShell";
import PageIntro from "../components/inner/PageIntro";
import SectionHeading from "../components/inner/SectionHeading";
import HoverRevealList from "../components/inner/HoverRevealList";
import Reveal from "../components/inner/Reveal";
import KineticBand from "../components/inner/KineticBand";
import ProjectsHScroll from "../components/sections/ProjectsHScroll";
import { REAL, completedImage } from "../components/inner/images";
import { slugify } from "../data/completed";

const FILTERS = [
  { id: "all", label: "All", test: () => true },
  { id: "3bhk", label: "3 BHK", test: (p) => /3 BHK/i.test(p.meta) },
  { id: "2bhk", label: "2 BHK", test: (p) => /2\b.*BHK|2 & 3 BHK/i.test(p.meta) },
  { id: "manikonda", label: "Manikonda", test: (p) => /Manikonda/i.test(p.meta) },
];

const splitMeta = (meta) => {
  const parts = meta.split(",").map((s) => s.trim());
  const config = parts.filter((s) => /BHK/i.test(s)).join(", ");
  const place = parts.filter((s) => !/BHK/i.test(s)).join(", ");
  return { place, config };
};

export default function ProjectsPage() {
  const [filter, setFilter] = useState("all");
  const list = useMemo(() => completedProjects.filter(FILTERS.find((f) => f.id === filter).test), [filter]);
  const names = [...ONGOING_PROJECTS.map((p) => p.name), ...completedProjects.map((p) => p.name)];
  return (
    <PageShell>
      <PageIntro
        variant="marquee"
        label="Our projects"
        title="Projects"
        script="built to last"
        text="Villas, apartments and commercial spaces across Manikonda, Puppalaguda, Velimela and Kollur."
        image={REAL.projectsHero}
        imageAlt="Abinandana Infra residential and commercial projects"
        chips={[`${ONGOING_PROJECTS.length} ongoing`, `${completedProjects.length} completed`, "Hyderabad"]}
        marquee={names}
      />

      <div id="ongoing" className="ip-projects-ongoing">
        <ProjectsHScroll {...ONGOING} />
      </div>

      <KineticBand top="COMPLETED LANDMARKS" bottom="BUILT TO LAST · HYDERABAD" />

      <section id="completed" className="ip-section">
        <div className="ip-wrap">
          <div className="ip-head-row">
            <SectionHeading label="Delivered" title="Completed landmarks" />
            <Reveal variant="slideLeft" className="ip-filters" delay={0.15}>
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={`ip-filter${filter === f.id ? " is-active" : ""}`}
                  onClick={() => setFilter(f.id)}
                  aria-pressed={filter === f.id}
                >
                  {filter === f.id && <motion.span layoutId="ip-filter-pill" className="ip-filter-pill" />}
                  <span>{f.label}</span>
                </button>
              ))}
            </Reveal>
          </div>
          <HoverRevealList
            items={list}
            getKey={(p) => p.name}
            getImage={(p) => completedImage(p.name)}
            renderRow={(p) => {
              const { place, config } = splitMeta(p.meta);
              return (
                <>
                  <span className="ip-row-num">{String(completedProjects.indexOf(p) + 1).padStart(2, "0")}</span>
                  <span className="ip-row-name">
                    <a href={`/projects/${slugify(p.name)}`}>{p.name}</a>
                  </span>
                  <span className="ip-row-meta">{place}</span>
                  <span className="ip-row-meta ip-row-config">{config || "—"}</span>
                  {p.desc ? <span className="ip-row-desc">{p.desc}</span> : null}
                </>
              );
            }}
          />
        </div>
      </section>
    </PageShell>
  );
}
