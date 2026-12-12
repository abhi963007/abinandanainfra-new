import { ACTIVITIES_DATA, DIFFICULTY_LEVELS } from '../../data/capsulesData.js';

export function ActivitiesSection() {
  return (
    <section
      id="discover"
      className="relative px-4 md:px-6 lg:px-[calc(30/1920*100vw)] pt-14 md:pt-20 lg:pt-[calc(140/1920*100vw)] pb-12 md:pb-20 lg:pb-[calc(120/1920*100vw)]"
    >
      <p className="text-[11px] md:text-xs lg:text-[calc(14/1920*100vw)] text-white/80 mb-3 lg:mb-[calc(16/1920*100vw)]">
        Ready for an adventure?
      </p>

      <h2 className="text-[40px] sm:text-[58px] md:text-[80px] lg:text-[calc(154/1920*100vw)] leading-[0.95] tracking-[-0.03em] font-normal text-white max-w-full lg:max-w-[calc(1320/1920*100vw)]">
        Discover the
        <br />
        desert activities
      </h2>

      {/* 2-Column Intro: Difficulty Bars + Paragraph */}
      <div className="mt-10 md:mt-14 lg:mt-[calc(80/1920*100vw)] grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-[calc(80/1920*100vw)] items-start">
        <div className="flex flex-col gap-5 lg:gap-[calc(22/1920*100vw)] max-w-full lg:max-w-[calc(520/1920*100vw)]">
          <p className="text-xs md:text-sm lg:text-[calc(15/1920*100vw)] text-white/90">
            Offered Capsules® activities have different levels of difficulty:
          </p>

          <div className="flex flex-col gap-4 lg:gap-[calc(16/1920*100vw)]">
            {DIFFICULTY_LEVELS.map((lvl) => (
              <div key={lvl.label} className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-xs lg:text-[calc(14/1920*100vw)]">
                  <span className="text-white">{lvl.label}</span>
                  <span className="text-lightBrown">{lvl.duration}</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5 h-[3px]">
                  {[1, 2, 3].map((step) => (
                    <div
                      key={step}
                      className={`rounded-full ${
                        step <= lvl.bars ? 'bg-white' : 'bg-white/20'
                      }`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-base sm:text-lg md:text-xl lg:text-[calc(30/1920*100vw)] leading-[1.25] tracking-[-0.015em] text-lightBrown max-w-full lg:max-w-[calc(760/1920*100vw)]">
          We want to make sure your stay is exciting and enjoyable. That’s why we offer a variety of
          activities with different levels of engagement. Whether you seek thrills or tranquility,
          there’s something for everyone to make your desert stay truly memorable.
        </p>
      </div>

      {/* Activity Cards: Horizontal Scroll on Mobile, Stacked Rounded Cards on Tablet/Desktop */}
      <div className="mt-10 md:mt-16 lg:mt-[calc(90/1920*100vw)] flex md:flex-col gap-3 md:gap-6 lg:gap-[calc(20/1920*100vw)] overflow-x-auto md:overflow-visible scrollbar-hide snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0">
        {ACTIVITIES_DATA.map((act) => (
          <article
            key={act.index}
            className="relative shrink-0 w-[82vw] sm:w-[70vw] md:w-full h-[68vh] min-h-[440px] md:h-[75vh] lg:h-[calc(860/1920*100vw)] rounded-[28px] md:rounded-[36px] lg:rounded-[calc(44/1920*100vw)] overflow-hidden bg-darkBrown snap-center"
          >
            <img
              src={act.image}
              alt={act.alt}
              className="object-cover object-center absolute inset-0 w-full h-full"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/70" />

            {/* Top Row: Title + Difficulty Pill */}
            <div className="relative z-10 flex items-start justify-between gap-4 p-5 md:p-8 lg:p-[calc(40/1920*100vw)]">
              <h3 className="text-[28px] sm:text-[34px] md:text-[44px] lg:text-[calc(64/1920*100vw)] leading-[1.04] tracking-[-0.025em] font-normal text-white">
                {act.titleLines.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </h3>

              <span className="shrink-0 inline-flex items-center rounded-full border border-white/60 bg-black/25 backdrop-blur-sm px-3.5 py-1 lg:px-[calc(18/1920*100vw)] lg:py-[calc(7/1920*100vw)] text-xs lg:text-[calc(14/1920*100vw)] text-white">
                {act.difficulty}
              </span>
            </div>

            {/* Bottom Row: Description + 01/03 Pills */}
            <div className="absolute inset-x-0 bottom-0 z-10 p-5 md:p-8 lg:p-[calc(40/1920*100vw)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <p className="text-xs sm:text-sm md:text-base lg:text-[calc(18/1920*100vw)] leading-[1.35] text-white/95 max-w-[290px] sm:max-w-[380px] lg:max-w-[calc(460/1920*100vw)]">
                {act.description}
              </p>

              <div className="flex items-center gap-1.5 self-end">
                <span className="inline-flex items-center justify-center rounded-full border border-white/80 text-white text-xs lg:text-[calc(13/1920*100vw)] px-3 py-1 lg:px-[calc(14/1920*100vw)] lg:py-[calc(6/1920*100vw)] tabular-nums">
                  {act.index}
                </span>
                <span className="inline-flex items-center justify-center rounded-full border border-white/30 text-white/60 text-xs lg:text-[calc(13/1920*100vw)] px-3 py-1 lg:px-[calc(14/1920*100vw)] lg:py-[calc(6/1920*100vw)] tabular-nums">
                  {act.total}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
