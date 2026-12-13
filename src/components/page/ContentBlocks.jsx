import { S } from "./pageStyles";

/** Renders **bold** segments inside a text line. */
function rich(text) {
  return text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
    part.startsWith("**") ? (
      <strong key={i} style={{ color: "var(--foreground)", fontWeight: 600 }}>
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    ),
  );
}

/**
 * Renders content blocks parsed from document/ markdown
 * (see scripts/build-content.mjs): ["h2"|"h3"|"p", text], ["ul", items], ["table", rows].
 */
export default function ContentBlocks({ blocks }) {
  return blocks.map(([type, value], i) => {
    if (type === "h2")
      return (
        <h2 key={i} style={{ ...S.h2, marginTop: "clamp(3rem,7vw,6rem)" }}>
          {value}
        </h2>
      );
    if (type === "h3")
      return (
        <h3 key={i} style={{ ...S.h3, marginTop: "2rem" }}>
          {value}
        </h3>
      );
    if (type === "p")
      return (
        <p key={i} style={{ ...S.p, marginTop: "1rem" }}>
          {rich(value)}
        </p>
      );
    if (type === "ul")
      return (
        <ul
          key={i}
          style={{
            ...S.p,
            marginTop: "1rem",
            listStyle: "none",
            padding: 0,
            display: "grid",
            gap: "0.6rem",
          }}
        >
          {value.map((item, k) => (
            <li key={k} style={{ display: "flex", gap: "0.75rem" }}>
              <span style={{ color: "var(--primary)" }}>+</span>
              <span>{rich(item)}</span>
            </li>
          ))}
        </ul>
      );
    if (type === "table") {
      const rows = value.filter((r) => r[0].toLowerCase() !== "value");
      return (
        <div
          key={i}
          style={{
            marginTop: "1.5rem",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(9rem,1fr))",
            gap: "1rem",
          }}
        >
          {rows.map((r, k) => (
            <div key={k} style={S.card}>
              <div style={{ ...S.h3, color: "var(--primary)" }}>{r[0]}</div>
              <div style={S.label}>{r[1]}</div>
            </div>
          ))}
        </div>
      );
    }
    return null;
  });
}
