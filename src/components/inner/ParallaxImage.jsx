import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { MotionMedia } from "../kit/Media";
import { EASE_IN_OUT } from "./motion";

/** Image in a rounded/arch frame that wipes open on view and drifts + un-zooms on scroll. */
export default function ParallaxImage({ src, alt = "", className = "", strength = 12, shape = "round" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.24, 1.1, 1.18]);
  const closedClip =
    shape === "arch"
      ? "inset(100% 0% 0% 0% round 999px 999px 1.5rem 1.5rem)"
      : "inset(100% 0% 0% 0% round 1.75rem)";
  const openClip =
    shape === "arch"
      ? "inset(0% 0% 0% 0% round 999px 999px 1.5rem 1.5rem)"
      : "inset(0% 0% 0% 0% round 1.75rem)";

  return (
    <motion.div
      ref={ref}
      className={`ip-parallax ip-parallax-${shape} ${className}`}
      initial={reduce ? false : { clipPath: closedClip }}
      whileInView={{ clipPath: openClip }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.25, ease: EASE_IN_OUT }}
    >
      <MotionMedia
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={reduce ? undefined : { y, scale }}
        className="ip-parallax-img"
      />
    </motion.div>
  );
}
