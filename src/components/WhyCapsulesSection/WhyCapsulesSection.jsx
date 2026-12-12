import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WHY_CAPSULES_FEATURES } from '../../data/capsulesData.js';

gsap.registerPlugin(ScrollTrigger);

export function WhyCapsulesSection() {
  const desktopSectionRef = useRef(null);
  const imgWrappersRef = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const container = desktopSectionRef.current;
      const imgs = imgWrappersRef.current.filter(Boolean);
      if (!container || imgs.length < 3) return;

      gsap.set(imgs[0], { clipPath: 'inset(0% 0% 0% 0%)' });
      gsap.set([imgs[1], imgs[2]], { clipPath: 'inset(100% 0% 0% 0%)' });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: '+=2400',
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            if (p < 0.34) setActiveIndex(0);
            else if (p < 0.68) setActiveIndex(1);
            else setActiveIndex(2);
          },
        },
      });

      tl.to(
        imgs[1],
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power2.inOut' },
        0.35
      ).to(
        imgs[2],
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power2.inOut' },
        1.5
      );
    });

    return () => mm.revert();
  }, []);

  const currentFeature = WHY_CAPSULES_FEATURES[activeIndex];

  return (
    <section id="why-capsules" className="relative pt-10 md:pt-14 lg:pt-[calc(80/1920*100vw)]">
      {/* Eyebrow + Giant Marquee */}
      <div className="px-4 md:px-6 lg:px-[calc(30/1920*100vw)]">
        <p className="text-[11px] md:text-xs lg:text-[calc(14/1920*100vw)] leading-snug text-white/80 max-w-[230px] lg:max-w-[calc(260/1920*100vw)]">
          Want to learn more about
          <br />
          the benefits of—Capsules®?
        </p>
      </div>

      <div className="relative overflow-hidden py-4 md:py-6 lg:py-[calc(24/1920*100vw)] select-none">
        <div className="animate-marquee-slow items-center whitespace-nowrap">
          {Array.from({ length: 8 }).map((_, idx) => (
            <span
              key={idx}
              className="text-[64px] sm:text-[90px] md:text-[120px] lg:text-[calc(210/1920*100vw)] leading-[0.92] tracking-[-0.03em] font-normal text-white mr-8 lg:mr-[calc(60/1920*100vw)]"
            >
              Why Capsules®?*
            </span>
          ))}
        </div>
      </div>

      {/* Desktop (>= 1024px): Pinned 50/50 Split Panel with Clip-Path Image Wipes */}
      <div
        ref={desktopSectionRef}
        className="hidden lg:flex h-screen w-full p-[calc(10/1920*100vw)] items-stretch"
      >
        <div className="grid grid-cols-2 w-full h-full gap-[calc(8/1920*100vw)]">
          {/* Left #2a2725 Info Panel */}
          <div className="relative rounded-[40px] bg-darkBrown p-[calc(34/1920*100vw)] pt-[calc(96/1920*100vw)] flex flex-col justify-between overflow-hidden">
            <div className="relative min-h-[calc(260/1920*100vw)]">
              {WHY_CAPSULES_FEATURES.map((feat, idx) => (
                <h3
                  key={feat.index}
                  className={`text-[calc(52/1920*100vw)] leading-[1.06] tracking-[-0.025em] font-normal text-lightBrown transition-all duration-500 ${
                    idx === activeIndex
                      ? 'opacity-100 translate-y-0 relative'
                      : 'opacity-0 translate-y-3 absolute inset-0 pointer-events-none'
                  }`}
                >
                  {feat.titleLines.map((line, lIdx) => (
                    <span key={lIdx} className="block">
                      {line}
                    </span>
                  ))}
                </h3>
              ))}
            </div>

            <div className="flex items-end justify-between gap-[calc(30/1920*100vw)]">
              {/* Circular Index Pills */}
              <div className="flex items-center gap-[calc(8/1920*100vw)]">
                <span className="inline-flex items-center justify-center rounded-full border border-white/80 text-white text-[calc(13/1920*100vw)] w-[calc(44/1920*100vw)] h-[calc(36/1920*100vw)] tabular-nums">
                  {currentFeature.index}
                </span>
                <span className="inline-flex items-center justify-center rounded-full border border-white/20 text-lightBrown/60 text-[calc(13/1920*100vw)] w-[calc(44/1920*100vw)] h-[calc(36/1920*100vw)] tabular-nums">
                  {currentFeature.total}
                </span>
              </div>

              <p className="text-[calc(16/1920*100vw)] leading-[1.35] text-white/95 max-w-[calc(430/1920*100vw)] transition-opacity duration-300">
                {currentFeature.description}
              </p>
            </div>
          </div>

          {/* Right Photo Panel with Clip-Path Transitions */}
          <div className="relative rounded-[40px] overflow-hidden bg-darkBrown">
            {WHY_CAPSULES_FEATURES.map((feat, idx) => (
              <div
                key={feat.index}
                ref={(el) => {
                  imgWrappersRef.current[idx] = el;
                }}
                className="absolute inset-0 w-full h-full will-change-[clip-path]"
                style={{ zIndex: idx + 1 }}
              >
                <img
                  src={feat.image}
                  alt={feat.alt}
                  className="w-full h-full object-cover object-center scale-[1.06]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tablet & Mobile (< 1024px): Stacked 2-Panel Feature Cards */}
      <div className="lg:hidden px-3 md:px-6 flex flex-col gap-5 md:gap-6 pb-12">
        {WHY_CAPSULES_FEATURES.map((feat) => (
          <div
            key={feat.index}
            className="grid grid-cols-1 md:grid-cols-2 rounded-[28px] md:rounded-[34px] overflow-hidden bg-darkBrown"
          >
            <div className="p-6 md:p-8 flex flex-col justify-between gap-8">
              <h3 className="text-[28px] sm:text-[32px] md:text-[34px] leading-[1.08] tracking-[-0.025em] font-normal text-lightBrown">
                {feat.titleLines.join(' ')}
              </h3>

              <div className="flex items-end justify-between gap-4">
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="inline-flex items-center justify-center rounded-full border border-white/80 text-white text-xs px-3 py-1 tabular-nums">
                    {feat.index}
                  </span>
                  <span className="inline-flex items-center justify-center rounded-full border border-white/20 text-lightBrown/60 text-xs px-3 py-1 tabular-nums">
                    {feat.total}
                  </span>
                </div>
                <p className="text-xs sm:text-sm leading-snug text-white/90 text-right max-w-[260px]">
                  {feat.description}
                </p>
              </div>
            </div>

            <div className="relative h-[280px] sm:h-[340px] md:h-auto md:min-h-[380px]">
              <img
                src={feat.image}
                alt={feat.alt}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
