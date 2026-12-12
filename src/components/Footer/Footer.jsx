import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { NAV_LINKS, SOCIAL_LINKS } from '../../data/capsulesData.js';
import {
  BehanceIcon,
  CapsulesWordmark,
  DribbbleIcon,
  InstagramIcon,
  LinkedInIcon,
} from '../Icons/Icons.jsx';

gsap.registerPlugin(ScrollTrigger);

const SOCIAL_ICON_MAP = {
  LinkedIn: LinkedInIcon,
  Instagram: InstagramIcon,
  Dribbble: DribbbleIcon,
  Behance: BehanceIcon,
};

export function Footer({ onNavigate, onOpenReservation }) {
  const wordmarkWrapRef = useRef(null);

  useEffect(() => {
    const wrap = wordmarkWrapRef.current;
    if (!wrap) return;

    const ctx = gsap.context(() => {
      const paths = wrap.querySelectorAll('path');
      if (!paths.length) return;
      gsap.fromTo(
        paths,
        { clipPath: 'inset(0% 0% 0% 100%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.9,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 92%',
            once: true,
          },
        }
      );
    }, wordmarkWrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer className="relative mt-14 md:mt-24 lg:mt-[calc(140/1920*100vw)] overflow-hidden">
      {/* Top Photo Banner */}
      <div className="px-2 md:px-3 lg:px-[calc(10/1920*100vw)]">
        <div className="relative h-[58vh] min-h-[380px] md:h-[68vh] lg:h-[calc(760/1920*100vw)] w-full rounded-[28px] md:rounded-[36px] lg:rounded-[calc(44/1920*100vw)] overflow-hidden bg-darkBrown">
          <img
            src="/images/cap2.png"
            alt="Terrace Capsule in California Desert"
            className="object-cover object-center absolute inset-0 w-full h-full"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/65" />

          <div className="absolute inset-x-0 bottom-0 p-5 md:p-8 lg:p-[calc(40/1920*100vw)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="text-[28px] sm:text-[36px] md:text-[44px] lg:text-[calc(58/1920*100vw)] leading-[1.06] tracking-[-0.025em] font-normal text-white">
              Closer to
              <br />
              Nature—Closer
              <br />
              to Yourself
            </h2>

            <p className="text-xs md:text-sm lg:text-[calc(16/1920*100vw)] leading-[1.35] text-white/90 text-right max-w-[260px] lg:max-w-[calc(340/1920*100vw)] self-end">
              Spend unforgettable and remarkable time
              <br />
              in the Californian desert with—Capsules.
            </p>
          </div>
        </div>
      </div>

      {/* Marquee Booking CTA */}
      <div className="pt-14 md:pt-20 lg:pt-[calc(110/1920*100vw)] pb-10 md:pb-14 lg:pb-[calc(70/1920*100vw)]">
        <div className="px-4 md:px-6 lg:px-[calc(30/1920*100vw)] mb-4 lg:mb-[calc(20/1920*100vw)]">
          <p className="text-[11px] md:text-xs lg:text-[calc(14/1920*100vw)] text-lightBrown">
            Interested in an amazing adventure?
          </p>
          <p className="text-sm md:text-base lg:text-[calc(18/1920*100vw)] text-white">
            Reserve one of our Capsules®
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenReservation}
          data-cursor-text="Reserve"
          className="w-full overflow-hidden text-left group cursor-pointer"
        >
          <div className="animate-marquee-medium marquee-track items-center whitespace-nowrap">
            {Array.from({ length: 8 }).map((_, idx) => (
              <span
                key={idx}
                className="text-[64px] sm:text-[90px] md:text-[120px] lg:text-[calc(190/1920*100vw)] leading-[0.95] tracking-[-0.03em] font-normal text-white group-hover:text-lightBrown transition-colors duration-300 mr-8 lg:mr-[calc(60/1920*100vw)]"
              >
                Book your capsule—
              </span>
            ))}
          </div>
        </button>
      </div>

      {/* Middle 2-Column Info + Links */}
      <div className="px-4 md:px-6 md:pr-16 lg:px-[calc(30/1920*100vw)] lg:pr-[calc(86/1920*100vw)] py-8 md:py-12 lg:py-[calc(60/1920*100vw)] border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-[calc(80/1920*100vw)]">
        <div className="flex flex-col justify-between gap-8">
          <div className="flex flex-col gap-5 text-base md:text-lg lg:text-[calc(24/1920*100vw)] leading-[1.3] text-lightBrown max-w-full lg:max-w-[calc(540/1920*100vw)]">
            <p>
              This website is just the concept work done by—Moyra to showcase our capabilities.
            </p>
            <p>
              If you would like to outsource a similar website project—
              <a
                href="https://moyra.co/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline underline-offset-4 hover:text-lightBrown transition-colors"
              >
                contact us.
              </a>
            </p>
          </div>

          <div className="flex items-center gap-2 lg:gap-[calc(10/1920*100vw)]">
            {SOCIAL_LINKS.map((soc) => {
              const Icon = SOCIAL_ICON_MAP[soc.name];
              return (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Read more about Moyra on ${soc.name}`}
                  className="flex items-center justify-center rounded-full border border-lightBrown/50 text-white hover:bg-white hover:text-black hover:border-white transition-colors w-10 h-10 lg:w-[calc(44/1920*100vw)] lg:h-[calc(44/1920*100vw)]"
                >
                  <Icon className="w-4 h-4 lg:w-[calc(18/1920*100vw)] lg:h-[calc(18/1920*100vw)]" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-8 md:items-end">
          <nav
            aria-label="Footer Navigation"
            className="flex flex-col md:items-end gap-2 lg:gap-[calc(8/1920*100vw)]"
          >
            {NAV_LINKS.map((item) => (
              <button
                key={item.targetId}
                type="button"
                onClick={() => onNavigate(item.targetId)}
                className="text-lg md:text-xl lg:text-[calc(26/1920*100vw)] leading-tight text-white hover:text-lightBrown transition-colors text-left md:text-right"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <p className="text-xs md:text-sm lg:text-[calc(15/1920*100vw)] text-lightBrown md:text-right">
            Meet Capsules®—modern and cozy houses, in the California desert.
          </p>
        </div>
      </div>

      {/* Bottom Credits Row */}
      <div className="px-4 md:px-6 md:pr-16 lg:px-[calc(30/1920*100vw)] lg:pr-[calc(86/1920*100vw)] py-5 lg:py-[calc(24/1920*100vw)] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs lg:text-[calc(14/1920*100vw)] text-lightBrown">
        <p>
          Website made by—
          <a
            href="https://moyra.co/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:underline"
          >
            Moyra.co
          </a>
        </p>
        <p>This website is using cookies.</p>
        <p>All right reserved © 2025</p>
      </div>

      {/* Giant Gradient-Faded Footer Wordmark */}
      <div
        ref={wordmarkWrapRef}
        className="px-2 md:px-4 lg:px-[calc(20/1920*100vw)] pt-4 pb-16 md:pb-10 lg:pb-[calc(20/1920*100vw)] overflow-hidden"
      >
        <CapsulesWordmark gradient className="w-full h-auto lg:h-[calc(454/1920*100vw)]" />
      </div>
    </footer>
  );
}
