import { useState } from 'react';
import { REVIEWS_DATA } from '../../data/capsulesData.js';
import { ArrowLeftIcon, ArrowRightIcon } from '../Icons/Icons.jsx';

export function ReviewsSection() {
  const [index, setIndex] = useState(0);

  const handlePrev = () => {
    setIndex((prev) => (prev === 0 ? REVIEWS_DATA.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIndex((prev) => (prev === REVIEWS_DATA.length - 1 ? 0 : prev + 1));
  };

  const activeReview = REVIEWS_DATA[index];
  const progressPct = ((index + 1) / REVIEWS_DATA.length) * 100;

  return (
    <section
      id="reviews"
      className="relative w-full px-4 md:px-6 lg:px-[calc(30/1920*100vw)] py-14 md:py-20 lg:py-[calc(120/1920*100vw)]"
    >
      <p className="text-[11px] md:text-xs lg:text-[calc(14/1920*100vw)] text-white/80 mb-6 lg:mb-[calc(40/1920*100vw)]">
        Do people like us?
      </p>

      {/* Quote */}
      <blockquote
        key={activeReview.id}
        className="animate-fade-slide text-[26px] sm:text-[36px] md:text-[44px] lg:text-[calc(64/1920*100vw)] leading-[1.12] tracking-[-0.025em] font-normal text-white max-w-full lg:max-w-[calc(1460/1920*100vw)] min-h-[150px] md:min-h-[180px] lg:min-h-[calc(230/1920*100vw)] pr-12 md:pr-16 lg:pr-[calc(80/1920*100vw)]"
      >
        “{activeReview.quote}”
      </blockquote>

      {/* Author + Slider Controls */}
      <div className="mt-8 md:mt-12 lg:mt-[calc(64/1920*100vw)] pr-14 md:pr-20 lg:pr-[calc(96/1920*100vw)] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4 lg:gap-[calc(18/1920*100vw)]">
          <div className="relative w-12 h-12 md:w-14 md:h-14 lg:w-[calc(64/1920*100vw)] lg:h-[calc(64/1920*100vw)] rounded-full overflow-hidden bg-darkBrown shrink-0">
            <img
              src={activeReview.avatar}
              alt={activeReview.alt}
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div>
            <p className="text-sm md:text-base lg:text-[calc(18/1920*100vw)] text-white font-normal">
              {activeReview.author}
            </p>
            <p className="text-xs md:text-sm lg:text-[calc(15/1920*100vw)] text-lightBrown">
              {activeReview.location}
            </p>
          </div>
        </div>

        {/* Navigation Arrows & Progress Bar */}
        <div className="flex items-center gap-4 lg:gap-[calc(20/1920*100vw)]">
          <div className="w-24 md:w-32 lg:w-[calc(160/1920*100vw)] h-[2px] bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-white transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="flex items-center gap-2 lg:gap-[calc(10/1920*100vw)]">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Reviews Left"
              className="flex items-center justify-center rounded-full border border-lightBrown/50 text-white hover:bg-white hover:text-black hover:border-white transition-colors w-10 h-10 md:w-12 md:h-12 lg:w-[calc(52/1920*100vw)] lg:h-[calc(52/1920*100vw)]"
            >
              <ArrowLeftIcon className="w-4 h-4 lg:w-[calc(18/1920*100vw)] lg:h-[calc(18/1920*100vw)]" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Reviews Right"
              className="flex items-center justify-center rounded-full border border-lightBrown/50 text-white hover:bg-white hover:text-black hover:border-white transition-colors w-10 h-10 md:w-12 md:h-12 lg:w-[calc(52/1920*100vw)] lg:h-[calc(52/1920*100vw)]"
            >
              <ArrowRightIcon className="w-4 h-4 lg:w-[calc(18/1920*100vw)] lg:h-[calc(18/1920*100vw)]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
