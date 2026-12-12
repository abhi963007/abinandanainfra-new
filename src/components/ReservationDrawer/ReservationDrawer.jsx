import { useEffect, useMemo, useState } from 'react';
import { CAPSULES_DATA } from '../../data/capsulesData.js';
import { ArrowLeftIcon, ArrowRightIcon, PlusIcon } from '../Icons/Icons.jsx';

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

function formatSlashDate(date) {
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  const yyyy = date.getFullYear();
  return `${mm}/${dd}/${yyyy}`;
}

function formatDotDate(date) {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  return `${dd}.${mm}`;
}

function addDays(base, days) {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d;
}

function sameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function CalendarPopover({ selectedDate, minDate, onSelect, onClose }) {
  const [viewYear, setViewYear] = useState(selectedDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(selectedDate.getMonth());

  const days = useMemo(() => {
    const first = new Date(viewYear, viewMonth, 1);
    const startOffset = first.getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells = [];

    for (let i = 0; i < startOffset; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(new Date(viewYear, viewMonth, d));
    }
    return cells;
  }, [viewYear, viewMonth]);

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  return (
    <div
      className="absolute bottom-full mb-3 left-0 right-0 sm:right-auto sm:w-[270px] rounded-[20px] bg-black border border-lightBrown/30 p-4 shadow-2xl z-30"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-center justify-between mb-3">
        <button
          type="button"
          onClick={prevMonth}
          aria-label="Previous month"
          className="p-1.5 text-lightBrown hover:text-white transition-colors"
        >
          <ArrowLeftIcon className="w-3.5 h-3.5" />
        </button>
        <span className="text-sm font-medium text-white">
          {MONTH_NAMES[viewMonth]} {viewYear}
        </span>
        <button
          type="button"
          onClick={nextMonth}
          aria-label="Next month"
          className="p-1.5 text-lightBrown hover:text-white transition-colors"
        >
          <ArrowRightIcon className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-[11px] text-lightBrown mb-1.5">
        {WEEKDAYS.map((w) => (
          <span key={w}>{w}</span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1 text-center">
        {days.map((day, idx) => {
          if (!day) return <span key={`empty-${idx}`} />;
          const disabled =
            minDate &&
            new Date(day.getFullYear(), day.getMonth(), day.getDate()) <
              new Date(minDate.getFullYear(), minDate.getMonth(), minDate.getDate());
          const selected = sameDay(day, selectedDate);

          return (
            <button
              key={day.toISOString()}
              type="button"
              disabled={disabled}
              onClick={() => {
                onSelect(day);
                onClose();
              }}
              className={`h-7 w-7 mx-auto flex items-center justify-center rounded-full text-xs transition-colors ${
                selected
                  ? 'bg-lightBrown text-black font-semibold'
                  : disabled
                  ? 'text-white/25 cursor-default'
                  : 'text-white hover:bg-darkBrown'
              }`}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function ReservationDrawer({ isOpen, initialCapsuleId, onClose }) {
  const [selectedId, setSelectedId] = useState(initialCapsuleId || 'classic');
  const [checkIn, setCheckIn] = useState(() => new Date());
  const [checkOut, setCheckOut] = useState(() => addDays(new Date(), 5));
  const [activeCal, setActiveCal] = useState(null); // 'in' | 'out' | null
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initialCapsuleId) {
      setSelectedId(initialCapsuleId);
    }
  }, [initialCapsuleId]);

  useEffect(() => {
    if (!isOpen) {
      setActiveCal(null);
      return;
    }
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const selectedCapsule =
    CAPSULES_DATA.find((c) => c.id === selectedId) || CAPSULES_DATA[0];

  const nights = Math.max(
    1,
    Math.round(
      (new Date(checkOut.getFullYear(), checkOut.getMonth(), checkOut.getDate()) -
        new Date(checkIn.getFullYear(), checkIn.getMonth(), checkIn.getDate())) /
        86400000
    )
  );
  const totalCost = nights * selectedCapsule.pricePerNight;

  const handleCheckInSelect = (date) => {
    setCheckIn(date);
    if (checkOut <= date) {
      setCheckOut(addDays(date, 5));
    }
  };

  const handleNext = async () => {
    setSubmitting(true);
    try {
      await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          capsuleId: selectedCapsule.id,
          checkIn: checkIn.toISOString(),
          checkOut: checkOut.toISOString(),
        }),
      });
    } catch {
      // Proceed cleanly to Step 2 concept notice even if backend is offline
    } finally {
      setSubmitting(false);
      setStep(2);
    }
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setStep(1);
      setActiveCal(null);
    }, 300);
  };

  return (
    <div
      className={`fixed inset-0 z-[140] transition-all duration-500 ${
        isOpen ? 'opacity-100 pointer-events-auto visible' : 'opacity-0 pointer-events-none invisible'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Reservation Drawer"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
        onClick={handleClose}
      />

      {/* Drawer Panel */}
      <aside
        className={`absolute top-2 bottom-2 right-2 w-[calc(100vw-16px)] sm:w-[460px] md:w-[500px] lg:w-[calc(580/1920*100vw)] rounded-[28px] md:rounded-[36px] lg:rounded-[calc(40/1920*100vw)] bg-darkBrown text-white p-5 md:p-7 lg:p-[calc(34/1920*100vw)] flex flex-col justify-between overflow-y-auto scrollbar-hide shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? 'translate-x-0' : 'translate-x-[105%]'
        }`}
        onClick={() => setActiveCal(null)}
      >
        {/* Top Row: Close Button */}
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close Reservation"
            className="flex items-center justify-center rounded-full border border-white/25 text-white hover:bg-white hover:text-black transition-colors w-10 h-10 lg:w-[calc(44/1920*100vw)] lg:h-[calc(44/1920*100vw)]"
          >
            <PlusIcon className="w-4 h-4 lg:w-[calc(18/1920*100vw)] lg:h-[calc(18/1920*100vw)] rotate-45" />
          </button>
        </div>

        {step === 1 ? (
          <>
            {/* Step 1 Body */}
            <div className="my-4 lg:my-[calc(20/1920*100vw)] flex flex-col gap-6 lg:gap-[calc(28/1920*100vw)]">
              <div>
                <h2 className="text-[28px] sm:text-[34px] lg:text-[calc(42/1920*100vw)] leading-[1.06] tracking-[-0.025em] font-normal text-white">
                  Make it memorable and reserve one of our—Capsules®
                </h2>
                <p className="mt-3 text-xs sm:text-sm lg:text-[calc(15/1920*100vw)] leading-[1.4] text-lightBrown">
                  Ready to start your journey to a desert adventure? Secure your capsule by filling
                  out the reservation form.We hope to see you soon!
                </p>
              </div>

              {/* (1) Capsule Selector */}
              <div>
                <p className="text-xs lg:text-[calc(13/1920*100vw)] text-lightBrown mb-3">
                  (1) Which capsule you would like to reserve?
                </p>

                <div className="grid grid-cols-3 gap-2.5 lg:gap-[calc(12/1920*100vw)]">
                  {CAPSULES_DATA.map((cap) => {
                    const active = cap.id === selectedId;
                    return (
                      <button
                        key={cap.id}
                        type="button"
                        onClick={() => setSelectedId(cap.id)}
                        className={`group flex flex-col text-left rounded-[18px] lg:rounded-[calc(22/1920*100vw)] p-2 border transition-all duration-200 ${
                          active
                            ? 'border-white bg-black/40'
                            : 'border-white/15 bg-black/15 hover:border-lightBrown/60'
                        }`}
                      >
                        <div className="relative w-full h-16 sm:h-20 lg:h-[calc(92/1920*100vw)] rounded-[12px] overflow-hidden bg-black">
                          <img
                            src={cap.image}
                            alt={cap.name}
                            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <span
                          className={`mt-2 text-xs lg:text-[calc(14/1920*100vw)] font-normal ${
                            active ? 'text-white' : 'text-lightBrown'
                          }`}
                        >
                          {cap.shortName}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* (2) Dates Selector */}
              <div className="relative" onClick={(e) => e.stopPropagation()}>
                <p className="text-xs lg:text-[calc(13/1920*100vw)] text-lightBrown mb-3">
                  (2) How long you would like to stay and when?
                </p>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    aria-label="Check-in"
                    onClick={() => setActiveCal((c) => (c === 'in' ? null : 'in'))}
                    className="flex-1 text-left rounded-[14px] border border-white/20 bg-black/30 px-4 py-3 text-sm lg:text-[calc(15/1920*100vw)] text-white hover:border-white/60 transition-colors tabular-nums"
                  >
                    {formatSlashDate(checkIn)}
                  </button>

                  <span className="text-lightBrown">—</span>

                  <button
                    type="button"
                    aria-label="Check-out"
                    onClick={() => setActiveCal((c) => (c === 'out' ? null : 'out'))}
                    className="flex-1 text-left rounded-[14px] border border-white/20 bg-black/30 px-4 py-3 text-sm lg:text-[calc(15/1920*100vw)] text-white hover:border-white/60 transition-colors tabular-nums"
                  >
                    {formatSlashDate(checkOut)}
                  </button>
                </div>

                {activeCal === 'in' && (
                  <CalendarPopover
                    selectedDate={checkIn}
                    minDate={new Date()}
                    onSelect={handleCheckInSelect}
                    onClose={() => setActiveCal(null)}
                  />
                )}
                {activeCal === 'out' && (
                  <CalendarPopover
                    selectedDate={checkOut}
                    minDate={addDays(checkIn, 1)}
                    onSelect={setCheckOut}
                    onClose={() => setActiveCal(null)}
                  />
                )}
              </div>
            </div>

            {/* Bottom Summary + Next */}
            <div className="pt-5 border-t border-white/10 flex items-center justify-between gap-4">
              <div className="flex items-center gap-6">
                <div>
                  <span className="block text-[11px] lg:text-[calc(12/1920*100vw)] text-lightBrown">
                    Stay
                  </span>
                  <span className="text-sm lg:text-[calc(15/1920*100vw)] text-white tabular-nums">
                    {formatDotDate(checkIn)} - {formatDotDate(checkOut)}
                  </span>
                </div>

                <div>
                  <span className="block text-[11px] lg:text-[calc(12/1920*100vw)] text-lightBrown">
                    Cost
                  </span>
                  <span className="text-sm lg:text-[calc(15/1920*100vw)] font-medium text-white tabular-nums">
                    {totalCost} USD
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleNext}
                disabled={submitting}
                className="inline-flex items-center gap-3 rounded-full bg-white text-black px-5 py-2.5 lg:px-[calc(24/1920*100vw)] lg:py-[calc(12/1920*100vw)] text-sm lg:text-[calc(15/1920*100vw)] font-medium hover:bg-lightBrown transition-colors"
              >
                <span>{submitting ? 'Loading...' : 'Next'}</span>
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            </div>
          </>
        ) : (
          /* Step 2: Concept Notice Screen */
          <div className="my-auto flex flex-col gap-6 py-8">
            <h2 className="text-[30px] sm:text-[36px] lg:text-[calc(44/1920*100vw)] leading-[1.08] tracking-[-0.025em] font-normal text-white">
              Thank you for your interest—but you can’t go further :(
            </h2>

            <p className="text-sm lg:text-[calc(16/1920*100vw)] leading-[1.5] text-lightBrown">
              This website is just the concept work done by Moyra— a premium digital lab. If you
              like this project and would like to outsource something similar, don’t hesitate to
              contact us. Click the below button or use our email:
            </p>

            <a
              href="mailto:hello@moyra.co"
              className="text-lg lg:text-[calc(22/1920*100vw)] text-white underline underline-offset-4 hover:text-lightBrown transition-colors w-fit"
            >
              hello@moyra.co
            </a>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://moyra.co/inquiry"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white text-black px-6 py-3 text-sm font-medium hover:bg-lightBrown transition-colors"
              >
                Inquiry
              </a>

              <a
                href="https://moyra.co/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 text-white px-6 py-3 text-sm font-medium hover:bg-white hover:text-black transition-colors"
              >
                Moyra
              </a>

              <button
                type="button"
                onClick={() => setStep(1)}
                className="ml-auto text-xs text-lightBrown hover:text-white underline underline-offset-4"
              >
                ← Back
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
