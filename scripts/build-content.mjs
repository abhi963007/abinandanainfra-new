// Builds src/data/content.json from the markdown in document/.
// Run: npm run content
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const DOC = path.join(ROOT, "document");
const DROP = /form|gallery|card images|^image/i;

function parse(rel) {
  const lines = fs.readFileSync(path.join(DOC, rel), "utf8").split("\n");
  let title = "";
  const meta = {};
  const blocks = [];
  let skip = false;
  let ul = null;
  let table = null;
  const flush = () => {
    if (ul) blocks.push(["ul", ul]), (ul = null);
    if (table) blocks.push(["table", table]), (table = null);
  };
  for (const raw of lines) {
    const s = raw.trim();
    if (s.startsWith("# ") && !title) { title = s.slice(2); continue; }
    if (/^(Page title|Text below|Text on page|URL|Listing date)/.test(s)) {
      if (s.startsWith("Listing date:")) meta.date = s.split(":").slice(1).join(":").trim();
      continue;
    }
    if (s.startsWith("## ")) {
      flush();
      skip = DROP.test(s.slice(3));
      if (!skip) blocks.push(["h2", s.slice(3)]);
      continue;
    }
    if (skip) continue;
    if (!s) { flush(); continue; }
    if (/^\[[^\]]+\](\s*->.*)?$/.test(s) || s.startsWith("(Note") || s.startsWith("(The three") || s.startsWith("(repeated")) continue;
    if (s.startsWith("### ")) { flush(); blocks.push(["h3", s.slice(4)]); continue; }
    if (s.startsWith("- ")) { if (table) flush(); ul = [...(ul || []), s.slice(2)]; continue; }
    if (s.startsWith("|")) {
      const cells = s.replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
      if (/^[-:\s]*$/.test(cells.join(""))) continue;
      table = [...(table || []), cells];
      continue;
    }
    flush();
    blocks.push(["p", s]);
  }
  flush();
  return { title, meta, blocks };
}

const titleCase = (s) => s.toLowerCase().replace(/(^|[\s-])\S/g, (m) => m.toUpperCase());

const data = {
  about: parse("02-about-us/content.md"),
  careers: parse("05-careers/content.md"),
  nri: parse("04-nri/content.md"),
  projects: {
    "vrinda-villas": parse("03-projects/vrinda-villas.md"),
    skylark: parse("03-projects/skylark-1.md"),
    "emerald-mall": parse("03-projects/emerald-mall.md"),
  },
  posts: {},
  completed: [],
};
for (const f of fs.readdirSync(path.join(DOC, "08-blogs/posts")).sort()) {
  data.posts[f.replace(/\.md$/, "")] = parse(`08-blogs/posts/${f}`);
}
const comp = fs.readFileSync(path.join(DOC, "03-projects/completed-projects.md"), "utf8").split("\n");
comp.forEach((line, i) => {
  const m = line.match(/^\d+\. \*\*(.+?)\*\*: (.+)$/);
  if (!m) return;
  const next = comp[i + 1] || "";
  const desc = next.startsWith("   ") ? next.trim().replace(/\.\.\./g, "…") : "";
  data.completed.push({ name: titleCase(m[1]), meta: m[2], desc });
});

fs.writeFileSync(path.join(ROOT, "src/data/content.json"), JSON.stringify(data, null, 2) + "\n");
console.log("content.json written:", Object.keys(data.posts).length, "posts,", data.completed.length, "completed projects");
