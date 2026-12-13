import { useParams } from "react-router-dom";
import { motion } from "motion/react";
import { projectDetails } from "../data/pages";
import { ONGOING_PROJECTS } from "../data/site";
import PageShell from "../components/page/PageShell";
import PageIntro from "../components/inner/PageIntro";
import SectionHeading from "../components/inner/SectionHeading";
import ScrollText from "../components/inner/ScrollText";
import Counter from "../components/inner/Counter";
import Reveal from "../components/inner/Reveal";
import TiltCard from "../components/inner/TiltCard";
import Accordion from "../components/inner/Accordion";
import Marquee from "../components/inner/Marquee";
import ParallaxImage from "../components/inner/ParallaxImage";
import { IMAGES } from "../components/inner/images";
import { EASE } from "../components/inner/motion";
import ProjectsPage from "./ProjectsPage";

const PROJECT_IMAGES = {
  "vrinda-villas": { hero: IMAGES.villaArches, side: IMAGES.poolLoungers },
  skylark: { hero: IMAGES.modernApartment, side: IMAGES.bedroomLight },
  "emerald-mall": { hero: IMAGES.modernFacade, side: IMAGES.diningTable },
};

const titleCase = (s) => s.toLowerCase().replace(/(^|\s)\S/g, (m) => m.toUpperCase());

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projectDetails[slug];
  const summary = ONGOING_PROJECTS.find((p) => p.slug === slug);
  if (!project) return <ProjectsPage />;
  const images = PROJECT_IMAGES[slug] || { hero: IMAGES.villaPoster, side: IMAGES.terraceGarden };
  const others = ONGOING_PROJECTS.filter((p) => p.slug !== slug);
  const [lead, ...rest] = project.paragraphs;

  return (
    <PageShell>
      <PageIntro
        variant="poster"
        label={`Ongoing project · ${summary?.meta.split("·")[0].trim() || "Hyderabad"}`}
        title={titleCase(project.title)}
        image={images.hero}
        imageAlt={project.title}
        chips={[summary?.meta.split("·")[1]?.trim(), project.rera && `RERA ${project.rera}`].filter(Boolean)}
      />

      <section className="ip-section">
        <div className="ip-wrap">
          <SectionHeading label="Overview" title={titleCase(project.kicker || project.title)} />
          {lead ? <ScrollText text={lead} className="ip-story" /> : null}
          {rest.map((p, i) => (
            <Reveal key={i} as="p" variant="blurUp" className="ip-body-lg ip-measure" delay={0.08}>
              {p}
            </Reveal>
          ))}
        </div>
      </section>

      {project.facts.length > 0 && (
        <section className="ip-section ip-section-deep">
          <div className="ip-wrap">
            <SectionHeading label="At a glance" title="Key facts" />
            <div className="ip-facts">
              {project.facts.map((f, i) => (
                <Reveal key={f.label} variant="flip" className="ip-fact" delay={i * 0.08}>
                  <Counter value={f.value} className="ip-fact-value" />
                  <span className="ip-label">{f.label}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {project.amenities.length > 0 && (
        <section className="ip-section">
          <div className="ip-wrap">
            <SectionHeading label="Lifestyle" title="Project amenities" />
            <ul className="ip-pills">
              {project.amenities.map((a, i) => (
                <motion.li
                  key={a}
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, ease: EASE, delay: i * 0.035 }}
                >
                  {a}
                </motion.li>
              ))}
            </ul>
          </div>
          <div className="ip-amenity-ticker">
            <Marquee items={project.amenities} speed={50} />
          </div>
        </section>
      )}

      {project.location.length > 0 && (
        <section className="ip-section ip-section-tint">
          <div className="ip-wrap ip-two-col ip-two-col-sticky">
            <div className="ip-sticky-media">
              <ParallaxImage src={images.side} alt="" shape="arch" />
            </div>
            <div>
              <SectionHeading label="Why here" title="Location advantage" />
              <Accordion
                items={project.location}
                renderHead={(g) => g.title}
                renderBody={(g) => (
                  <ul className="ip-ticks">
                    {g.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                )}
              />
            </div>
          </div>
        </section>
      )}

      <section className="ip-section">
        <div className="ip-wrap">
          <SectionHeading label="Explore more" title="Other ongoing projects" />
          <div className="ip-card-row">
            {others.map((p, i) => (
              <TiltCard key={p.slug} delay={i * 0.12}>
                <a href={`/projects/${p.slug}`} className="ip-photo-card">
                  <span className="ip-photo-card-media">
                    <img src={(PROJECT_IMAGES[p.slug] || images).hero} alt="" loading="lazy" />
                  </span>
                  <span className="ip-photo-card-body">
                    <span className="ip-label ip-label-light">{p.meta}</span>
                    <span className="ip-photo-card-title">{p.name}</span>
                    <span className="ip-photo-card-link">View project →</span>
                  </span>
                </a>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
