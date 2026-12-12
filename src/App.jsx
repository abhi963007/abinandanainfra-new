import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomCursor } from './components/CustomCursor/CustomCursor.jsx';
import { Preloader } from './components/Preloader/Preloader.jsx';
import { Header } from './components/Header/Header.jsx';
import { MenuOverlay } from './components/MenuOverlay/MenuOverlay.jsx';
import { Hero } from './components/Hero/Hero.jsx';
import { WelcomeSection } from './components/WelcomeSection/WelcomeSection.jsx';
import { ChooseSection } from './components/ChooseSection/ChooseSection.jsx';
import { CapsulesShowcase } from './components/CapsulesShowcase/CapsulesShowcase.jsx';
import { CapsuleDetailsModal } from './components/CapsuleDetailsModal/CapsuleDetailsModal.jsx';
import { MapOverlay, MapSection } from './components/MapSection/MapSection.jsx';
import { WhyCapsulesSection } from './components/WhyCapsulesSection/WhyCapsulesSection.jsx';
import { ActivitiesSection } from './components/ActivitiesSection/ActivitiesSection.jsx';
import { ReviewsSection } from './components/ReviewsSection/ReviewsSection.jsx';
import { Footer } from './components/Footer/Footer.jsx';
import { ReservationDrawer } from './components/ReservationDrawer/ReservationDrawer.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef(null);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [isScrolledPastHero, setIsScrolledPastHero] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [selectedCapsule, setSelectedCapsule] = useState(null);
  const [reservationOpen, setReservationOpen] = useState(false);
  const [reservationCapsuleId, setReservationCapsuleId] = useState('classic');

  // Lenis + GSAP ScrollTrigger integration on Desktop (>= 1024px)
  useEffect(() => {
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    let lenis = null;
    let tickerFn = null;

    if (isDesktop) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisRef.current = lenis;

      lenis.on('scroll', ScrollTrigger.update);
      tickerFn = (time) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    }

    const onScroll = () => {
      const threshold = window.innerHeight * 0.72;
      setIsScrolledPastHero(window.scrollY > threshold);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (tickerFn) gsap.ticker.remove(tickerFn);
      if (lenis) lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Lock background scroll when overlays/drawers are open
  useEffect(() => {
    const locked = isMenuOpen || isMapOpen || Boolean(selectedCapsule) || reservationOpen;
    if (locked) {
      lenisRef.current?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      lenisRef.current?.start();
      document.body.style.overflow = '';
    }
  }, [isMenuOpen, isMapOpen, selectedCapsule, reservationOpen]);

  const scrollToSection = useCallback((targetId) => {
    setIsMenuOpen(false);
    setIsMapOpen(false);
    const el = document.getElementById(targetId);
    if (!el) return;

    if (lenisRef.current) {
      lenisRef.current.start();
      lenisRef.current.scrollTo(el, { offset: 0, duration: 1.2 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleOpenReservation = useCallback((capsuleId = 'classic') => {
    setSelectedCapsule(null);
    setIsMenuOpen(false);
    if (typeof capsuleId === 'string') {
      setReservationCapsuleId(capsuleId);
    }
    setReservationOpen(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-white font-sans">
      <CustomCursor />
      <Preloader onComplete={() => setPreloaderDone(true)} />

      <Header
        isScrolledPastHero={isScrolledPastHero}
        isMenuOpen={isMenuOpen}
        isMapOpen={isMapOpen}
        onToggleMenu={() => setIsMenuOpen((v) => !v)}
        onCloseMap={() => setIsMapOpen(false)}
        onOpenReservation={() => handleOpenReservation('classic')}
        onScrollTop={() => scrollToSection('hero')}
      />

      <MenuOverlay isOpen={isMenuOpen} onNavigate={scrollToSection} />

      <main className="relative z-10">
        <Hero
          preloaderDone={preloaderDone}
          onOpenReservation={() => handleOpenReservation('classic')}
        />
        <WelcomeSection />
        <ChooseSection />
        <CapsulesShowcase onSelectCapsule={setSelectedCapsule} />
        <MapSection onOpenMap={() => setIsMapOpen(true)} />
        <WhyCapsulesSection />
        <ActivitiesSection />
        <ReviewsSection />
        <Footer
          onNavigate={scrollToSection}
          onOpenReservation={() => handleOpenReservation('classic')}
        />
      </main>

      <MapOverlay
        isMapOpen={isMapOpen}
        onCloseMap={() => setIsMapOpen(false)}
        onOpenReservation={() => handleOpenReservation('classic')}
      />

      <CapsuleDetailsModal
        capsule={selectedCapsule}
        onClose={() => setSelectedCapsule(null)}
        onReserve={(capsuleId) => handleOpenReservation(capsuleId)}
      />

      <ReservationDrawer
        isOpen={reservationOpen}
        initialCapsuleId={reservationCapsuleId}
        onClose={() => setReservationOpen(false)}
      />
    </div>
  );
}
