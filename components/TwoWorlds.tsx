import Image from "next/image";

export default function TwoWorlds() {
  return (
    <section
      id="worlds"
      style={{
        padding: "clamp(64px,9vw,140px) clamp(20px,5vw,64px)",
        background: "#f4ede1",
      }}
    >
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        {/* Intro */}
        <div
          style={{
            textAlign: "center",
            maxWidth: "60ch",
            margin: "0 auto clamp(44px,6vw,76px)",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-space-mono), monospace",
              fontSize: 12,
              letterSpacing: ".3em",
              textTransform: "uppercase",
              color: "#a9823a",
            }}
          >
            One Roof · Two Identities
          </span>
          <h2
            style={{
              margin: "18px 0 0",
              fontFamily: "var(--font-bodoni), serif",
              fontWeight: 500,
              fontSize: "clamp(34px,5vw,64px)",
              lineHeight: 1.04,
              letterSpacing: "-.01em",
            }}
          >
            Choose how the night finds you.
          </h2>
          <p
            style={{
              margin: "20px auto 0",
              maxWidth: "52ch",
              fontFamily: "var(--font-jost), sans-serif",
              fontWeight: 300,
              fontSize: 17,
              lineHeight: 1.7,
              color: "#6f6451",
            }}
          >
            A design-led resort that glows through the day, and an exclusive
            members-style club that comes alive after dark. Same address.
            Entirely different mood.
          </p>
        </div>

        {/* Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
            gap: "clamp(18px,2.4vw,30px)",
          }}
        >
          {/* Creek card */}
          <article
            style={{
              position: "relative",
              borderRadius: 4,
              overflow: "hidden",
              background: "#efe6d6",
              border: "1px solid rgba(20,16,11,.08)",
            }}
          >
            <div
              style={{
                position: "relative",
                aspectRatio: "4/3",
                overflow: "hidden",
              }}
            >
              <Image
                src="/placeholder.png"
                alt="Creek'n'Greek Resort Pool"
                fill
                style={{ objectFit: "cover" }}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg,transparent 40%,rgba(20,16,11,.25))",
                }}
              />
            </div>
            <div style={{ padding: "clamp(26px,3vw,40px)" }}>
              <span
                style={{
                  fontFamily: "var(--font-space-mono), monospace",
                  fontSize: 11,
                  letterSpacing: ".26em",
                  textTransform: "uppercase",
                  color: "#1b6b8c",
                }}
              >
                Resort &amp; Lounge
              </span>
              <h3
                style={{
                  margin: "12px 0 0",
                  fontFamily: "var(--font-bodoni), serif",
                  fontWeight: 500,
                  fontSize: "clamp(28px,3.4vw,40px)",
                  lineHeight: 1,
                }}
              >
                Creek&apos;n&apos;Greek
              </h3>
              <p
                style={{
                  margin: "16px 0 0",
                  fontFamily: "var(--font-jost), sans-serif",
                  fontWeight: 300,
                  fontSize: 16,
                  lineHeight: 1.7,
                  color: "#6f6451",
                }}
              >
                Sophisticated, design-led relaxation. The Shark Kitchen, private
                cubicles, and coconut-shell signatures where Delta creeks meet
                the Aegean.
              </p>
              <div
                style={{
                  display: "flex",
                  gap: 18,
                  flexWrap: "wrap",
                  marginTop: 24,
                  fontFamily: "var(--font-space-mono), monospace",
                  fontSize: 11,
                  letterSpacing: ".14em",
                  textTransform: "uppercase",
                  color: "#6f6451",
                }}
              >
                <span>24 Hours</span>
                <span style={{ color: "#caa258" }}>·</span>
                <span>Shark Kitchen</span>
                <span style={{ color: "#caa258" }}>·</span>
                <span>Poolside</span>
              </div>
              <a
                href="#menu"
                className="creek-enter-link"
                style={{
                  marginTop: 26,
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 9,
                  fontFamily: "var(--font-space-mono), monospace",
                  fontSize: 12,
                  letterSpacing: ".16em",
                  textTransform: "uppercase",
                  color: "#15110b",
                  borderBottom: "1px solid #caa258",
                  paddingBottom: 5,
                  transition: "opacity .2s",
                }}
              >
                Enter the resort →
              </a>
            </div>
          </article>

          {/* Imperial card */}
          <article
            style={{
              position: "relative",
              borderRadius: 4,
              overflow: "hidden",
              background: "#0c0c0c",
              border: "1px solid rgba(201,161,74,.22)",
            }}
          >
            <div
              style={{
                position: "relative",
                aspectRatio: "4/3",
                overflow: "hidden",
              }}
            >
              <Image
                src="/ambiance6.png"
                alt="Greek Imperial Club"
                fill
                style={{ objectFit: "cover" }}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "radial-gradient(100% 80% at 50% 0%,rgba(201,161,74,.18),transparent 60%)",
                }}
              />
            </div>
            <div style={{ padding: "clamp(26px,3vw,40px)" }}>
              <span
                style={{
                  fontFamily: "var(--font-space-mono), monospace",
                  fontSize: 11,
                  letterSpacing: ".26em",
                  textTransform: "uppercase",
                  color: "#c9a14a",
                }}
              >
                The Imperial Club
              </span>
              <h3
                style={{
                  margin: "12px 0 0",
                  fontFamily: "var(--font-bodoni), serif",
                  fontWeight: 500,
                  fontSize: "clamp(28px,3.4vw,40px)",
                  lineHeight: 1,
                  color: "#f3ead9",
                }}
              >
                Greek Imperial
              </h3>
              <p
                style={{
                  margin: "16px 0 0",
                  fontFamily: "var(--font-jost), sans-serif",
                  fontWeight: 300,
                  fontSize: 16,
                  lineHeight: 1.7,
                  color: "#b7ad95",
                }}
              >
                Premium, members-club-style nightlife. The room for high-profile
                nights and music-video shoots — gold on black, cinematic,
                exclusive.
              </p>
              <div
                style={{
                  display: "flex",
                  gap: 18,
                  flexWrap: "wrap",
                  marginTop: 24,
                  fontFamily: "var(--font-space-mono), monospace",
                  fontSize: 11,
                  letterSpacing: ".14em",
                  textTransform: "uppercase",
                  color: "#8a7f63",
                }}
              >
                <span>Members Style</span>
                <span style={{ color: "#c9a14a" }}>·</span>
                <span>Bottle Service</span>
                <span style={{ color: "#c9a14a" }}>·</span>
                <span>Events</span>
              </div>
              <a
                href="#events"
                className="imperial-enter-link"
                style={{
                  marginTop: 26,
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 9,
                  fontFamily: "var(--font-space-mono), monospace",
                  fontSize: 12,
                  letterSpacing: ".16em",
                  textTransform: "uppercase",
                  color: "#f3ead9",
                  borderBottom: "1px solid #c9a14a",
                  paddingBottom: 5,
                  transition: "opacity .2s",
                }}
              >
                Enter the club →
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
