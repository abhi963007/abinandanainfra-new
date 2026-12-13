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
  note: `40+ projects delivered`,
  items: [
    {
      imageSrc: `/images/beautiful-aerial-view-cala-s-almunia-1600.webp`,
      imageAlt: `Turquoise cove below pine woods and white houses`,
    },
    {
      imageSrc: `/images/olive-trees-1600.webp`,
      imageAlt: `Old olive trunks in a grove of long grass`,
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
        `/images/luxury-villa-arches-pool-1600.webp`,
        `/images/luxury-modern-spa-exterior-architecture-1600.webp`,
      ],
      alt: `Villa with arched loggia and pool`,
    },
    {
      label: `Our vision`,
      quote: `To help build a new India by striving to transform lives, landscapes and living habitats of people.`,
      role: `Abinandana Infra`,
      images: [
        `/images/trendy-modern-design-twolevel-apartment-with-1600.webp`,
        `/images/santorini-garden-1600.webp`,
      ],
      alt: `Modern two-level apartment interior`,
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
      imageSrc: `/images/outdoor-swimming-pool-with-umbrella-chair-1600.webp`,
      imageAlt: `Villa pool with loungers`,
    },
    {
      tag: `Residential`,
      title: `Residential projects`,
      description: `Skylark-1 Apartments, in the heart of Velimela, near Kollur.`,
      href: `/projects/skylark`,
      imageSrc: `/images/window-shadow-bedroom-wall-1600.webp`,
      imageAlt: `Sunlit bedroom interior`,
    },
    {
      tag: `Commercial`,
      title: `Commercial projects`,
      description: `Emerald Mall, Manikonda, 3 km from the Outer Ring Road.`,
      href: `/projects/emerald-mall`,
      imageSrc: `/images/luxury-modern-spa-exterior-architecture-1600.webp`,
      imageAlt: `Modern commercial architecture`,
    },
  ],
};

export const LOCATION_ROUTE = {
  aside: `From Vrinda Villas`,
  items: [
    {
      title: `Outer Ring Road`,
      description: `Direct access`,
      imageSrc: `/images/aegean-cove-drone-1600.webp`,
      imageAlt: `Clear blue cove between pine-covered rocks seen from above`,
    },
    {
      title: `Financial District`,
      description: `25 min`,
      imageSrc: `/images/ibiza-coast-boats-1600.webp`,
      imageAlt: `Boats anchored along a sunny rocky coast`,
    },
    {
      title: `Narsingi, Kokapet`,
      description: `Close by`,
      imageSrc: `/images/konnos-bay-cape-1600.webp`,
      imageAlt: `Turquoise bay below a pine-covered cape`,
    },
    {
      title: `Airport`,
      description: `Via ORR`,
      imageSrc: `/images/aegean-coast-path-drone-1600.webp`,
      imageAlt: `Clear water along a rocky shore with pines, seen from above`,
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
      imageSrc: `/images/luxury-villa-arches-pool-1600.webp`,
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
      imageSrc: `/images/trendy-modern-design-twolevel-apartment-with-1600.webp`,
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
      imageSrc: `/images/luxury-modern-spa-exterior-architecture-1600.webp`,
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
  imageSrc: `/images/woman-enjoying-book-while-traveling-1600.webp`,
  imageAlt: `Guest reading under a timber pergola on a white terrace`,
  items: [
    {
      title: `Delivery on time`,
      imageSrc: `/images/trendy-modern-design-twolevel-apartment-with-1600.webp`,
      imageAlt: `White render and timber louvres among palms`,
    },
    {
      title: `Decent price`,
      imageSrc: `/images/arrangement-table-seats-new-year-s-1600.webp`,
      imageAlt: `Dinner table set with candles under an olive tree`,
    },
    {
      title: `Premium quality`,
      imageSrc: `/images/window-shadow-bedroom-wall-1600.webp`,
      imageAlt: `Window shadows on a warm bedroom wall`,
    },
    {
      title: `100% satisfaction`,
      imageSrc: `/images/olive-trees-1600.webp`,
      imageAlt: `Olive branches against a sandstone wall`,
    },
  ],
};

export const CTA = {
  title: `A home of your own`,
  script: `Hyderabad`,
  description: `Villas, apartments and commercial spaces`,
  imageSrc: `/images/umbrella-chair-around-swimming-pool-neary-1600.webp`,
  imageAlt: `Lounger by the pool steps against a sunlit wall`,
  primaryButton: {
    text: `Enquire now`,
    href: `#footer`,
  },
  secondaryButton: {
    text: `Call +91 91541 56848`,
    href: `tel:+919154156848`,
  },
};
