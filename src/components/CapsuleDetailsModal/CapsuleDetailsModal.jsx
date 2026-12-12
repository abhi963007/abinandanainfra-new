import { useEffect } from 'react';
import { PlusIcon } from '../Icons/Icons.jsx';

export function CapsuleDetailsModal({ capsule, onClose, onReserve }) {
  useEffect(() => {
    if (!capsule) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [capsule, onClose]);

  if (!capsule) return null;

  return (
    <div
      className="fixed inset-0 z-[130] flex items-end md:items-center justify-start bg-black/60 backdrop-blur-[2px] p-2.5 md:p-6 lg:p-[calc(30/1920*100vw)]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Details (${capsule.name})`}
    >
      <div
        className="animate-fade-slide relative w-full md:max-w-[460px] lg:max-w-[calc(520/1920*100vw)] max-h-[90vh] overflow-y-auto scrollbar-hide rounded-[26px] md:rounded-[34px] lg:rounded-[calc(36/1920*100vw)] bg-darkBrown text-white p-5 md:p-7 lg:p-[calc(32/1920*100vw)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Row */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-base md:text-lg lg:text-[calc(20/1920*100vw)] leading-tight text-white">
              Details
            </p>
            <p className="text-sm md:text-base lg:text-[calc(16/1920*100vw)] text-lightBrown">
              ({capsule.name})
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Capsule Details"
            className="flex items-center justify-center rounded-full border border-white/25 text-white hover:bg-white hover:text-black transition-colors w-9 h-9 lg:w-[calc(40/1920*100vw)] lg:h-[calc(40/1920*100vw)] shrink-0"
          >
            <PlusIcon className="w-4 h-4 lg:w-[calc(18/1920*100vw)] lg:h-[calc(18/1920*100vw)] rotate-45" />
          </button>
        </div>

        {/* Thumbnail */}
        <div className="mt-4 lg:mt-[calc(20/1920*100vw)] relative h-[150px] sm:h-[180px] lg:h-[calc(200/1920*100vw)] w-full rounded-[18px] lg:rounded-[calc(22/1920*100vw)] overflow-hidden bg-black">
          <img
            src={capsule.image}
            alt={capsule.name}
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Description */}
        <p className="mt-4 lg:mt-[calc(20/1920*100vw)] text-sm lg:text-[calc(16/1920*100vw)] leading-[1.4] text-white/90">
          {capsule.description}
        </p>

        {/* Specs Table */}
        <div className="mt-5 lg:mt-[calc(24/1920*100vw)] divide-y divide-white/10 border-t border-b border-white/10">
          {capsule.specs.map((spec) => (
            <div
              key={spec.label}
              className="flex items-center justify-between py-2.5 lg:py-[calc(11/1920*100vw)] text-xs sm:text-sm lg:text-[calc(14/1920*100vw)]"
            >
              <span className="text-lightBrown">{spec.label}</span>
              <span className="text-white font-medium">{spec.value}</span>
            </div>
          ))}
        </div>

        {/* Footer CTA + Cost */}
        <div className="mt-5 lg:mt-[calc(24/1920*100vw)] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onReserve(capsule.id)}
            className="text-sm lg:text-[calc(15/1920*100vw)] underline underline-offset-4 text-white hover:text-lightBrown transition-colors"
          >
            Ready to reserve?
          </button>

          <div className="text-right">
            <span className="block text-[11px] lg:text-[calc(12/1920*100vw)] text-lightBrown">
              Cost
            </span>
            <span className="text-sm md:text-base lg:text-[calc(16/1920*100vw)] font-medium text-white">
              {capsule.pricePerNight} USD / Night
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
