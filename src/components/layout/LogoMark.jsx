import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const EASE_DRAW = [0.65, 0, 0.35, 1];
const EASE_OUT = [0.25, 1, 0.5, 1];

// Abinandana mark (as in the favicon), traced as two round-capped strokes + the triangle.
const OUTER = "M421.5 421.5 V229 A192.5 192.5 0 1 0 328.1 394";
const INNER = "M321.9 206.7 A95.5 95.5 0 1 0 266.3 316.9";
const TRIANGLE = "M226 187 L260 248 L192 248 Z";

/**
 * Animated Abinandana logo mark in currentColor.
 * Draws itself in on load, the triangle settles in and then floats gently,
 * and hovering replays the draw.
 */
export default function LogoMark({ className, delay = 0 }) {
  const reduce = useReducedMotion();
  const [run, setRun] = useState(0);
  const replay = () => setRun((r) => r + 1);
  const first = run === 0;
  const d = first ? delay : 0;

  if (reduce) {
    return (
      <svg viewBox="0 0 458 458" fill="none" aria-hidden="true" className={className}>
        <g stroke="currentColor" strokeWidth={73} strokeLinecap="round">
          <path d={OUTER} />
          <path d={INNER} />
        </g>
        <path d={TRIANGLE} fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 458 458"
      fill="none"
      aria-hidden="true"
      className={className}
      onMouseEnter={replay}
      style={{ overflow: "visible" }}
    >
      <g key={run} stroke="currentColor" strokeWidth={73} strokeLinecap="round">
        <motion.path
          d={OUTER}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            pathLength: { duration: first ? 1.5 : 0.9, ease: EASE_DRAW, delay: d },
            opacity: { duration: 0.01, delay: d },
          }}
        />
        <motion.path
          d={INNER}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            pathLength: {
              duration: first ? 1.15 : 0.75,
              ease: EASE_DRAW,
              delay: d + (first ? 0.4 : 0.15),
            },
            opacity: { duration: 0.01, delay: d + (first ? 0.4 : 0.15) },
          }}
        />
      </g>
      {/* the triangle ("sunshine") pops in, then rises and settles in a slow loop */}
      <motion.g
        key={`t${run}`}
        initial={{ opacity: 0, scale: 0.2, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE_OUT, delay: d + (first ? 1.25 : 0.6) }}
        style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
      >
        <motion.path
          d={TRIANGLE}
          fill="currentColor"
          animate={{ y: [0, -14, 0] }}
          transition={{
            duration: 3.2,
            ease: "easeInOut",
            repeat: Infinity,
            repeatDelay: 1.6,
            delay: d + 2.2,
          }}
        />
      </motion.g>
    </svg>
  );
}
