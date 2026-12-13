import content from "../data/content.json";
import PageShell from "../components/page/PageShell";
import PageHero from "../components/page/PageHero";
import Section from "../components/page/Section";
import ContentBlocks from "../components/page/ContentBlocks";
import PillLink from "../components/page/PillLink";

export default function NriPage() {
  const blocks = content.nri.blocks.filter(
    ([type, text], i) =>
      !(type === "h2" && /^nri services$/i.test(text) && i === 0),
  );
  return (
    <PageShell>
      <PageHero
        label="For overseas Indians"
        title="NRI services"
        text="Your gateway to investing in Indian real estate with Abinandana."
      />
      <Section narrow>
        <ContentBlocks blocks={blocks} />
        <div style={{ marginTop: "2.5rem" }}>
          <PillLink href="/contact-us">Get in touch</PillLink>
        </div>
      </Section>
    </PageShell>
  );
}
