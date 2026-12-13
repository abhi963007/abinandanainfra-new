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
