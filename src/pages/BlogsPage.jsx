import content from "../data/content.json";
import PageShell from "../components/page/PageShell";
import PageHero from "../components/page/PageHero";
import Section from "../components/page/Section";
import CardGrid from "../components/page/CardGrid";
import InfoCard from "../components/page/InfoCard";

/** Blog list, newest first, with the first paragraph as excerpt. */
export const BLOG_LIST = Object.entries(content.posts)
  .map(([slug, post]) => ({
    slug,
    title: post.title,
    date: post.meta.date || "",
    excerpt: (post.blocks.find(([type]) => type === "p") || ["", ""])[1],
  }))
  .sort((a, b) => new Date(b.date) - new Date(a.date));

const clip = (text) => (text.length > 190 ? text.slice(0, 187) + "…" : text);

export default function BlogsPage() {
  return (
    <PageShell>
      <PageHero label="Insights & updates" title="Blogs" />
      <Section>
        <CardGrid>
          {BLOG_LIST.map((b) => (
            <InfoCard
              key={b.slug}
              href={`/blogs/${b.slug}`}
              tag={b.date}
              title={b.title}
              text={clip(b.excerpt)}
            />
          ))}
        </CardGrid>
      </Section>
    </PageShell>
  );
}
