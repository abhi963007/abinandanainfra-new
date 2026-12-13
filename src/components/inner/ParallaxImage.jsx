import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { MotionMedia } from "../kit/Media";

/** Image in a rounded frame that drifts and un-zooms as it scrolls by. */
export default function ParallaxImage({ src, alt = "", className = "", strength = 12, shape = "round" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.25, 1.12, 1.2]);
  return (
    <div ref={ref} className={`ip-parallax ip-parallax-${shape} ${className}`}>
      <MotionMedia
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={reduce ? undefined : { y, scale }}
        className="ip-parallax-img"
      />
    </div>
  );
}
