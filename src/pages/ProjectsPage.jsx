import content from "../data/content.json";
import { ONGOING_PROJECTS } from "../data/site";
import PageShell from "../components/page/PageShell";
import PageHero from "../components/page/PageHero";
import Section from "../components/page/Section";
import CardGrid from "../components/page/CardGrid";
import InfoCard from "../components/page/InfoCard";
import { S } from "../components/page/pageStyles";

export default function ProjectsPage() {
  return (
    <PageShell>
      <PageHero
        label="Our projects"
        title="Projects"
        text="Villas, apartments and commercial spaces across Manikonda, Puppalaguda, Velimela and Kollur."
      />
      <Section>
        <h2 style={{ ...S.h2, marginBottom: "1.5rem" }}>Ongoing</h2>
        <CardGrid>
          {ONGOING_PROJECTS.map((p) => (
            <InfoCard
              key={p.slug}
              href={`/projects/${p.slug}`}
              title={p.name}
              meta={p.meta}
              text={p.desc}
              tag="Ongoing"
            />
          ))}
        </CardGrid>
        <h2 style={{ ...S.h2, margin: "clamp(3rem,7vw,6rem) 0 1.5rem" }}>
          Completed
        </h2>
        <CardGrid min="16rem">
          {content.completed.map((p) => (
            <InfoCard
              key={p.name}
              title={p.name}
              meta={p.meta}
              text={p.desc}
              tag="Completed"
            />
          ))}
        </CardGrid>
      </Section>
    </PageShell>
  );
}
