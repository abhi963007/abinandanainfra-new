import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { MotionMedia } from "../kit/Media";
import { EraTitle } from "../kit/EraTitle";
import { EraArchWindow } from "../kit/EraArchWindow";
import Marquee from "./Marquee";
import { EASE, EASE_IN_OUT } from "./motion";

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, ease: EASE, delay },
});

function Chips({ chips, delay = 1 }) {
  if (!chips?.length) return null;
  return (
    <motion.ul className="ip-chips" {...fadeUp(delay)}>
      {chips.map((c) => (
        <li key={c}>{c}</li>
      ))}
    </motion.ul>
  );
}

/** Arch: centred title + script, then a wide arch window that opens with scroll. */
function ArchIntro({ label, title, script, text, image, imageAlt }) {
  return (
    <section className="ip-intro ip-intro-arch">
      <div className="ip-wrap ip-intro-head">
        <motion.p className="ip-label" {...fadeUp(0.2)}>
          {label}
        </motion.p>
        <EraTitle text={title} script={script} play className="ip-display" scriptClassName="ip-display-script" delay={0.2} />
        {text ? (
          <motion.p className="ip-lede ip-center" {...fadeUp(1.1)}>
            {text}
          </motion.p>
        ) : null}
      </div>
      <EraArchWindow className="ip-intro-arch-window">
        <MotionMedia src={image} alt={imageAlt} fetchPriority="high" className="size-full object-cover" />
      </EraArchWindow>
    </section>
  );
}

/** Poster: full-screen photo pinned behind a big white title; zooms out and darkens as you scroll. */
function PosterIntro({ label, title, script, text, image, imageAlt, chips, marquee }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);
  const shade = useTransform(scrollYProgress, [0, 1], [0.35, 0.7]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  return (
    <section ref={ref} className="ip-intro ip-intro-poster">
      <div className="ip-poster-sticky">
        <motion.div
          className="ip-poster-media"
          initial={reduce ? false : { clipPath: "inset(12% 8% 12% 8% round 2rem)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0% round 0rem)" }}
          transition={{ duration: 1.6, ease: EASE_IN_OUT, delay: 0.1 }}
        >
          <MotionMedia
            src={image}
            alt={imageAlt}
            fetchPriority="high"
            style={reduce ? undefined : { scale }}
            className="size-full object-cover"
          />
          <motion.div className="ip-poster-shade" style={{ opacity: reduce ? 0.45 : shade }} />
        </motion.div>
        <motion.div className="ip-wrap ip-poster-text" style={reduce ? undefined : { y: textY }}>
          <motion.p className="ip-label ip-label-light" {...fadeUp(0.8)}>
            {label}
          </motion.p>
          <EraTitle
            text={title}
            script={script}
            play
            align="left"
            delay={0.7}
            className={`ip-display ip-display-light${title.length > 28 ? " ip-display-long" : ""}`}
            scriptClassName="ip-display-script"
          />
          {text ? (
            <motion.p className="ip-lede ip-lede-light" {...fadeUp(1.4)}>
              {text}
            </motion.p>
          ) : null}
          <Chips chips={chips} delay={1.5} />
        </motion.div>
        {marquee ? (
          <motion.div className="ip-poster-marquee" {...fadeUp(1.6)}>
            <Marquee items={marquee} speed={36} />
          </motion.div>
        ) : null}
        <motion.span className="ip-scroll-cue" aria-hidden="true" {...fadeUp(1.8)}>
          Scroll
        </motion.span>
      </div>
    </section>
  );
}

/** Split: title + text on the left, a tall photo that wipes in on the right. */
function SplitIntro({ label, title, script, text, image, imageAlt, chips }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  return (
    <section ref={ref} className="ip-intro ip-intro-split">
      <div className="ip-wrap ip-split-grid">
        <div className="ip-split-text">
          <motion.p className="ip-label" {...fadeUp(0.2)}>
            {label}
          </motion.p>
          <EraTitle text={title} script={script} play align="left" delay={0.2} className="ip-display" scriptClassName="ip-display-script" />
          {text ? (
            <motion.p className="ip-lede" {...fadeUp(1)}>
              {text}
            </motion.p>
          ) : null}
          <Chips chips={chips} delay={1.2} />
        </div>
        <motion.div
          className="ip-split-media"
          initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0% round 999px 999px 1.5rem 1.5rem)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0% round 999px 999px 1.5rem 1.5rem)" }}
          transition={{ duration: 1.5, ease: EASE_IN_OUT, delay: 0.3 }}
        >
          <MotionMedia src={image} alt={imageAlt} fetchPriority="high" style={reduce ? undefined : { y: imgY, scale: 1.15 }} className="size-full object-cover" />
        </motion.div>
      </div>
    </section>
  );
}

/** Marquee: oversized title with a ticker band of names running underneath. */
function MarqueeIntro({ label, title, script, text, marquee, chips }) {
  return (
    <section className="ip-intro ip-intro-marquee">
      <div className="ip-wrap">
        <motion.p className="ip-label" {...fadeUp(0.2)}>
          {label}
        </motion.p>
        <EraTitle text={title} script={script} play align="left" delay={0.2} className="ip-display ip-display-xl" scriptClassName="ip-display-script" />
        <div className="ip-marquee-intro-foot">
          {text ? (
            <motion.p className="ip-lede" {...fadeUp(1)}>
              {text}
            </motion.p>
          ) : null}
          <Chips chips={chips} delay={1.1} />
        </div>
      </div>
      {marquee ? (
        <motion.div className="ip-intro-ticker" {...fadeUp(1.2)}>
          <Marquee items={marquee} speed={60} />
        </motion.div>
      ) : null}
    </section>
  );
}

const VARIANTS = { arch: ArchIntro, poster: PosterIntro, split: SplitIntro, marquee: MarqueeIntro };

/** Opening section of an inner page. `variant`: arch | poster | split | marquee. */
export default function PageIntro({ variant = "split", ...props }) {
  const Intro = VARIANTS[variant] || SplitIntro;
  return <Intro {...props} />;
}
