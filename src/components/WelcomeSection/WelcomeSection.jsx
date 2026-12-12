import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const WELCOME_STATEMENT =
  'Welcome to a world of wild California desert with Capsules®, where you will discover exquisite nature observing it from capsule houses, nestled in the one of the most breathtaking destination on the United States.';

export function WelcomeSection({ scrollerRef }) {
  const sectionRef = useRef(null);
  const clipTextRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    const clipEl = clipTextRef.current;
    if (!el || !clipEl) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        clipEl,
        { clipPath: 'inset(0% 0% 100% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            scroller: scrollerRef?.current || undefined,
            start: 'top 78%',
            end: 'center 35%',
            scrub: 0.4,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [scrollerRef]);

  return (
    <section
      id="welcome"
      ref={sectionRef}
      className="relative px-4 md:px-6 lg:px-[calc(30/1920*100vw)] pt-6 md:pt-12 lg:pt-[calc(60/1920*100vw)] pb-16 md:pb-24 lg:pb-[calc(120/1920*100vw)]"
    >
      {/* Layered Scroll-Reveal Statement */}
      <div className="relative max-w-full lg:max-w-[calc(1540/1920*100vw)]">
        <p className="text-[26px] sm:text-[34px] md:text-[46px] lg:text-[calc(86/1920*100vw)] leading-[1.08] tracking-[-0.025em] font-normal text-white/20 select-none">
          {WELCOME_STATEMENT}
        </p>
        <p
          ref={clipTextRef}
          aria-hidden="true"
          className="clip-text-welcome text-[26px] sm:text-[34px] md:text-[46px] lg:text-[calc(86/1920*100vw)] leading-[1.08] tracking-[-0.025em] font-normal"
        >
          {WELCOME_STATEMENT}
        </p>
      </div>

      {/* 2-Column Row: Dual Pill Images + Muted Subcopy */}
      <div className="mt-10 md:mt-16 lg:mt-[calc(110/1920*100vw)] grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 lg:gap-[calc(60/1920*100vw)] items-center">
        <div className="flex items-center gap-2 md:gap-3 lg:gap-[calc(12/1920*100vw)]">
          <div className="relative w-[130px] h-[84px] sm:w-[160px] sm:h-[104px] md:w-[140px] md:h-[90px] lg:w-[calc(230/1920*100vw)] lg:h-[calc(146/1920*100vw)] rounded-full overflow-hidden bg-darkBrown">
            <img
              src="/images/welcome-1.png"
              alt="Welcome Image 1"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          </div>
          <div className="relative w-[130px] h-[84px] sm:w-[160px] sm:h-[104px] md:w-[140px] md:h-[90px] lg:w-[calc(230/1920*100vw)] lg:h-[calc(146/1920*100vw)] rounded-full overflow-hidden bg-darkBrown">
            <img
              src="/images/welcome-2.png"
              alt="Welcome Image 2"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          </div>
        </div>

        <p className="text-base sm:text-lg md:text-xl lg:text-[calc(34/1920*100vw)] leading-[1.22] tracking-[-0.015em] text-lightBrown max-w-full lg:max-w-[calc(700/1920*100vw)]">
          A place where you can be with yourself and your loved ones.
          <br />
          A place where you can experience unforgettable desert things.
        </p>
      </div>
    </section>
  );
}
