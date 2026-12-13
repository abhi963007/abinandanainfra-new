import content from "../data/content.json";
import { EMAIL } from "../data/site";
import PageShell from "../components/page/PageShell";
import PageHero from "../components/page/PageHero";
import Section from "../components/page/Section";
import ContentBlocks from "../components/page/ContentBlocks";
import EnquiryForm from "../components/page/EnquiryForm";
import { S } from "../components/page/pageStyles";

const APPLY_FIELDS = [
  ["Name"],
  ["Email", "email"],
  ["Mobile number", "tel"],
  ["Qualifications"],
  ["Location"],
  ["Job role"],
  ["Experience"],
  ["Notice period"],
  ["Message", "textarea"],
];

export default function CareersPage() {
  const blocks = content.careers.blocks.filter(
    ([type, text]) => !(type === "h2" && /careers/i.test(text)),
  );
  return (
    <PageShell>
      <PageHero
        label="Work with us"
        title="Careers"
        text="Join the team building Hyderabad's well-established residential and commercial projects."
      />
      <Section narrow>
        <ContentBlocks blocks={blocks} />
        <h2 style={{ ...S.h2, marginTop: "clamp(3rem,7vw,6rem)" }}>Apply</h2>
        <EnquiryForm subject="Job application" fields={APPLY_FIELDS} />
        <p style={{ ...S.p, marginTop: "1rem" }}>
          {"You can also send your resume to "}
          <a href={`mailto:${EMAIL}`} style={{ color: "var(--primary)" }}>
            {EMAIL}
          </a>
        </p>
      </Section>
    </PageShell>
  );
}
