// Structured content for the inner pages, derived from content.json
// (which is generated from document/ by `npm run content`).
import content from "./content.json";

const strip = (s) => s.replace(/\*\*/g, "").trim();
const isBold = (s) => /^\*\*[^*]+\*\*/.test(s);
const sentence = (s) => (s.charAt(0).toUpperCase() + s.slice(1).toLowerCase()).replace(/\bindia\b/g, "India");

/** Splits a block list into sections at each h2. */
function sections(blocks) {
  const out = [];
  let cur = { title: null, blocks: [] };
  for (const b of blocks) {
    if (b[0] === "h2") {
      if (cur.title || cur.blocks.length) out.push(cur);
      cur = { title: b[1], blocks: [] };
    } else cur.blocks.push(b);
  }
  out.push(cur);
  return out;
}

// ---------- About ----------
export const about = (() => {
  const secs = sections(content.about.blocks);
  const intro = secs[0].blocks.filter((b) => b[0] === "p").slice(0, 2).map((b) => b[1]);
  const pillars = [];
  const blocks = secs[0].blocks;
  blocks.forEach((b, i) => {
    if (b[0] === "h3" && blocks[i + 1]?.[0] === "p") pillars.push({ title: b[1], text: sentence(blocks[i + 1][1]) });
  });
  const team = [];
  const tb = (secs.find((s) => /management/i.test(s.title || "")) || { blocks: [] }).blocks;
  tb.forEach((b, i) => {
    if (b[0] !== "h3") return;
    const role = tb[i + 1]?.[1] || "";
    const bio = tb[i + 2]?.[0] === "p" ? tb[i + 2][1] : "";
    team.push({ name: b[1], role, bio });
  });
  return { intro, pillars, team };
})();

// ---------- Careers ----------
export const careers = (() => {
  const secs = sections(content.careers.blocks);
  const intro = secs.find((s) => /careers/i.test(s.title || ""))?.blocks.find((b) => b[0] === "p")?.[1] || "";
  const open = secs.find((s) => /open positions/i.test(s.title || "")) || { blocks: [] };
  const lead = open.blocks.find((b) => b[0] === "p")?.[1] || "";
  const positions = [];
  let cur = null;
  let heading = null;
  for (const [type, value] of open.blocks) {
    if (type === "h3") {
      cur = { title: sentence(value).replace(/\bmep\b/i, "MEP"), location: "", department: "", summary: "", groups: [] };
      positions.push(cur);
      heading = null;
      continue;
    }
    if (!cur) continue;
    if (type === "p" && value.startsWith("Location:")) cur.location = value.split(":")[1].trim();
    else if (type === "p" && value.startsWith("Department:")) cur.department = value.split(":")[1].trim();
    else if (type === "p" && /:\s*$/.test(value)) heading = value.replace(/:\s*$/, "");
    else if (type === "ul") cur.groups.push({ title: heading || "Details", items: value });
    else if (type === "p" && !cur.summary) cur.summary = value;
  }
  return { intro, lead, positions };
})();

// ---------- NRI ----------
export const nri = (() => {
  const secs = sections(content.nri.blocks);
  const first = secs[0].title ? secs[0] : secs[1];
  const ps = first.blocks.filter((b) => b[0] === "p").map((b) => b[1]);
  // the source splits "…At Abinandana / Infra Reality LLP, we…" across two lines
  const lead = "Your gateway to investing in Indian real estate";
  const body = ("At Abinandana " + (ps[1] || "")).replace(/\s+/g, " ").trim();
  const why = (secs.find((s) => /why choose/i.test(s.title || ""))?.blocks.find((b) => b[0] === "ul")?.[1] || []).map(
    (s) => {
      const [t, ...rest] = s.split(":");
      return { title: t.trim(), text: rest.join(":").trim() };
    },
  );
  const svcSec = secs.filter((s) => /^nri services$/i.test(s.title || ""))[1] || { blocks: [] };
  const services = [];
  const seen = new Set();
  svcSec.blocks.forEach((b, i) => {
    if (b[0] !== "p" || !isBold(b[1])) return;
    const title = strip(b[1].replace(/\(.*\)$/, ""));
    if (seen.has(title)) return;
    seen.add(title);
    const text = (svcSec.blocks[i + 1]?.[1] || "").replace(/\s*\(same text.*\)$/, "");
    services.push({ title, text });
  });
  const abroadSec = secs.find((s) => /from abroad/i.test(s.title || ""));
  const abroad = { title: abroadSec?.title || "", text: abroadSec?.blocks.find((b) => b[0] === "p")?.[1] || "" };
  const featured = (secs.find((s) => /featured/i.test(s.title || ""))?.blocks.find((b) => b[0] === "ul")?.[1] || []).map(
    (s) => {
      const [name, ...rest] = s.split(/\s[–-]\s?|[–-]\s/);
      return { name: name.trim(), text: rest.join(" – ").trim().replace(/spac$/, "space") };
    },
  );
  return { lead, body, why, services, abroad, featured };
})();

// ---------- Project detail ----------
export const projectDetails = Object.fromEntries(
  Object.entries(content.projects).map(([slug, p]) => {
    const secs = sections(p.blocks);
    const kicker = secs[0].blocks.find((b) => b[0] === "p")?.[1] || "";
    const main = secs[1] || { title: p.title, blocks: [] };
    const paragraphs = main.blocks.filter((b) => b[0] === "p" && !/^RERA/i.test(b[1])).map((b) => b[1]);
    const rera = main.blocks.find((b) => b[0] === "p" && /^RERA/i.test(b[1]))?.[1].replace(/^RERA No:\s*/i, "") || "";
    const facts = (main.blocks.find((b) => b[0] === "table")?.[1] || [])
      .filter((r) => r[0].toLowerCase() !== "value")
      .map(([value, label]) => ({ value, label }));
    const amen = secs.find((s) => /amenities/i.test(s.title || ""));
    const amenities = (amen?.blocks.find((b) => b[0] === "p")?.[1] || "").split(",").map((s) => s.trim()).filter(Boolean);
    const locSec = secs.find((s) => /location/i.test(s.title || "")) || { blocks: [] };
    const location = [];
    locSec.blocks.forEach((b, i) => {
      if (b[0] === "p" && isBold(b[1])) location.push({ title: strip(b[1]), items: locSec.blocks[i + 1]?.[0] === "ul" ? locSec.blocks[i + 1][1] : [] });
    });
    return [slug, { slug, kicker, title: main.title, paragraphs, rera, facts, amenities, location }];
  }),
);

// ---------- Blogs ----------
export const blogPosts = Object.entries(content.posts)
  .map(([slug, post]) => {
    const blocks = post.blocks.filter((b) => !(b[0] === "p" && /^Images?:/i.test(b[1])));
    const firstP = blocks.find((b) => b[0] === "p")?.[1] || "";
    const words = blocks.reduce((n, b) => n + (Array.isArray(b[1]) ? b[1].join(" ") : b[1]).split(/\s+/).length, 0);
    return { slug, title: post.title, date: post.meta.date || "", excerpt: firstP, blocks, minutes: Math.max(1, Math.round(words / 200)) };
  })
  .sort((a, b) => new Date(b.date) - new Date(a.date));

export const completedProjects = content.completed;
