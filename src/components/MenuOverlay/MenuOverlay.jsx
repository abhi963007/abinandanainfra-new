import { useState } from 'react';
import { NAV_LINKS, SOCIAL_LINKS } from '../../data/capsulesData.js';
import {
  ArrowRightIcon,
  BehanceIcon,
  CapsulesWordmark,
  DribbbleIcon,
  InstagramIcon,
  LinkedInIcon,
} from '../Icons/Icons.jsx';

const SOCIAL_ICON_MAP = {
  LinkedIn: LinkedInIcon,
  Instagram: InstagramIcon,
  Dribbble: DribbbleIcon,
  Behance: BehanceIcon,
};

export function MenuOverlay({ isOpen, onNavigate }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <div
      className={`fixed inset-0 z-[110] bg-black text-white transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        isOpen
          ? 'opacity-100 pointer-events-auto visible'
          : 'opacity-0 pointer-events-none invisible'
      }`}
      aria-hidden={!isOpen}
    >
      <div className="h-full w-full p-2.5 md:p-3 lg:p-[calc(10/1920*100vw)] grid grid-cols-1 md:grid-cols-[1fr_280px] lg:grid-cols-[1.15fr_0.85fr] gap-2.5 lg:gap-[calc(10/1920*100vw)] overflow-hidden">
        {/* Left Navigation Column */}
        <div className="relative flex flex-col justify-between bg-black md:bg-transparent rounded-[24px] p-4 md:p-6 lg:p-[calc(30/1920*100vw)] pb-20 md:pb-16 lg:pb-[calc(40/1920*100vw)] overflow-y-auto scrollbar-hide">
          <nav aria-label="Primary Navigation" className="flex flex-col pt-4 md:pt-2">
            {NAV_LINKS.map((item, idx) => {
              const isHovered = hoveredIdx === idx;
              return (
                <button
                  key={item.targetId}
                  type="button"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onClick={() => onNavigate(item.targetId)}
                  className="group flex items-center justify-between text-left py-1 lg:py-[calc(4/1920*100vw)] transition-colors duration-300"
                >
                  <span
                    className={`text-[13vw] sm:text-[10vw] md:text-[72px] lg:text-[calc(92/1920*100vw)] leading-[0.95] tracking-[-0.03em] font-normal transition-colors duration-300 ${
                      isHovered ? 'text-white' : 'text-lightBrown'
                    }`}
                  >
                    {item.label}
                  </span>
                  <span
                    className={`hidden md:flex items-center justify-center rounded-full border border-white/30 w-10 h-10 lg:w-[calc(48/1920*100vw)] lg:h-[calc(48/1920*100vw)] transition-all duration-300 ${
                      isHovered
                        ? 'opacity-100 translate-x-0 bg-white text-black'
                        : 'opacity-0 -translate-x-3 text-white'
                    }`}
                  >
                    <ArrowRightIcon className="w-4 h-4 lg:w-[calc(18/1920*100vw)] lg:h-[calc(18/1920*100vw)]" />
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Bottom Socials & Concept Note (offset left so bottom-center Close pill stays clear) */}
          <div className="mt-8 md:mt-auto flex flex-col sm:flex-row sm:items-center justify-start gap-4 lg:gap-[calc(28/1920*100vw)] pt-6 border-t border-white/10 pb-6 md:pb-2">
            <div className="flex items-center gap-2 lg:gap-[calc(10/1920*100vw)] shrink-0">
              {SOCIAL_LINKS.map((soc) => {
                const Icon = SOCIAL_ICON_MAP[soc.name];
                return (
                  <a
                    key={soc.name}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Read more about Moyra on ${soc.name}`}
                    className="flex items-center justify-center rounded-full border border-lightBrown/50 text-white hover:bg-white hover:text-black hover:border-white transition-colors duration-300 w-9 h-9 lg:w-[calc(44/1920*100vw)] lg:h-[calc(44/1920*100vw)]"
                  >
                    <Icon className="w-4 h-4 lg:w-[calc(18/1920*100vw)] lg:h-[calc(18/1920*100vw)]" />
                  </a>
                );
              })}
            </div>
            <p className="text-[11px] md:text-xs lg:text-[calc(13/1920*100vw)] text-lightBrown leading-snug max-w-[240px] lg:max-w-[calc(260/1920*100vw)]">
              This website is just the concept work done by—Moyra to showcase our capabilities.
            </p>
          </div>
        </div>

        {/* Right Menu Image Card (Visible on Tablet & Desktop) */}
        <div className="hidden md:flex relative rounded-[28px] lg:rounded-[calc(40/1920*100vw)] overflow-hidden bg-darkBrown items-center justify-center">
          <img
            src="/images/cap1.png"
            alt="Menu Image"
            className="absolute inset-0 w-full h-full object-cover object-center scale-[1.08] transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-black/25" />
          <div className="relative z-10 w-full px-6 lg:px-[calc(40/1920*100vw)] text-white flex justify-center">
            <CapsulesWordmark className="w-full max-w-[520px] h-auto" />
          </div>
        </div>
      </div>
    </div>
  );
}
