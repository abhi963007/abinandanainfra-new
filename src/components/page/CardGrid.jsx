/** Responsive auto-fit grid for cards. */
export default function CardGrid({ children, min = "19rem" }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(auto-fit,minmax(${min},1fr))`,
        gap: "1.25rem",
      }}
    >
      {children}
    </div>
  );
}
