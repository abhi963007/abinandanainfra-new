# Abinandana Infra — website

React site for **Abinandana Infra** (Hyderabad real-estate developers), built with
**Vite + React 19**, **React Router**, **Motion** (animations) and **Lenis** (smooth scroll).
Styling uses the Era kit theme (precompiled Tailwind CSS) plus our own overrides.

## Run it

```bash
npm install
npm run dev       # http://localhost:3005
npm run build     # production build in dist/
npm run preview   # serve dist/ on http://localhost:3005
```

`npm run content` regenerates `src/data/content.json` from the markdown in `document/`
(about, careers, NRI, project detail pages, blog posts, completed projects).

## Pages

| URL | Component |
|---|---|
| `/` | `src/pages/HomePage.jsx` |
| `/about-us` | `src/pages/AboutPage.jsx` |
| `/projects` | `src/pages/ProjectsPage.jsx` |
| `/projects/:slug` (`vrinda-villas`, `skylark`, `emerald-mall`) | `src/pages/ProjectDetailPage.jsx` |
| `/careers` | `src/pages/CareersPage.jsx` |
| `/nri` | `src/pages/NriPage.jsx` |
| `/blogs`, `/blogs/:slug` | `src/pages/BlogsPage.jsx`, `src/pages/BlogPostPage.jsx` |
| `/contact-us` | `src/pages/ContactPage.jsx` |

## Folder structure

```
public/                 static files served as-is (images, hero video, favicon)
src/
  main.jsx              entry: router + global styles
  App.jsx               routes
  pages/                one component per page
  components/
    layout/             Navbar, MenuPanel (full-screen menu), SiteFooter
    sections/           home page sections (HeroArchPoster, AboutArchCurve,
                        MissionVisionFlip, ServicesShowcase, ProcessRouteLine,
                        ProjectsHScroll, GalleryWindowMerge, CtaPosterPhoto)
    kit/                shared building blocks (Media, ScrubVideo, EraTitle,
                        EraArchWindow, DrawOnScroll, SmoothScroll)
    page/               PageShell (navbar + CTA + footer frame for inner pages)
    inner/              inner-page building blocks: PageIntro (arch / poster / split /
                        marquee heroes), SectionHeading, ScrollText, StickyStack,
                        Counter, Accordion, Marquee, HoverRevealList, ParallaxImage,
                        PostCard, ReadingProgress, FancyForm
  hooks/                useMenuDialog, useWordLines, useNavTone
  lib/                  cn, mediaSrc, earlyImages, videoPlayback, kitMotion
  data/
    site.js             contact details, navigation, ongoing projects
    home.js             home page section content
    content.json        generated from document/ (npm run content)
    pages.js            structured content for the inner pages (from content.json)
  styles/
    kit.css             Era kit base (precompiled Tailwind)
    theme.css           Era theme tokens + Abinandana palette
    abinandana.css      our custom home section styles and overrides
    pages.css           inner page styles (ip-*)
scripts/build-content.mjs
document/               source content (markdown)
```

In production builds PostCSS/PurgeCSS removes every unused class from the kit CSS
(≈3.6 MB → ≈260 KB), see `postcss.config.js`.

## Hosting

It is a single-page app: the host must serve `index.html` for every route.
`vercel.json` (Vercel) and `public/_redirects` (Netlify) already do this.
