import { useEffect, useState } from 'react';
import { CAPSULES_DATA } from '../../data/capsulesData.js';
import { CapsuleMiniIcon, PlusIcon } from '../Icons/Icons.jsx';

export function MapSection({ onOpenMap }) {
  return (
    <section
      id="map"
      className="h-[75vh] md:h-[85vh] lg:h-screen w-full flex flex-col items-center justify-center text-center px-4 md:px-6 lg:px-[calc(30/1920*100vw)]"
    >
      <p className="text-[11px] md:text-xs lg:text-[calc(14/1920*100vw)] text-white/80 mb-3 lg:mb-[calc(18/1920*100vw)]">
        Closer than you think
      </p>

      <h2 className="text-[34px] sm:text-[48px] md:text-[64px] lg:text-[calc(96/1920*100vw)] leading-[1.04] tracking-[-0.03em] font-normal text-white max-w-[340px] sm:max-w-[520px] md:max-w-[680px] lg:max-w-[calc(1080/1920*100vw)]">
        Our Capsules® are located near Los Angeles with easy{' '}
        <button
          type="button"
          onClick={onOpenMap}
          className="underline decoration-white/70 underline-offset-[0.14em] hover:text-lightBrown hover:decoration-lightBrown transition-colors"
        >
          access by road.
        </button>
      </h2>
    </section>
  );
}

export function MapOverlay({ isMapOpen, onCloseMap, onOpenReservation }) {
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!isMapOpen) {
      setZoom(1);
      setOffset({ x: 0, y: 0 });
      return;
    }
    const onKey = (e) => {
      if (e.key === 'Escape') onCloseMap();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMapOpen, onCloseMap]);

  if (!isMapOpen) return null;

  const handlePointerDown = (e) => {
    setDragging(true);
    setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
  };

  const handlePointerMove = (e) => {
    if (!dragging) return;
    setOffset({
      x: Math.max(-280, Math.min(280, e.clientX - dragStart.x)),
      y: Math.max(-220, Math.min(220, e.clientY - dragStart.y)),
    });
  };

  const handlePointerUp = () => setDragging(false);

  return (
    <div
      className="fixed inset-0 z-[115] bg-[#1e1b18] text-white overflow-hidden animate-fade-slide"
      role="dialog"
      aria-modal="true"
      aria-label="Capsules Desert Location Map"
    >
      {/* Interactive Desert Topographic Map (Maricopa, CA 93252 -> Los Angeles) */}
      <div
        className={`absolute inset-0 w-full h-full select-none ${
          dragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        <div
          className="w-full h-full transition-transform duration-200 ease-out"
          style={{
            transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${zoom})`,
          }}
        >
          <svg
            viewBox="0 0 1600 960"
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full"
            aria-label="Desert Topographic Map around Maricopa, California"
          >
            <defs>
              <radialGradient id="desert-glow" cx="56%" cy="46%" r="55%">
                <stop offset="0%" stopColor="#3b342d" />
                <stop offset="55%" stopColor="#26221e" />
                <stop offset="100%" stopColor="#181717" />
              </radialGradient>
              <radialGradient id="pin-pulse" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#f4efe7" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#b1a696" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="1600" height="960" fill="url(#desert-glow)" />

            {/* Topographic Elevation Contours */}
            <g fill="none" stroke="#b1a696" strokeOpacity="0.11" strokeWidth="1.2">
              <path d="M-80 210 C220 150 410 310 720 220 C1020 130 1280 280 1680 180" />
              <path d="M-80 270 C240 220 460 360 760 280 C1060 200 1290 340 1680 250" />
              <path d="M-80 350 C280 290 520 440 820 350 C1120 260 1340 420 1680 330" />
              <path d="M-80 510 C210 470 490 590 830 500 C1150 420 1360 550 1680 480" />
              <path d="M-80 610 C260 580 540 690 880 610 C1210 530 1420 670 1680 600" />
              <path d="M-80 730 C320 690 610 800 940 720 C1260 650 1460 770 1680 710" />
              <ellipse cx="900" cy="430" rx="340" ry="185" strokeOpacity="0.09" />
              <ellipse cx="900" cy="430" rx="220" ry="118" strokeOpacity="0.14" />
              <ellipse cx="900" cy="430" rx="115" ry="62" strokeOpacity="0.2" />
            </g>

            {/* Minor Desert Roads */}
            <g fill="none" stroke="#b1a696" strokeOpacity="0.22" strokeWidth="1.5">
              <path d="M180 0 L480 380 L760 440 L1080 690 L1320 960" />
              <path d="M900 430 L1140 310 L1460 240" />
              <path d="M520 790 L790 560 L900 430" />
            </g>

            {/* Primary Highways (Hwy 33 / Hwy 166 / I-5 Corridor) */}
            <g fill="none" stroke="#b1a696" strokeOpacity="0.48" strokeWidth="3" strokeLinecap="round">
              <path d="M40 160 Q430 280 900 430 T1560 780" />
              <path d="M260 920 Q580 640 900 430 T1420 60" />
            </g>
            <path
              d="M900 430 C980 510 1120 640 1280 770"
              fill="none"
              stroke="#f4efe7"
              strokeWidth="2.5"
              strokeDasharray="6 8"
              strokeOpacity="0.7"
            />

            {/* Highway Shields & Map Labels */}
            <g fill="#b1a696" fontFamily="Host Grotesk, sans-serif" fontSize="13" opacity="0.75">
              <text x="640" y="340">CA-166 W</text>
              <text x="1080" y="255">CA-33 N</text>
              <text x="1155" y="690">I-5 South →</text>
              <text x="1285" y="795" fill="#f4efe7" fontSize="16" fontWeight="500">
                Los Angeles (~1h 50m)
              </text>
              <text x="415" y="205">Carrizo Plain</text>
              <text x="1040" y="545">Los Padres National Forest</text>
            </g>

            {/* Capsules® Destination Pin (34.671311, -118.979694) */}
            <g transform="translate(900, 430)">
              <circle r="76" fill="url(#pin-pulse)" />
              <circle r="24" fill="#181717" stroke="#f4efe7" strokeWidth="2.5" />
              <circle r="7" fill="#f4efe7" />
              <g transform="translate(36, -14)">
                <rect width="176" height="32" rx="16" fill="#2a2725" stroke="#b1a696" strokeOpacity="0.4" />
                <text x="88" y="20" textAnchor="middle" fill="#f4efe7" fontSize="13" fontWeight="500">
                  Capsules® · Maricopa, CA
                </text>
              </g>
            </g>
          </svg>
        </div>
      </div>

      {/* Top-Right Close Button + Zoom Controls */}
      <div className="absolute top-4 right-4 md:top-6 md:right-6 lg:top-[calc(30/1920*100vw)] lg:right-[calc(30/1920*100vw)] z-20 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(1.8, +(z + 0.2).toFixed(1)))}
          aria-label="Zoom in map"
          className="flex items-center justify-center rounded-full bg-darkBrown/90 border border-white/20 text-white hover:bg-white hover:text-black transition-colors w-10 h-10 lg:w-[calc(44/1920*100vw)] lg:h-[calc(44/1920*100vw)] text-base"
        >
          +
        </button>
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(0.8, +(z - 0.2).toFixed(1)))}
          aria-label="Zoom out map"
          className="flex items-center justify-center rounded-full bg-darkBrown/90 border border-white/20 text-white hover:bg-white hover:text-black transition-colors w-10 h-10 lg:w-[calc(44/1920*100vw)] lg:h-[calc(44/1920*100vw)] text-base"
        >
          −
        </button>
        <button
          type="button"
          onClick={onCloseMap}
          aria-label="Close Map"
          className="flex items-center justify-center rounded-full bg-darkBrown/90 border border-white/20 text-white hover:bg-white hover:text-black transition-colors w-10 h-10 lg:w-[calc(44/1920*100vw)] lg:h-[calc(44/1920*100vw)]"
        >
          <PlusIcon className="w-4 h-4 rotate-45" />
        </button>
      </div>

      {/* Left Floating #2a2725 Info Card */}
      <div className="absolute left-3 right-3 bottom-20 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:left-6 lg:left-[calc(30/1920*100vw)] md:w-[340px] lg:w-[calc(400/1920*100vw)] z-20 rounded-[26px] lg:rounded-[calc(34/1920*100vw)] bg-darkBrown/95 backdrop-blur-md border border-white/10 p-5 lg:p-[calc(28/1920*100vw)] shadow-2xl">
        <div className="flex items-center justify-between">
          <CapsuleMiniIcon className="w-16 h-7 lg:w-[calc(78/1920*100vw)] lg:h-[calc(34/1920*100vw)] text-white" />
          <span className="text-[11px] lg:text-[calc(12/1920*100vw)] text-lightBrown tabular-nums">
            34.6713° N, 118.9797° W
          </span>
        </div>

        <h3 className="mt-4 text-lg lg:text-[calc(22/1920*100vw)] font-normal text-white">
          Capsules® Desert Retreat
        </h3>
        <p className="mt-1 text-xs lg:text-[calc(14/1920*100vw)] text-lightBrown leading-relaxed">
          Maricopa, CA 93252, United States — Easy access by road from Los Angeles.
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2.5 lg:gap-[calc(10/1920*100vw)]">
          {CAPSULES_DATA.slice(0, 2).map((cap) => (
            <div
              key={cap.id}
              className="relative h-20 lg:h-[calc(96/1920*100vw)] rounded-[14px] overflow-hidden bg-black"
            >
              <img
                src={cap.image}
                alt={cap.name}
                className="w-full h-full object-cover object-center"
              />
            </div>
          ))}
        </div>

        <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              onCloseMap();
              onOpenReservation();
            }}
            className="text-xs lg:text-[calc(14/1920*100vw)] underline underline-offset-4 text-white hover:text-lightBrown transition-colors"
          >
            Ready to reserve?
          </button>
          <a
            href="https://maps.google.com/?q=34.671311,-118.979694"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs lg:text-[calc(13/1920*100vw)] text-lightBrown hover:text-white transition-colors"
          >
            Open Google Maps ↗
          </a>
        </div>
      </div>
    </div>
  );
}
