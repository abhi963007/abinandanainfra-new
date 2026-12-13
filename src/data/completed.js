// Detail data for the completed-project pages: the listing cards from document/,
// plus the extra facts the live site gives for a few of them (completedDetails.json).
import details from "./completedDetails.json";
import { completedProjects } from "./pages";
import { completedImage } from "../components/inner/images";

export const slugify = (s) =>
  String(s || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Keep only complete sentences: some live-site blurbs are cut off with "...".
const cleanDesc = (desc = "") => {
  const parts = desc
    .replace(/\s+/g, " ")
    .replace(/commerical/gi, "commercial")
    .replace(/in manikonda/g, "in Manikonda")
    .trim()
    .match(/[^.!?]+[.!?]*/g) || [];
  const done = parts.filter((p) => !/\.\.\.?\s*$/.test(p.trim()) && /[.!?]$/.test(p.trim()));
  return done.map((p) => p.trim()).join(" ");
};

const typeOf = (name, desc) => {
  if (/villa/i.test(name)) return "Villas";
  if (/commerc/i.test(desc)) return "Commercial";
  return "Residential";
};

export const completedList = completedProjects.map((p, i) => {
  const parts = p.meta.split(",").map((s) => s.trim());
  const config = parts.filter((s) => /BHK/i.test(s)).join(", ");
  const place = parts.filter((s) => !/BHK/i.test(s) && !/^\(/.test(s)).join(", ");
  const extra = details.projects[slugify(p.name)] || {};
  const intro = cleanDesc(p.desc);
  const paragraphs = [...(intro ? [intro] : []), ...(extra.paragraphs || [])];
  const areaKey = extra.area || (/manikonda/i.test(place) ? "manikonda" : undefined);
  return {
    slug: slugify(p.name),
    index: i,
    name: p.name,
    place,
    config,
    type: typeOf(p.name, p.desc),
    paragraphs,
    area: areaKey ? details.areas[areaKey] : null,
    image: completedImage(p.name),
  };
});

export const findCompleted = (slug) => {
  const s = details.aliases[slug] || slug;
  return completedList.find((p) => p.slug === s);
};
