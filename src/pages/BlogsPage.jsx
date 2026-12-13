import { blogPosts } from "../data/pages";
import PageShell from "../components/page/PageShell";
import PageIntro from "../components/inner/PageIntro";
import SectionHeading from "../components/inner/SectionHeading";
import PostCard from "../components/inner/PostCard";
import { REAL, blogImage } from "../components/inner/images";

export default function BlogsPage() {
  const [featured, ...rest] = blogPosts;
  return (
    <PageShell>
      <PageIntro
        variant="marquee"
        label="Insights & updates"
        title="Blogs"
        script="stories"
        text="Real estate insights from Hyderabad: neighbourhoods, infrastructure and how to choose your next home."
        image={REAL.blogsHero}
        imageAlt="Abinandana Infra real estate insights"
        chips={[`${blogPosts.length} articles`]}
        marquee={blogPosts.map((p) => p.title)}
      />
      <section className="ip-section">
        <div className="ip-wrap">
          <SectionHeading label="Latest" title="Featured article" />
          <PostCard post={featured} image={blogImage(featured.slug, 0)} large />
        </div>
      </section>
      <section className="ip-section ip-section-tint">
        <div className="ip-wrap">
          <SectionHeading label="All articles" title="Keep reading" />
          <div className="ip-post-grid">
            {rest.map((p, i) => (
              <PostCard key={p.slug} post={p} image={blogImage(p.slug, i + 1)} index={i} />
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
