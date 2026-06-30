export default function DuskTransition() {
  return (
    <section
      id="dusk"
      style={{
        position: "relative",
        padding: "clamp(80px,12vw,170px) clamp(20px,5vw,64px)",
        textAlign: "center",
        background:
          "linear-gradient(180deg,#efe6d6 0%,#7c5a37 42%,#1a120a 78%,#0a0a0a 100%)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(70% 60% at 50% 30%,rgba(202,162,88,.22),transparent 60%)",
          pointerEvents: "none",
        }}
      />
      <div style={{ position: "relative", maxWidth: "30ch", margin: "0 auto" }}>
        <span
          style={{
            fontFamily: "var(--font-space-mono), monospace",
            fontSize: 12,
            letterSpacing: ".34em",
            textTransform: "uppercase",
            color: "#e9cf95",
          }}
        >
          As the sun sets over the creek
        </span>
        <h2
          style={{
            margin: "20px 0 0",
            fontFamily: "var(--font-bodoni), serif",
            fontWeight: 500,
            fontStyle: "italic",
            fontSize: "clamp(34px,5.6vw,72px)",
            lineHeight: 1.04,
            color: "#fbf4e7",
          }}
        >
          the doors of the Imperial open.
        </h2>
      </div>
    </section>
  );
}
