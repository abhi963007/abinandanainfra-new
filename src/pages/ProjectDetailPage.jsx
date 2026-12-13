import { useParams } from "react-router-dom";
import content from "../data/content.json";
import PageShell from "../components/page/PageShell";
import PageHero from "../components/page/PageHero";
import Section from "../components/page/Section";
import ContentBlocks from "../components/page/ContentBlocks";
import PillLink from "../components/page/PillLink";
import ProjectsPage from "./ProjectsPage";

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = content.projects[slug];
  if (!project) return <ProjectsPage />;
  const blocks = project.blocks;
  const heading = blocks.find(([type]) => type === "h2");
  // drop the page heading (shown in the hero) and the short all-caps kicker line
  const body = blocks.filter(
    (b) =>
      b !== heading &&
      !(b[0] === "p" && b[1].toUpperCase() === b[1] && b[1].length < 40),
  );
  return (
    <PageShell>
      <PageHero
        label="Ongoing project"
        title={heading ? heading[1] : project.title}
      />
      <Section narrow>
        <ContentBlocks blocks={body} />
        <div
          style={{
            marginTop: "2.5rem",
            display: "flex",
            gap: "1rem",
            flexWrap: "wrap",
          }}
        >
          <PillLink href="/contact-us">Enquire now</PillLink>
          <PillLink href="/projects">All projects</PillLink>
        </div>
      </Section>
    </PageShell>
  );
}
