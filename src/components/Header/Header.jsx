import {
  AwwwardsBadge,
  CapsuleMiniIcon,
  DiagonalArrowIcon,
  MenuToggleIcon,
} from '../Icons/Icons.jsx';

export function Header({
  isScrolledPastHero,
  isMenuOpen,
  isMapOpen,
  onToggleMenu,
  onCloseMap,
  onOpenReservation,
  onScrollTop,
}) {
  const showClosePill = isMenuOpen || isMapOpen;

  const handleBottomPillClick = () => {
    if (isMapOpen) {
      onCloseMap();
      return;
    }
    onToggleMenu();
  };

  return (
    <>
      {/* Fixed Scrolled Top-Left Mini Capsule Logo (Desktop >= 1024px) */}
      <button
        type="button"
        onClick={onScrollTop}
        aria-label="Scroll to top"
        className={`hidden lg:flex fixed z-40 items-center text-white transition-all duration-500 left-[calc(30/1920*100vw)] top-[calc(28/1920*100vw)] ${
          isScrolledPastHero && !isMenuOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-2 pointer-events-none'
        }`}
      >
        <CapsuleMiniIcon className="w-[calc(82/1920*100vw)] h-[calc(38/1920*100vw)]" />
      </button>

      {/* Fixed Top-Right Reserve Pill (Desktop >= 1024px) */}
      <button
        type="button"
        onClick={onOpenReservation}
        aria-label="Reserve Reserve"
        className={`hidden lg:inline-flex fixed z-40 items-center justify-between bg-white text-black rounded-full capsule-pill-btn pl-[calc(18/1920*100vw)] pr-[calc(4/1920*100vw)] py-[calc(4/1920*100vw)] gap-[calc(14/1920*100vw)] right-[calc(30/1920*100vw)] top-[calc(28/1920*100vw)] transition-all duration-300 ${
          isMenuOpen || isMapOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <span className="btn-roll-wrap text-[calc(14/1920*100vw)] font-medium tracking-[-0.01em] whitespace-nowrap">
          <span className="btn-roll-inner">
            <span>Reserve</span>
            <span className="btn-roll-clone" aria-hidden="true">Reserve</span>
          </span>
        </span>
        <span className="pill-icon-circle flex items-center justify-center rounded-full bg-black text-white w-[calc(38/1920*100vw)] h-[calc(38/1920*100vw)]">
          <DiagonalArrowIcon className="w-[calc(14/1920*100vw)] h-[calc(14/1920*100vw)]" />
        </span>
      </button>

      {/* Fixed Right-Edge Awwwards Site of the Day Badge */}
      <a
        href="https://www.awwwards.com/sites/capsules-r"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Awwwards Site of the Day"
        className="fixed right-0 top-1/2 -translate-y-1/2 z-40 block transition-transform duration-300 hover:-translate-x-0.5"
      >
        <AwwwardsBadge className="w-[38px] h-[122px] md:w-[46px] md:h-[148px] lg:w-[53.08px] lg:h-[171.358px]" />
      </a>

      {/* Fixed Bottom-Center Floating Menu / Close Pill */}
      <div className="fixed bottom-4 md:bottom-6 lg:bottom-[calc(30/1920*100vw)] left-1/2 -translate-x-1/2 z-[120]">
        <button
          type="button"
          onClick={handleBottomPillClick}
          aria-label="Menu Button"
          className="inline-flex items-center justify-between bg-white text-black rounded-full capsule-pill-btn shadow-[0_8px_30px_rgba(0,0,0,0.35)] pl-4 pr-1 py-1 gap-3 lg:pl-[calc(18/1920*100vw)] lg:pr-[calc(4/1920*100vw)] lg:py-[calc(4/1920*100vw)] lg:gap-[calc(14/1920*100vw)]"
        >
          <span className="btn-roll-wrap text-xs md:text-sm lg:text-[calc(14/1920*100vw)] font-medium tracking-[-0.01em] min-w-[40px] lg:min-w-[calc(42/1920*100vw)] text-left">
            <span className="btn-roll-inner">
              <span>{showClosePill ? 'Close' : 'Menu'}</span>
              <span className="btn-roll-clone" aria-hidden="true">{showClosePill ? 'Close' : 'Menu'}</span>
            </span>
          </span>
          <span className="pill-icon-circle flex items-center justify-center rounded-full bg-black text-lightBrown w-8 h-8 md:w-9 md:h-9 lg:w-[calc(38/1920*100vw)] lg:h-[calc(38/1920*100vw)]">
            <MenuToggleIcon isOpen={showClosePill} className="w-3.5 h-5 lg:w-[calc(16/1920*100vw)] lg:h-[calc(22/1920*100vw)]" />
          </span>
        </button>
      </div>
    </>
  );
}
