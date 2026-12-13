import content from "../data/content.json";
import PageShell from "../components/page/PageShell";
import PageHero from "../components/page/PageHero";
import Section from "../components/page/Section";
import ContentBlocks from "../components/page/ContentBlocks";

export default function AboutPage() {
  const blocks = content.about.blocks;
  const teamStart = blocks.findIndex(
    ([type, text]) => type === "h2" && /management/i.test(text),
  );
  const intro = blocks
    .slice(0, teamStart < 0 ? blocks.length : teamStart)
    .filter(([type, text]) => !(type === "h2" && /about us/i.test(text)));
  return (
    <PageShell>
      <PageHero
        label="Who we are"
        title="About Abinandana"
        text="Builders of residential and commercial spaces in Hyderabad since 2005."
      />
      <Section narrow>
        <ContentBlocks blocks={intro} />
      </Section>
      {teamStart >= 0 ? (
        <Section narrow>
          <ContentBlocks blocks={blocks.slice(teamStart)} />
        </Section>
      ) : null}
    </PageShell>
  );
}
