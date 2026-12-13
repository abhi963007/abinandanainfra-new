import { useParams } from "react-router-dom";
import { blogPosts } from "../data/pages";
import { ARTICLE_IMAGES } from "../data/blogImages";
import PageShell from "../components/page/PageShell";
import PageIntro from "../components/inner/PageIntro";
import SectionHeading from "../components/inner/SectionHeading";
import PostCard from "../components/inner/PostCard";
import ReadingProgress from "../components/inner/ReadingProgress";
import Reveal from "../components/inner/Reveal";
import { blogImage } from "../components/inner/images";
import BlogsPage from "./BlogsPage";
import { PHONE, PHONE_HREF, PHONE_2, PHONE_2_HREF, EMAIL, ADDRESS_LINES, ENQUIRE_CTA } from "../data/site";

const rich = (text) =>
  text.split(/(\*\*[^*]+\*\*)/).map((part, i) => (part.startsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : part));

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);

const MAX_FRAMES = 3;

/** An image frame inside the article. Shows the photo when one is listed in data/blogImages.js, else an empty placeholder. */
function ArticleFigure({ image, number }) {
  return (
    <Reveal as="figure" variant="curtain" className="ip-article-fig">
      {image?.src ? (
        <img src={image.src} alt={image.alt || ""} decoding="async" />
      ) : (
        <div className="ip-article-fig-empty" role="img" aria-label="Image space">
          <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="4" width="18" height="16" rx="2.5" />
            <circle cx="9" cy="10" r="1.6" />
            <path d="m4 18 5.5-5.5L14 17l2.5-2.5L20 18" />
          </svg>
          <span>Image {number}</span>
        </div>
      )}
      {image?.caption ? <figcaption>{image.caption}</figcaption> : null}
    </Reveal>
  );
}

function Article({ blocks, images }) {
  let firstParagraph = true;
  let h2Count = 0;
  let frames = 0;
  const out = [];
  const frame = (key) => {
    if (frames >= MAX_FRAMES) return;
    out.push(<ArticleFigure key={key} image={images?.[frames]} number={frames + 1} />);
    frames += 1;
  };

  blocks.forEach(([type, value], i) => {
    if (type === "h2") {
      // image frame after the intro, then after every second section
      if (h2Count === 0 || h2Count % 2 === 0) frame(`fig-${i}`);
      h2Count += 1;
      out.push(
        <Reveal as="h2" key={i} id={slugify(value)} className="ip-article-h2">
          <span className="ip-article-num">{String(h2Count).padStart(2, "0")}</span>
          {value}
        </Reveal>
      );
      return;
    }
    if (type === "h3") {
      out.push(
        <Reveal as="h3" key={i} id={`sec-${i}`} className="ip-article-h3">
          {value}
        </Reveal>
      );
      return;
    }
    if (type === "ul") {
      out.push(
        <Reveal as="ul" key={i} className="ip-ticks ip-article-list">
          {value.map((it, k) => (
            <li key={k}>{rich(it)}</li>
          ))}
        </Reveal>
      );
      return;
    }
    if (type === "table") {
      out.push(
        <Reveal key={i} className="ip-article-table">
          <table>
            <tbody>
              {value.map((row, r) => (
                <tr key={r}>{row.map((cell, c) => (r === 0 ? <th key={c}>{cell}</th> : <td key={c}>{cell}</td>))}</tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      );
      return;
    }
    const lead = firstParagraph;
    firstParagraph = false;
    out.push(
      <Reveal as="p" key={i} variant="blurUp" className={lead ? "ip-article-lead" : "ip-article-p"} distance={24}>
        {rich(value)}
      </Reveal>
    );
  });
  return out;
}

export default function BlogPostPage() {
  const { slug } = useParams();
  const index = blogPosts.findIndex((p) => p.slug === slug);
  if (index < 0) return <BlogsPage />;
  const post = blogPosts[index];
  const related = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);
  const toc = [];
  post.blocks.forEach(([type, value], i) => {
    if (type === "h2") toc.push({ id: slugify(value), text: value, sub: [] });
    else if (type === "h3" && toc.length) toc[toc.length - 1].sub.push({ id: `sec-${i}`, text: value });
  });
  const next = blogPosts[(index + 1) % blogPosts.length];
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
        <div className="ip-wrap ip-article-layout">
          <div className="ip-article">
            <Article blocks={post.blocks} images={ARTICLE_IMAGES[post.slug]} />
            <Reveal className="ip-article-back">
              <a href="/blogs" className="ip-link-btn">
                ← All blogs
              </a>
            </Reveal>
          </div>
          <aside className="ip-article-side">
            <div className="ip-side-track">
            <div className="ip-side-stick">
              {toc.length > 1 ? (
                <nav className="ip-side-card ip-side-toc" aria-label="In this article">
                  <p className="ip-side-title">In this article</p>
                  <p className="ip-side-meta">
                    <span>{post.date}</span>
                    <span>{post.minutes} min read</span>
                  </p>
                  <ol className="ip-toc" data-lenis-prevent>
                    {toc.map((t, i) => (
                      <li key={t.id}>
                        <a href={`#${t.id}`}>
                          <span>{String(i + 1).padStart(2, "0")}</span>
                          {t.text}
                        </a>
                        {t.sub.length ? (
                          <ul className="ip-toc-sub">
                            {t.sub.map((x) => (
                              <li key={x.id}>
                                <a href={`#${x.id}`}>{x.text}</a>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </li>
                    ))}
                  </ol>
                </nav>
              ) : null}
              <div className="ip-side-card ip-side-cta">
                <p className="ip-side-title">Looking for a home in Hyderabad?</p>
                <p className="ip-side-text">Talk to the Abinandana Infra team about our ongoing projects, site visits and availability.</p>
                <dl className="ip-side-contact">
                  <div>
                    <dt>Call</dt>
                    <dd>
                      <a href={PHONE_HREF}>{PHONE}</a>
                      <a href={PHONE_2_HREF}>{PHONE_2}</a>
                    </dd>
                  </div>
                  <div>
                    <dt>Email</dt>
                    <dd>
                      <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                    </dd>
                  </div>
                  <div>
                    <dt>Visit</dt>
                    <dd>{ADDRESS_LINES.join(", ")}</dd>
                  </div>
                </dl>
                <a href={ENQUIRE_CTA.href} className="ip-submit ip-submit-sm">
                  <span>{ENQUIRE_CTA.text}</span>
                  <span className="ip-submit-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              </div>
            </div>
            </div>
              {next ? (
                <a className="ip-side-card ip-side-next" href={`/blogs/${next.slug}`}>
                  <img src={blogImage(next.slug, blogPosts.indexOf(next))} alt="" loading="lazy" />
                  <span className="ip-side-next-body">
                    <span className="ip-side-title">Read next</span>
                    <span className="ip-side-next-title">{next.title}</span>
                  </span>
                </a>
              ) : null}
          </aside>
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
