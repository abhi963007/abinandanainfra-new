import { S } from "./pageStyles";

/** Card with optional tag, title, meta line, text and "Know more" link. */
export default function InfoCard({ href, title, meta, text, tag }) {
  const inner = (
    <>
      {tag ? <p style={S.label}>{tag}</p> : null}
      <h3 style={{ ...S.h3, fontSize: "clamp(1.2rem,1.6vw,1.5rem)" }}>
        {title}
      </h3>
      {meta ? <p style={{ ...S.label, opacity: 0.85 }}>{meta}</p> : null}
      {text ? <p style={S.p}>{text}</p> : null}
      {href ? (
        <span
          style={{
            ...S.label,
            color: "var(--primary)",
            marginTop: "auto",
            paddingTop: "0.5rem",
          }}
        >
          Know more →
        </span>
      ) : null}
    </>
  );
  return href ? (
    <a href={href} style={{ ...S.card, height: "100%" }}>
      {inner}
    </a>
  ) : (
    <div style={S.card}>{inner}</div>
  );
}
