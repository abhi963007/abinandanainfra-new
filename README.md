# Capsules® — Local React & Node.js Clone

Component-based React + Vite + Tailwind CSS + GSAP + Lenis + Node.js/Express local clone of [capsules.moyra.co](https://capsules.moyra.co/).

## Architecture

- **Frontend (`src/`)**: React 19 + Tailwind CSS + GSAP ScrollTrigger + Lenis smooth scroll
  - `Preloader`, `CustomCursor`, `Header`, `MenuOverlay`, `Hero`, `WelcomeSection`, `ChooseSection`, `CapsulesShowcase`, `CapsuleDetailsModal`, `MapSection` + `MapOverlay`, `WhyCapsulesSection`, `ActivitiesSection`, `ReviewsSection`, `Footer`, `ReservationDrawer`
- **Backend (`server/index.js`)**: Node.js + Express serving `/api/health`, `/api/capsules`, `/api/activities`, `/api/reviews`, `/api/reservations`, and the built `dist/` bundle.
- **Assets (`public/`)**: Self-hosted `Host Grotesk` `.woff2` fonts, `hero-mask.svg`, `smoke_final.mp4`, and capsule/activity/review imagery.

## Local Development & Production

```bash
npm install
npm run dev      # Runs Express API (:3001) + Vite dev server (:5173)
npm run build    # Builds production bundle to dist/
npm start        # Serves production app + API at http://localhost:3001
```
