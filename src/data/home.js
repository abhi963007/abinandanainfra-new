// Home page content. Section components live in src/components/sections.

export const HERO = {
  title: `Abinandana Infra`,
  script: `Indulgent living`,
  labelLeft: `Builders since 2005`,
  labelRight: `Hyderabad`,
  marquee: [`Villas`, `Apartments`, `Commercial`],
  imageSrc: `/images/hero-reveal.mp4`,
  imageAlt: `Stone villa with arched loggia, roses and striped loungers by the pool`,
  cta: {
    text: `Enquire now`,
    href: `#footer`,
  },
};

export const ABOUT = {
  title: `About Abinandana`,
  label: `Residential and commercial developers in Hyderabad`,
  placeTitle: `Hyderabad`,
  description: `We operate with a belief that everyone deserves a better life. Our projects are built to provide exceptional life experiences, security and value.`,
  descriptionHighlight: `a better life.`,
  note: `40+ projects delivered`,
  noteScript: `since 2005`,
  videoSrc: `/images/about-build.mp4`,
  videoAlt: `Timelapse of four residential towers rising from an empty plot, morning to sunset`,
  items: [
    {
      imageSrc: `/images/ab-developments-1600.webp`,
      imageAlt: `Residential towers in Hyderabad at sunset`,
    },
    {
      imageSrc: `/images/ab-vrinda-site-1600.webp`,
      imageAlt: `Aerial view of Vrinda Villas under construction`,
    },
  ],
};

export const MISSION_VISION = {
  label: `Why we build`,
  title: `Mission & vision`,
  items: [
    {
      label: `Our mission`,
      quote: `To deliver world-class gated communities, build long-term relationships and become a brand synonymous with trust, integrity and growth.`,
      role: `Abinandana Infra`,
      images: [
        `/images/ab-mission-1600.webp`,
        `/images/ab-skylark-site-1600.webp`,
      ],
      alt: `Abinandana Infra gated community boulevard, and Skylark-1 rising on site`,
    },
    {
      label: `Our vision`,
      quote: `To help build a new India by striving to transform lives, landscapes and living habitats of people.`,
      role: `Abinandana Infra`,
      images: [
        `/images/ab-about-hero-1600.webp`,
        `/images/ab-vrinda-site-fields-1600.webp`,
      ],
      alt: `Building at sunset, and Vrinda Villas taking shape among green fields`,
    },
  ],
};

export const SERVICES = {
  label: `Our services`,
  title: `Premium villas, apartments and commercial spaces`,
  description: `We specialize in developing premium residential and commercial properties that blend modern design with lasting value. Our services include end-to-end real estate development, from planning and construction to timely project delivery.`,
  points: [`Planning`, `Construction`, `Timely delivery`],
  items: [
    {
      tag: `Villa`,
      title: `Luxury villas`,
      description: `Vrinda Villas, near Kollur at Velimela, Hyderabad.`,
      href: `/projects/vrinda-villas`,
      imageSrc: `/images/ab-vrinda-villas-1600.webp`,
      imageAlt: `Vrinda Villas luxury villa elevation`,
    },
    {
      tag: `Residential`,
      title: `Residential projects`,
      description: `Skylark-1 Apartments, in the heart of Velimela, near Kollur.`,
      href: `/projects/skylark`,
      imageSrc: `/images/ab-skylark-hero-1600.webp`,
      imageAlt: `Skylark-1 residential apartment towers`,
    },
    {
      tag: `Commercial`,
      title: `Commercial projects`,
      description: `Emerald Mall, Manikonda, 3 km from the Outer Ring Road.`,
      href: `/projects/emerald-mall`,
      imageSrc: `/images/ab-emerald-mall-hero-1600.webp`,
      imageAlt: `Emerald Mall commercial building in Manikonda`,
    },
  ],
};

export const LOCATION_ROUTE = {
  aside: `From Vrinda Villas`,
  items: [
    {
      title: `Outer Ring Road`,
      description: `Direct access`,
      imageSrc: `/images/ab-loc-orr-1600.webp`,
      imageAlt: `Aerial view of Hyderabad Outer Ring Road expressway at dusk`,
    },
    {
      title: `Financial District`,
      description: `25 min`,
      imageSrc: `/images/ab-loc-fintech-1600.webp`,
      imageAlt: `Hyderabad Financial District glass towers and landscaped avenues at dusk`,
    },
    {
      title: `Narsingi, Kokapet`,
      description: `Close by`,
      imageSrc: `/images/ab-loc-kokapet-1600.webp`,
      imageAlt: `Aerial view of luxury residences and lakefront greenery in Kokapet and Narsingi`,
    },
    {
      title: `Airport`,
      description: `Via ORR`,
      imageSrc: `/images/ab-loc-airport-1600.webp`,
      imageAlt: `Hyderabad international airport terminal illuminated at twilight`,
    },
  ],
};

export const ONGOING = {
  label: `Now building`,
  title: `Ongoing projects`,
  script: `in Hyderabad`,
  items: [
    {
      name: `Vrinda Villas`,
      href: `/projects/vrinda-villas`,
      location: `Velimela, Kollur`,
      imageSrc: `/images/ab-vrinda-villas-hero-1600.webp`,
      badge: `4 BHK`,
      period: `Velimela, Kollur`,
      description: `Luxury triplex villas across 16.5 acres, with a 50,000 sq. ft. clubhouse and direct access to the Outer Ring Road.`,
      specs: [
        {
          label: `Floors`,
          value: `G+2`,
        },
        {
          label: `Size`,
          value: `3200-5200 sq. ft.`,
        },
        {
          label: `Facing`,
          value: `E, W & N`,
        },
      ],
      cta: {
        text: `Enquire now`,
        href: `#footer`,
      },
    },
    {
      name: `Skylark-1`,
      href: `/projects/skylark`,
      location: `Velimela, Hyderabad`,
      imageSrc: `/images/ab-skylark-hero-1600.webp`,
      badge: `3 BHK`,
      period: `Velimela, Hyderabad`,
      description: `A premium gated community of builder-floor apartments near Kollur, with east and west facings and a 28,600 sq. ft. clubhouse.`,
      specs: [
        {
          label: `Floors`,
          value: `C+S+10`,
        },
        {
          label: `Size`,
          value: `1420-2485 sq. ft.`,
        },
        {
          label: `Land`,
          value: `2.325 acres`,
        },
      ],
      cta: {
        text: `Enquire now`,
        href: `#footer`,
      },
    },
    {
      name: `Emerald Mall`,
      href: `/projects/emerald-mall`,
      location: `Manikonda, Hyderabad`,
      imageSrc: `/images/ab-emerald-mall-hero-1600.webp`,
      badge: `1.5 acres`,
      period: `Manikonda, Hyderabad`,
      description: `The first mall in Manikonda, 3 km from the Outer Ring Road, with retail, dining and entertainment across eight floors.`,
      specs: [
        {
          label: `Floors`,
          value: `B1+B2+G+8`,
        },
        {
          label: `Built-up`,
          value: `3,20,000 sq. ft.`,
        },
        {
          label: `Road`,
          value: `80 ft facing`,
        },
      ],
      cta: {
        text: `Enquire now`,
        href: `#footer`,
      },
    },
  ],
};

export const PROMISE_GALLERY = {
  word: `Hyderabad`,
  quote: `We deliver our properties in time, at a decent price, with premium quality.`,
  credit: `The Abinandana promise`,
  imageSrc: `/images/ab-hyderabad-skyline-1600.webp`,
  imageAlt: `Hyderabad skyline with residential towers`,
  items: [
    {
      title: `Delivery on time`,
      imageSrc: `/images/ab-handover-keys-1600.webp`,
      imageAlt: `Abinandana team handing over a new home to a family`,
    },
    {
      title: `Decent price`,
      imageSrc: `/images/ab-handover-agreement-1600.webp`,
      imageAlt: `Homebuyer receiving signed papers at the Abinandana office`,
    },
    {
      title: `Premium quality`,
      imageSrc: `/images/ab-golden-heights-1600.webp`,
      imageAlt: `Golden Heights apartment elevation`,
    },
    {
      title: `100% satisfaction`,
      imageSrc: `/images/ab-happy-customers-1600.webp`,
      imageAlt: `Happy Abinandana homeowners at the office`,
    },
  ],
};

export const CTA = {
  title: `A home of your own`,
  script: ``,
  // Pushes the title block a little lower in the poster.
  contentOffset: `max(0px, min(5.5rem, calc(100svh - 820px)))`,
  description: `Villas, apartments and commercial spaces`,
  imageSrc: `/images/home-cta.mp4`,
  poster: `/images/ab-home-dream-1600.webp`,
  imageAlt: `A family holding up a house shape against a sunset sky`,
  primaryButton: {
    text: `Enquire now`,
    href: `#footer`,
  },
  secondaryButton: {
    text: `Call +91 91541 56848`,
    href: `tel:+919154156848`,
  },
};
