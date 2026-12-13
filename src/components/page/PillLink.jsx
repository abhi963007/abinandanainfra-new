import { S } from "./pageStyles";

/** Outlined pill button link. */
export default function PillLink({ href, children, style }) {
  return (
    <a href={href} style={{ ...S.btn, ...style }}>
      {children}
    </a>
  );
}
