// Site-wide details used by the navbar, menu, footer and pages.
export const SITE_NAME = "Abinandana Infra";
export const LEGAL_NAME = "Abinandana Infra Reality LLP";
export const TAGLINE = "Sunshine your dreams";

export const PHONE = "+91 91541 56848";
export const PHONE_HREF = "tel:+919154156848";
export const PHONE_2 = "+91 91541 56849";
export const PHONE_2_HREF = "tel:+919154156849";
export const EMAIL = "info@abinandanainfra.com";

export const ADDRESS_LINES = [
  "Above Alanati Restaurant, 4th Floor, Sai Gowtham Colony",
  "Puppalaguda, Manikonda, Hyderabad 500089",
];

export const SOCIAL = {
  instagram: "https://www.instagram.com/abinandana_infra/",
  facebook: "https://www.facebook.com/AbinandanaInfraReality/",
  youtube: "https://www.youtube.com/@AbhinandanaInfraReality/",
  linkedin: "https://www.linkedin.com/company/abinandana-infra-official",
};

/** Main navigation (navbar menu). */
export const NAV_ITEMS = [
  { name: "Home", href: "/" },
  { name: "About us", href: "/about-us" },
  { name: "Projects", href: "/projects" },
  { name: "Careers", href: "/careers" },
  { name: "Blogs", href: "/blogs" },
  { name: "Contact us", href: "/contact-us" },
];

export const ENQUIRE_CTA = { text: "Enquire now", href: "/contact-us" };

/** Ongoing projects (slugs match /projects/:slug and the content data). */
export const ONGOING_PROJECTS = [
  {
    slug: "vrinda-villas",
    name: "Vrinda Villas",
    meta: "Velimela, Kollur · 4 BHK",
    desc: "Luxury triplex villas across 16.5 acres, with a 50,000 sq. ft. clubhouse and direct access to the Outer Ring Road.",
  },
  {
    slug: "skylark",
    name: "Skylark-1",
    meta: "Velimela, Hyderabad · 3 BHK",
    desc: "A premium gated community of builder-floor apartments near Kollur, with east and west facings and a clubhouse.",
  },
  {
    slug: "emerald-mall",
    name: "Emerald Mall",
    meta: "Manikonda, Hyderabad · 1.5 acres",
    desc: "The first mall in Manikonda, 3 km from the Outer Ring Road, with retail, dining and entertainment.",
  },
];
