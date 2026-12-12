import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CAPSULES_DATA } from '../../data/capsulesData.js';
import { CapsulesWordmark, PlusIcon } from '../Icons/Icons.jsx';

gsap.registerPlugin(ScrollTrigger);

export function CapsulesShowcase({ onSelectCapsule }) {
  const desktopContainerRef = useRef(null);
  const firstCardRef = useRef(null);
  const marqueeWrapRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const container = desktopContainerRef.current;
      const firstCard = firstCardRef.current;
      const marquee = marqueeWrapRef.current;
      const cards = cardsRef.current.filter(Boolean);
      if (!container || !firstCard || cards.length < 3) return;

      // Initial states for stacked cards
      gsap.set(cards[0], { scale: 0.34, borderRadius: '300px' });
      gsap.set([cards[1], cards[2]], { yPercent: 105, scale: 1 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: '+=4200',
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
        },
      });

      // Phase 1: Scale first capsule from thumbnail pill to full-bleed rounded frame while fading marquee
      tl.to(
        cards[0],
        {
          scale: 1,
          borderRadius: '44px',
          duration: 1.3,
          ease: 'power2.inOut',
        },
        0
      )
        .to(
          marquee,
          {
            opacity: 0.08,
            duration: 1.0,
            ease: 'power1.out',
          },
          0
        )
        // Phase 2: Slide Terrace Capsule over Classic Capsule
        .to(
          cards[0],
          {
            scale: 0.92,
            filter: 'brightness(0.45)',
            duration: 1.2,
            ease: 'power2.inOut',
          },
          1.6
        )
        .to(
          cards[1],
          {
            yPercent: 0,
            duration: 1.2,
            ease: 'power2.inOut',
          },
          1.6
        )
        // Phase 3: Slide Desert Capsule over Terrace Capsule
        .to(
          cards[1],
          {
            scale: 0.92,
            filter: 'brightness(0.45)',
            duration: 1.2,
            ease: 'power2.inOut',
          },
          3.1
        )
        .to(
          cards[2],
          {
            yPercent: 0,
            duration: 1.2,
            ease: 'power2.inOut',
          },
          3.1
        );
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="houses" className="relative">
      {/* Desktop (>= 1024px): Pinned Marquee-to-Fullscreen & Stacking Cards */}
      <div
        ref={desktopContainerRef}
        className="hidden lg:flex relative h-screen w-full items-center justify-center overflow-hidden p-[calc(10/1920*100vw)]"
      >
        {/* Giant Background Marquee */}
        <div
          ref={marqueeWrapRef}
          className="pointer-events-none absolute inset-0 flex items-center overflow-hidden select-none z-0"
          aria-hidden="true"
        >
          <div className="animate-marquee-slow items-center text-white">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div key={idx} className="shrink-0 mr-[calc(50/1920*100vw)]">
                <CapsulesWordmark className="w-[calc(1030/1920*100vw)] h-auto" />
              </div>
            ))}
          </div>
        </div>

        {/* Stacked Full-Bleed Capsule Cards */}
        <div ref={firstCardRef} className="relative w-full h-full z-10">
          {CAPSULES_DATA.map((capsule, idx) => {
            const progressWidth = `${((idx + 1) / CAPSULES_DATA.length) * 100}%`;
            return (
              <article
                key={capsule.id}
                ref={(el) => {
                  cardsRef.current[idx] = el;
                }}
                className="absolute inset-0 w-full h-full rounded-[44px] overflow-hidden bg-darkBrown origin-center will-change-transform shadow-2xl"
                style={{ zIndex: idx + 1 }}
              >
                <img
                  src={capsule.image}
                  alt={capsule.name}
                  className="object-cover object-center absolute inset-0 w-full h-full scale-[1.08]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/15 via-black/10 to-black/65" />

                {/* Center Row: Name + (Scroll) */}
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-[calc(40/1920*100vw)] pr-[calc(96/1920*100vw)] flex items-center justify-between pointer-events-none">
                  <h3 className="text-[calc(72/1920*100vw)] leading-none tracking-[-0.03em] font-normal text-white">
                    {capsule.name}
                  </h3>
                  <span className="text-[calc(14/1920*100vw)] text-white/75 tracking-wide">
                    (Scroll)
                  </span>
                </div>

                {/* Bottom Bar: + Details Button, Description, Progress Bar */}
                <div className="absolute inset-x-0 bottom-0 p-[calc(40/1920*100vw)] flex items-end justify-between gap-[calc(40/1920*100vw)]">
                  <div className="flex items-center gap-[calc(24/1920*100vw)] max-w-[calc(640/1920*100vw)]">
                    <button
                      type="button"
                      onClick={() => onSelectCapsule(capsule)}
                      aria-label={`${capsule.name.replace('®', '')} Details`}
                      data-cursor-text="Details"
                      className="shrink-0 flex items-center justify-center rounded-full bg-white text-darkBrown hover:scale-105 transition-transform duration-300 w-[calc(54/1920*100vw)] h-[calc(54/1920*100vw)]"
                    >
                      <PlusIcon className="w-[calc(20/1920*100vw)] h-[calc(20/1920*100vw)]" />
                    </button>

                    <p className="text-[calc(18/1920*100vw)] leading-[1.35] text-white/95">
                      {capsule.description}
                    </p>
                  </div>

                  {/* Card Progress Bar */}
                  <div className="flex flex-col items-end gap-[calc(8/1920*100vw)]">
                    <span className="text-[calc(12/1920*100vw)] text-white/70 tabular-nums">
                      0{idx + 1} / 0{CAPSULES_DATA.length}
                    </span>
                    <div className="w-[calc(160/1920*100vw)] h-[2px] bg-white/25 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-white transition-all duration-300"
                        style={{ width: progressWidth }}
                      />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Tablet & Mobile (< 1024px): Vertically Stacked Rounded Cards */}
      <div className="lg:hidden flex flex-col gap-5 md:gap-7 px-3 md:px-6 pb-12">
        {CAPSULES_DATA.map((capsule, idx) => (
          <article
            key={capsule.id}
            className="relative w-full h-[74vh] min-h-[460px] max-h-[680px] rounded-[28px] md:rounded-[36px] overflow-hidden bg-darkBrown"
          >
            <picture>
              <source media="(max-width: 767px)" srcSet={capsule.mobileImage} />
              <img
                src={capsule.image}
                alt={capsule.name}
                className="object-cover object-center absolute inset-0 w-full h-full"
              />
            </picture>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/15 via-black/10 to-black/75" />

            {/* Top Counter */}
            <div className="absolute top-5 right-5 z-10 flex items-center gap-1.5">
              <span className="inline-flex items-center justify-center rounded-full border border-white/60 px-2.5 py-0.5 text-[11px] text-white">
                0{idx + 1}
              </span>
              <span className="inline-flex items-center justify-center rounded-full border border-white/25 px-2.5 py-0.5 text-[11px] text-white/60">
                0{CAPSULES_DATA.length}
              </span>
            </div>

            {/* Bottom Content */}
            <div className="absolute inset-x-0 bottom-0 z-10 p-5 md:p-8 flex flex-col gap-4">
              <h3 className="text-[32px] md:text-[46px] leading-none tracking-[-0.025em] font-normal text-white">
                {capsule.name}
              </h3>

              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => onSelectCapsule(capsule)}
                  aria-label={`${capsule.name.replace('®', '')} Details`}
                  className="shrink-0 flex items-center justify-center rounded-full bg-white text-darkBrown w-10 h-10 md:w-12 md:h-12 active:scale-95 transition-transform"
                >
                  <PlusIcon className="w-4 h-4 md:w-5 md:h-5" />
                </button>
                <p className="text-xs sm:text-sm md:text-base leading-snug text-white/90">
                  {capsule.description}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
