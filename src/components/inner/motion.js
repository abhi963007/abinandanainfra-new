// Shared easing + reveal presets for the inner pages (match the home page feel).
export const EASE = [0.25, 1, 0.5, 1];
export const EASE_IN_OUT = [0.75, 0, 0.25, 1];

/** Props for a rise-and-fade reveal when the element scrolls into view. */
export const rise = (delay = 0, distance = 40) => ({
  initial: { opacity: 0, y: distance },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 1, ease: EASE, delay },
});

/** Props for a left-to-right clip wipe reveal. */
export const wipe = (delay = 0) => ({
  initial: { clipPath: "inset(0% 100% 0% 0%)" },
  whileInView: { clipPath: "inset(0% 0% 0% 0%)" },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 1.3, ease: EASE_IN_OUT, delay },
});
