import { CHOOSE_PILLS } from '../../data/capsulesData.js';

export function ChooseSection() {
  return (
    <section
      id="choose"
      className="relative px-4 md:px-6 lg:px-[calc(30/1920*100vw)] pt-12 md:pt-16 lg:pt-[calc(70/1920*100vw)] mt-12 md:mt-24 lg:mt-[calc(140/1920*100vw)] pb-12 md:pb-20 lg:pb-[calc(100/1920*100vw)]"
    >
      <p className="text-[11px] md:text-xs lg:text-[calc(14/1920*100vw)] tracking-[-0.01em] text-white/80 mb-3 lg:mb-[calc(16/1920*100vw)]">
        Discover available Capsules®
      </p>

      <h2 className="text-[44px] sm:text-[64px] md:text-[84px] lg:text-[calc(168/1920*100vw)] leading-[0.94] tracking-[-0.03em] font-normal text-white max-w-full lg:max-w-[calc(1280/1920*100vw)]">
        Choose the one
        <br />
        you like best
      </h2>

      <div className="mt-8 md:mt-12 lg:mt-[calc(70/1920*100vw)] grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 lg:gap-[calc(80/1920*100vw)] items-start">
        <p className="text-base sm:text-lg md:text-xl lg:text-[calc(32/1920*100vw)] leading-[1.24] tracking-[-0.015em] text-lightBrown max-w-full lg:max-w-[calc(740/1920*100vw)]">
          You can choose one of three premium capsule houses in our offer. Each of our capsules
          provides the highest quality and meets the standards adjusted to your needs. Choose the
          one you like.
        </p>

        <div className="flex flex-col gap-4 lg:gap-[calc(18/1920*100vw)]">
          <p className="text-[11px] md:text-xs lg:text-[calc(14/1920*100vw)] leading-snug text-white/90 max-w-[230px] lg:max-w-[calc(260/1920*100vw)]">
            All Capsules® houses—has built based on the same rules:
          </p>

          <div className="flex flex-wrap gap-2 lg:gap-[calc(8/1920*100vw)]">
            {CHOOSE_PILLS.map((pill, idx) => {
              const isHighlighted = idx % 2 === 1;
              return (
                <span
                  key={pill}
                  className={`inline-flex items-center rounded-full border px-4 py-1.5 md:px-5 md:py-2 lg:px-[calc(26/1920*100vw)] lg:py-[calc(12/1920*100vw)] text-sm sm:text-base md:text-lg lg:text-[calc(30/1920*100vw)] leading-none tracking-[-0.01em] transition-colors duration-300 ${
                    isHighlighted
                      ? 'border-white text-white'
                      : 'border-lightBrown/55 text-lightBrown'
                  }`}
                >
                  {pill}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
