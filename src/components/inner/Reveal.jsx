import { motion, useReducedMotion } from "motion/react";
import { rise } from "./motion";

/** Fades and lifts its children in when they scroll into view. */
export default function Reveal({ as = "div", delay = 0, distance = 40, className, style, children }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag className={className} style={style} {...(reduce ? {} : rise(delay, distance))}>
      {children}
    </Tag>
  );
}
