import { useId, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  useTransform,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";
import { useMenuDialog } from "../../hooks/useMenuDialog";
import MenuPanel from "./MenuPanel";
import PillNav from "./PillNav";
const Navbar = ({
  brand = `Villa Solenne`,
  navItems = [],
  cta = {
    text: `Book a stay`,
    href: `#contact`,
  },
  menuText = `Menu`,
  closeText = `Close`,
  delay = 2.2,
  pillNav = true, // centred link bar at the top (turned off on the home page)
}) => {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);
  const ringPathId = useId();
  const { scrollY, scrollYProgress } = useScroll();
  // near the top the centred pill nav is shown; once scrolled, Enquire + menu take over
  const [atTop, setAtTop] = useState(true);
  useMotionValueEvent(scrollY, "change", (y) => setAtTop(y < 120));
  const progressLabel = useTransform(scrollYProgress, (e) =>
    String(Math.round(e * 100)).padStart(2, `0`),
  );
  useMenuDialog(open, panelRef, () => setOpen(false));
  const ringText = `${brand} · ${brand} · `;
  return (
    <>
      <motion.nav
        aria-label="Main"
        initial={
          reduceMotion || !delay
            ? false
            : {
                opacity: 0,
              }
        }
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 0.8,
          delay,
        }}
        className="ab-nav pointer-events-none fixed inset-0 z-50 text-white mix-blend-difference"
      >
        <a
          href="/"
          aria-label={brand}
          className="pointer-events-auto absolute left-[var(--gutter)] top-[clamp(1rem,3vh,1.75rem)] block size-[4.5rem]"
        >
          <svg
            viewBox="0 0 100 100"
            fill="none"
            className="absolute inset-0 size-full animate-[spin_30s_linear_infinite] motion-reduce:animate-none"
          >
            <defs>
              <path
                id={ringPathId}
                d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0"
              />
            </defs>
            <text
              fill="currentColor"
              className="text-[length:var(--text-label)] uppercase tracking-[0.3em]"
            >
              <textPath href={`#${ringPathId}`} textLength="236">
                {ringText}
              </textPath>
            </text>
          </svg>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1}
            className="absolute left-1/2 top-1/2 size-[1.25rem] -translate-x-1/2 -translate-y-1/2"
          >
            {[0, 45, 90, 135].map((e) => (
              <path d="M12 1 V23" transform={`rotate(${e} 12 12)`} key={e} />
            ))}
            <circle cx="12" cy="12" r="3.2" />
          </svg>
        </a>
        <div
          data-top={pillNav && atTop && navItems.length > 0 ? "true" : undefined}
          className="ab-nav-actions pointer-events-auto absolute right-[var(--gutter)] top-[clamp(1rem,3vh,1.75rem)] flex h-[4.5rem] items-center gap-[0.75rem]"
        >
          {cta && (
            <a
              href={cta.href}
              className="flex h-[2.75rem] items-center whitespace-nowrap rounded-full border border-current px-[1.25rem] text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] transition-opacity duration-300 hover:opacity-70"
            >
              {cta.text}
            </a>
          )}
          {navItems.length > 0 && (
            <button
              type="button"
              aria-expanded={open}
              aria-label={open ? closeText : menuText}
              onClick={() => setOpen((e) => !e)}
              className="flex size-[2.75rem] flex-col items-center justify-center gap-[0.3rem] rounded-full border border-current"
            >
              <div aria-hidden="true" className="h-px w-[1rem] bg-current" />
              <div aria-hidden="true" className="h-px w-[1rem] bg-current" />
            </button>
          )}
        </div>
        <div className="absolute left-[calc(var(--gutter)+2.25rem)] top-1/2 hidden -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-[0.75rem] lg:flex">
          <div className="relative h-[8rem] w-px bg-current/25">
            <motion.div
              style={{
                scaleY: scrollYProgress,
              }}
              className="absolute inset-0 origin-top bg-current"
            />
          </div>
          <motion.p
            aria-hidden="true"
            className="text-[length:var(--text-label)] tabular-nums tracking-[0.1em]"
          >
            {progressLabel}
          </motion.p>
        </div>
      </motion.nav>
      {pillNav && navItems.length > 0 && <PillNav items={navItems} hidden={!atTop || open} delay={delay} reduceMotion={reduceMotion} />}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={menuText}
            initial={
              reduceMotion
                ? {
                    opacity: 0,
                  }
                : {
                    clipPath: `inset(0% 0% 100% 0% round 0 0 50vw 50vw)`,
                  }
            }
            animate={
              reduceMotion
                ? {
                    opacity: 1,
                  }
                : {
                    clipPath: `inset(0% 0% 0% 0% round 0 0 0vw 0vw)`,
                  }
            }
            exit={
              reduceMotion
                ? {
                    opacity: 0,
                  }
                : {
                    clipPath: `inset(0% 0% 100% 0% round 0 0 50vw 50vw)`,
                  }
            }
            transition={{
              duration: 0.8,
              ease: [0.75, 0, 0.25, 1],
            }}
            className="ab-menu fixed inset-0 z-[70] bg-deep text-deep-foreground"
            key={`panel`}
          >
            <MenuPanel
              items={navItems}
              cta={cta}
              close={() => setOpen(false)}
              closeLabel={closeText}
              reduce={reduceMotion}
              brand={brand}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
export default Navbar;
