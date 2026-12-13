import { useParams } from "react-router-dom";
import content from "../data/content.json";
import PageShell from "../components/page/PageShell";
import PageHero from "../components/page/PageHero";
import Section from "../components/page/Section";
import ContentBlocks from "../components/page/ContentBlocks";
import PillLink from "../components/page/PillLink";
import BlogsPage from "./BlogsPage";

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = content.posts[slug];
  if (!post) return <BlogsPage />;
  return (
    <PageShell>
      <PageHero label={post.meta.date || "Blog"} title={post.title} />
      <Section narrow>
        <ContentBlocks blocks={post.blocks} />
        <div style={{ marginTop: "2.5rem" }}>
          <PillLink href="/blogs">All blogs</PillLink>
        </div>
      </Section>
    </PageShell>
  );
}
