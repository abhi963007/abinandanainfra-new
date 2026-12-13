import { S } from "./pageStyles";

/** Big uppercase page title with a small label and optional intro line. */
export default function PageHero({ label, title, text }) {
  return (
    <section
      style={{
        ...S.wrap,
        paddingTop: "clamp(8rem,18vh,11rem)",
        paddingBottom: "clamp(2rem,5vw,4rem)",
      }}
    >
      <p style={S.label}>{label}</p>
      <h1 style={{ ...S.h1, marginTop: "1.25rem" }}>{title}</h1>
      {text ? (
        <p
          style={{
            ...S.p,
            marginTop: "1.5rem",
            maxWidth: "46rem",
            fontSize: "var(--text-body-lg)",
          }}
        >
          {text}
        </p>
      ) : null}
    </section>
  );
}
