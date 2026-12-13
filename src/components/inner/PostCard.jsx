import { motion } from "motion/react";
import { EASE } from "./motion";

/** Blog card with photo that zooms on hover and a "Read" bubble. */
export default function PostCard({ post, image, index = 0, large = false }) {
  return (
    <motion.a
      href={`/blogs/${post.slug}`}
      className={`ip-post-card${large ? " ip-post-card-lg" : ""}`}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, ease: EASE, delay: (index % 3) * 0.12 }}
    >
      <span className="ip-post-media">
        <img src={image} alt="" loading="lazy" />
        <span className="ip-post-read" aria-hidden="true">
          Read
        </span>
      </span>
      <span className="ip-post-body">
        <span className="ip-post-meta">
          <span>{post.date}</span>
          <span>{post.minutes} min read</span>
        </span>
        <span className="ip-post-title">{post.title}</span>
        {large ? <span className="ip-post-excerpt">{post.excerpt}</span> : null}
      </span>
    </motion.a>
  );
}
