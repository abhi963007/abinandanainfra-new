import { useParams } from "react-router-dom";
import { blogPosts } from "../data/pages";
import PageShell from "../components/page/PageShell";
import PageIntro from "../components/inner/PageIntro";
import SectionHeading from "../components/inner/SectionHeading";
import PostCard from "../components/inner/PostCard";
import ReadingProgress from "../components/inner/ReadingProgress";
import Reveal from "../components/inner/Reveal";
import { blogImage } from "../components/inner/images";
import BlogsPage from "./BlogsPage";

const rich = (text) =>
  text.split(/(\*\*[^*]+\*\*)/).map((part, i) => (part.startsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : part));

function Article({ blocks }) {
  let firstParagraph = true;
  return blocks.map(([type, value], i) => {
    if (type === "h2")
      return (
        <Reveal as="h2" key={i} className="ip-article-h2">
          {value}
        </Reveal>
      );
    if (type === "h3")
      return (
        <Reveal as="h3" key={i} className="ip-article-h3">
          {value}
        </Reveal>
      );
    if (type === "ul")
      return (
        <Reveal as="ul" key={i} className="ip-ticks ip-article-list">
          {value.map((it, k) => (
            <li key={k}>{rich(it)}</li>
          ))}
        </Reveal>
      );
    if (type === "table")
      return (
        <Reveal key={i} className="ip-article-table">
          <table>
            <tbody>
              {value.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => (r === 0 ? <th key={c}>{cell}</th> : <td key={c}>{cell}</td>))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      );
    const lead = firstParagraph;
    firstParagraph = false;
    return (
      <Reveal as="p" key={i} variant="blurUp" className={lead ? "ip-article-lead" : "ip-article-p"} distance={24}>
        {rich(value)}
      </Reveal>
    );
  });
}

export default function BlogPostPage() {
  const { slug } = useParams();
  const index = blogPosts.findIndex((p) => p.slug === slug);
  if (index < 0) return <BlogsPage />;
  const post = blogPosts[index];
  const related = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);
  return (
    <PageShell>
      <ReadingProgress />
      <PageIntro
        variant="poster"
        label="Blog"
        title={post.title}
        image={blogImage(post.slug, index)}
        imageAlt=""
        chips={[post.date, `${post.minutes} min read`].filter(Boolean)}
      />
      <article className="ip-section">
        <div className="ip-wrap ip-article">
          <Article blocks={post.blocks} />
          <Reveal className="ip-article-back">
            <a href="/blogs" className="ip-link-btn">
              ← All blogs
            </a>
          </Reveal>
        </div>
      </article>
      <section className="ip-section ip-section-tint">
        <div className="ip-wrap">
          <SectionHeading label="Keep reading" title="Related articles" />
          <div className="ip-post-grid">
            {related.map((p, i) => (
              <PostCard key={p.slug} post={p} image={blogImage(p.slug, blogPosts.indexOf(p))} index={i} />
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
