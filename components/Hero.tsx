export default function Hero() {
  return (
    <section
      id="top"
      style={{
        position: "relative",
        minHeight: "94vh",
        display: "flex",
        alignItems: "flex-end",
        padding: "clamp(28px,5vw,72px)",
        overflow: "hidden",
      }}
    >
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/placeholder.png"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
          zIndex: 0,
        }}
      >
        <source src="/vid.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Warm overlays */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background:
            "radial-gradient(120% 90% at 80% 10%, rgba(202,162,88,.28), transparent 55%), linear-gradient(180deg, rgba(20,16,11,.34) 0%, rgba(20,16,11,.08) 38%, rgba(20,16,11,.62) 100%)",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: 1180,
          width: "100%",
          margin: "0 auto",
          animation: "cngFade .9s ease both",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: 26,
          }}
        >
          <span
            style={{
              width: 34,
              height: 1,
              background: "#caa258",
              display: "block",
            }}
          />
          <span
            style={{
              fontFamily: "var(--font-space-mono), monospace",
              fontSize: "clamp(10px,1.1vw,12px)",
              letterSpacing: ".34em",
              textTransform: "uppercase",
              color: "#f3ead9",
            }}
          >
            GRA Phase 3 · Port Harcourt · Open 24 Hours
          </span>
        </div>

        <h1
          style={{
            margin: 0,
            fontFamily: "var(--font-bodoni), serif",
            fontWeight: 500,
            color: "#fbf4e7",
            lineHeight: 0.98,
            letterSpacing: "-.015em",
            fontSize: "clamp(46px,8.2vw,118px)",
            maxWidth: "14ch",
            textShadow: "0 2px 40px rgba(20,16,11,.4)",
          }}
        >
          The creek by day.
          <br />
          <span style={{ fontStyle: "italic", color: "#e9cf95" }}>
            The empire
          </span>{" "}
          by night.
        </h1>

        <p
          style={{
            margin: "30px 0 0",
            maxWidth: "54ch",
            fontFamily: "var(--font-jost), sans-serif",
            fontWeight: 300,
            fontSize: "clamp(15px,1.5vw,19px)",
            lineHeight: 1.7,
            color: "#f3ead9",
          }}
        >
          Creek&apos;n&apos;Greek Resort &amp; Lounge and the Greek Imperial
          Club — one address, two worlds of Mediterranean opulence on the Niger
          Delta. Seafood from the Shark Kitchen, signature drinks in coconut
          shells, after-dark glamour.
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 14,
            marginTop: 38,
          }}
        >
          <a
            href="#reserve"
            style={{
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: 11,
              padding: "18px 34px",
              background: "#caa258",
              color: "#15110b",
              fontFamily: "var(--font-space-mono), monospace",
              fontSize: 12,
              letterSpacing: ".2em",
              textTransform: "uppercase",
              borderRadius: 2,
              transition: "background .2s",
            }}
          >
            Reserve a Table
            <span
              style={{
                fontFamily: "var(--font-bodoni), serif",
                fontSize: 17,
                lineHeight: 1,
              }}
            >
              →
            </span>
          </a>

          <a
            href="#worlds"
            style={{
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: 11,
              padding: "18px 34px",
              border: "1px solid rgba(248,241,228,.5)",
              color: "#fbf4e7",
              fontFamily: "var(--font-space-mono), monospace",
              fontSize: 12,
              letterSpacing: ".2em",
              textTransform: "uppercase",
              borderRadius: 2,
              backdropFilter: "blur(2px)",
              transition: "border-color .2s",
            }}
          >
            Explore the Two Worlds
          </a>
        </div>
      </div>
    </section>
  );
}
