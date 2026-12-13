// Stock photos shipped in /public/images (replace with Abinandana project photos when available).
const img = (name) => `/images/${name}-1600.webp`;

export const IMAGES = {
  villaArches: img("luxury-villa-arches-pool"),
  poolLoungers: img("outdoor-swimming-pool-with-umbrella-chair"),
  poolSteps: img("umbrella-chair-around-swimming-pool-neary"),
  modernApartment: img("trendy-modern-design-twolevel-apartment-with"),
  modernFacade: img("luxury-modern-spa-exterior-architecture"),
  bedroomLight: img("window-shadow-bedroom-wall"),
  bedroomPlant: img("potted-plant-bed"),
  terraceGarden: img("santorini-garden"),
  diningTable: img("arrangement-table-seats-new-year-s"),
  readingTerrace: img("woman-enjoying-book-while-traveling"),
  oliveTrees: img("olive-trees"),
  aerialCove: img("beautiful-aerial-view-cala-s-almunia"),
  coastPath: img("aegean-coast-path-drone"),
  coveDrone: img("aegean-cove-drone"),
  bayCape: img("konnos-bay-cape"),
  coastBoats: img("ibiza-coast-boats"),
  villaPoster: "/images/hero-reveal-poster.jpg",
};

/** A rotating list for cards that need "some" photo (completed projects, blog posts). */
export const PHOTO_ROTATION = [
  IMAGES.modernApartment,
  IMAGES.villaArches,
  IMAGES.bedroomLight,
  IMAGES.terraceGarden,
  IMAGES.poolLoungers,
  IMAGES.diningTable,
  IMAGES.modernFacade,
  IMAGES.readingTerrace,
  IMAGES.bedroomPlant,
  IMAGES.poolSteps,
];
export const photoFor = (i) => PHOTO_ROTATION[i % PHOTO_ROTATION.length];

// ---------- Real Abinandana photos (from "original images") ----------
const ab = (name) => `/images/ab-${name}-1600.webp`;

export const REAL = {
  aboutHero: ab("about-hero"),
  aboutStoryArch: ab("about-story-arch"),
  aboutCraftDetail: ab("about-craft-detail"),
  aboutVision: ab("about-vision"),
  projectsHero: ab("projects-hero"),
  careersHero: ab("careers-hero"),
  nriHero: ab("nri-hero"),
  blogsHero: ab("blogs-hero"),
  contactHero: ab("contact-hero"),
  aboutElevation: ab("about-elevation"),
  mission: ab("mission"),
  developments: ab("developments"),
  vrindaSiteFields: ab("vrinda-site-fields"),
  happyCustomers: ab("happy-customers"),
};

/** Ongoing project renders (hero) and real site progress photos (side). */
export const PROJECT_IMAGES = {
  "vrinda-villas": { hero: ab("vrinda-villas-hero"), side: ab("vrinda-site") },
  skylark: { hero: ab("skylark-hero"), side: ab("skylark-site") },
  "emerald-mall": { hero: ab("emerald-mall-hero"), side: ab("emerald-mall-site") },
};

const slugify = (s) =>
  String(s || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Completed projects that have a photo on the live site.
const COMPLETED_WITH_PHOTO = new Set([
  "flora-apartments", "aster-1", "lotus", "blue-height", "golden-orchid", "prime-rose-1",
  "prime-rose-3", "abinandana-jewel", "abinandana-vivanties", "abinandana-residence",
  "abinandana-pride", "abinandana-enclave", "abinandana-meadows-1", "sri-sai-srinivasa-towers",
  "golden-heights", "abinandana-sliver-crista", "crystal-spring-villa",
]);
/** Photo for a completed project by name, or undefined when there is none. */
export const completedImage = (name) => {
  const s = slugify(name);
  return COMPLETED_WITH_PHOTO.has(s) ? ab(`cp-${s}`) : undefined;
};

const BLOG_IMAGES = {
  "how-infrastructure-developments-are-shaping-hyderabads-real-estate-market": ab("blog-infrastructure-developments-are-shaping"),
  "manikonda-biggest-mall-emerald-mall": ab("emerald-mall-hero"),
  "villa-vs-apartment-2026": ab("blog-villa-vs-apartment-2026"),
  "why-choose-velimela-in-2026": ab("blog-choose-velimela-in-2026"),
  "why-gated-communities-in-hyderabad-are-gaining-popularity-among-homebuyers": ab("blog-gated-communities-in-hyderabad-are-gaini"),
  "why-investing-in-a-luxury-villa-in-hyderabad-is-a-smart-choice": ab("blog-investing-in-a-luxury-villa-in-hyderabad"),
  "why-manikonda-is-the-best-place-for-it-professionals-seeking-gated-community-living": ab("blog-manikonda-is-the-best-place-for-it-profe"),
};
/** Cover photo for a blog post (falls back to the rotation). */
export const blogImage = (slug, i = 0) => BLOG_IMAGES[slug] || photoFor(i);
