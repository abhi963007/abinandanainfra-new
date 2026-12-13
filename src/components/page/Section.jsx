import { S } from "./pageStyles";

/** Page section on the site container; `narrow` caps the text measure. */
export default function Section({ children, narrow }) {
  return (
    <section style={{ ...S.wrap, paddingBottom: "clamp(3rem,7vw,6rem)" }}>
      {narrow ? <div style={{ maxWidth: "56rem" }}>{children}</div> : children}
    </section>
  );
}
