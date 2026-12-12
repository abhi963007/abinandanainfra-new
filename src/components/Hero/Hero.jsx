import { useEffect, useState } from 'react';
import { CapsulesWordmark, DiagonalArrowIcon } from '../Icons/Icons.jsx';

export function Hero({ onOpenReservation, preloaderDone }) {
  const [maskExpanded, setMaskExpanded] = useState(false);

  useEffect(() => {
    if (preloaderDone) {
      const t = setTimeout(() => setMaskExpanded(true), 50);
      return () => clearTimeout(t);
    }
  }, [preloaderDone]);

  return (
    <section
      id="hero"
      className="relative h-[100svh] w-full p-1 md:p-2 lg:p-[calc(10/1920*100vw)] mb-16 md:mb-24 lg:mb-[calc(120/1920*100vw)]"
    >
      <div
        className="relative w-full h-full rounded-[24px] md:rounded-[34px] lg:rounded-[calc(44/1920*100vw)] overflow-hidden bg-darkBrown preloader-mask"
        style={{
          '--mask-height': maskExpanded ? '260vmax' : '16vmax',
        }}
      >
        {/* Background Desert Capsule Photo */}
        <img
          src="/images/cap1.png"
          alt="Capsules Hero"
          className="object-cover object-center absolute inset-0 w-full h-full scale-[1.12] md:scale-[1.15] lg:scale-[1.2] transition-transform duration-[1400ms] ease-out"
        />

        {/* Smoke Blend Overlay Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="pointer-events-none absolute inset-0 object-cover object-center h-full w-full opacity-60 mix-blend-hard-light scale-[1.45] lg:scale-[1.75] hide-in-safari"
        >
          <source src="/video/smoke_final.mp4" type="video/mp4" />
        </video>

        {/* Subtle Dark Gradient Scrim for Contrast */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/55" />

        {/* Top Bar Inside Hero */}
        <div className="relative z-20 flex items-start justify-between p-4 md:p-6 lg:p-[calc(30/1920*100vw)]">
          <div className="w-[64vw] sm:w-[340px] md:w-[440px] lg:w-[calc(1030/1920*100vw)] text-white">
            <CapsulesWordmark className="w-full h-auto" />
          </div>

          {/* Mobile & Tablet Inline Hero Reserve Pill */}
          <button
            type="button"
            onClick={onOpenReservation}
            aria-label="Reserve Reserve"
            className="lg:hidden inline-flex items-center justify-between bg-white text-black rounded-full capsule-pill-btn pl-3 pr-1 py-1 gap-2 md:pl-4 md:gap-3 shrink-0"
          >
            <span className="text-[11px] md:text-xs font-medium whitespace-nowrap">
              Reserve
            </span>
            <span className="pill-icon-circle flex items-center justify-center rounded-full bg-black text-white w-6 h-6 md:w-8 md:h-8">
              <DiagonalArrowIcon className="w-3 h-3 md:w-3.5 md:h-3.5" />
            </span>
          </button>
        </div>

        {/* Bottom Hero Copy */}
        <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-4 p-4 pb-16 sm:pb-6 md:p-8 lg:p-[calc(30/1920*100vw)]">
          <h1 className="text-[28px] sm:text-[34px] md:text-[38px] lg:text-[calc(54/1920*100vw)] leading-[1.06] tracking-[-0.02em] font-normal text-white max-w-[280px] sm:max-w-[360px] lg:max-w-[calc(540/1920*100vw)]">
            Closer to
            <br />
            Nature—Closer
            <br />
            to Yourself
          </h1>

          <p className="text-[11px] sm:text-xs md:text-sm lg:text-[calc(16/1920*100vw)] leading-[1.35] text-white/90 max-w-[210px] sm:max-w-[260px] lg:max-w-[calc(340/1920*100vw)] text-right self-end">
            Spend unforgettable and remarkable time
            <br />
            in the Californian desert with—Capsules.
          </p>
        </div>
      </div>
    </section>
  );
}
