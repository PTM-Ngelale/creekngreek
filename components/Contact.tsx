import Image from "next/image";

const WA_NUMBER = "2347060893264";
const CONTACT_HREF = `https://wa.me/${WA_NUMBER}`;

export default function Contact() {
  const year = new Date().getFullYear();

  return (
    <section
      id="contact"
      style={{
        padding:
          "clamp(60px,8vw,130px) clamp(20px,5vw,64px) clamp(40px,5vw,70px)",
        background: "#0a0a0a",
        color: "#f3ead9",
        borderTop: "1px solid rgba(201,161,74,.12)",
      }}
    >
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        {/* Two-column grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
            gap: "clamp(28px,4vw,56px)",
          }}
        >
          {/* Left — info */}
          <div>
            <span
              style={{
                fontFamily: "var(--font-space-mono), monospace",
                fontSize: 12,
                letterSpacing: ".3em",
                textTransform: "uppercase",
                color: "#c9a14a",
              }}
            >
              Visit · Reach Us
            </span>
            <h2
              style={{
                margin: "16px 0 0",
                fontFamily: "var(--font-bodoni), serif",
                fontWeight: 500,
                fontSize: "clamp(32px,4.6vw,58px)",
                lineHeight: 1.02,
                color: "#fbf4e7",
              }}
            >
              One address.
              <br />
              Always open.
            </h2>

            <div style={{ marginTop: 34, display: "grid", gap: 24 }}>
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-space-mono), monospace",
                    fontSize: 10,
                    letterSpacing: ".2em",
                    textTransform: "uppercase",
                    color: "#8a7f63",
                    marginBottom: 8,
                  }}
                >
                  Address
                </div>
                <p
                  style={{
                    margin: 0,
                    fontFamily: "var(--font-jost), sans-serif",
                    fontWeight: 300,
                    fontSize: 17,
                    lineHeight: 1.6,
                    color: "#f3ead9",
                  }}
                >
                  7 Sam Wobo Street, off Sani Abacha Road,
                  <br />
                  GRA Phase 3, Port Harcourt
                </p>
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-space-mono), monospace",
                    fontSize: 10,
                    letterSpacing: ".2em",
                    textTransform: "uppercase",
                    color: "#8a7f63",
                    marginBottom: 8,
                  }}
                >
                  Hours
                </div>
                <p
                  style={{
                    margin: 0,
                    fontFamily: "var(--font-jost), sans-serif",
                    fontWeight: 300,
                    fontSize: 17,
                    color: "#f3ead9",
                  }}
                >
                  Open 24 hours · 7 days
                </p>
              </div>
            </div>

            <a
              href={CONTACT_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="wa-btn"
              style={{
                marginTop: 32,
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: 13,
                padding: "18px 30px",
                background: "#caa258",
                color: "#0a0a0a",
                fontFamily: "var(--font-space-mono), monospace",
                fontSize: 13,
                letterSpacing: ".16em",
                textTransform: "uppercase",
                borderRadius: 3,
                transition: "background .2s",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-bodoni), serif",
                  fontSize: 18,
                }}
              >
                ✆
              </span>
              WhatsApp +234 706 089 3264
            </a>

            <div
              style={{
                display: "flex",
                gap: 22,
                marginTop: 26,
                flexWrap: "wrap",
                fontFamily: "var(--font-space-mono), monospace",
                fontSize: 11,
                letterSpacing: ".18em",
                textTransform: "uppercase",
                color: "#b7ad95",
              }}
            >
              {["Instagram", "TikTok", "Snapchat"].map((platform) => (
                <a
                  key={platform}
                  href="#"
                  className="social-link"
                  style={{
                    textDecoration: "none",
                    color: "#b7ad95",
                    borderBottom: "1px solid rgba(201,161,74,.4)",
                    paddingBottom: 3,
                    transition: "color .18s",
                  }}
                >
                  {platform}
                </a>
              ))}
            </div>
          </div>

          {/* Right — venue photo */}
          <div
            style={{
              position: "relative",
              minHeight: 340,
              borderRadius: 6,
              overflow: "hidden",
              border: "1px solid rgba(201,161,74,.2)",
            }}
          >
            <Image
              src="/rooftop.png"
              alt="Creek'n'Greek Resort"
              fill
              style={{ objectFit: "cover", objectPosition: "center top" }}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to top, rgba(0,0,0,.6) 0%, transparent 60%)",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 22,
                bottom: 22,
                background: "#0a0a0a",
                border: "1px solid rgba(201,161,74,.3)",
                borderRadius: 30,
                padding: "11px 20px",
                fontFamily: "var(--font-space-mono), monospace",
                fontSize: 11,
                letterSpacing: ".16em",
                textTransform: "uppercase",
                color: "#caa258",
              }}
            >
              📍 7 Sam Wobo St · GRA Phase 3
            </div>
          </div>
        </div>

        {/* Footer strip */}
        <div
          style={{
            maxWidth: 1180,
            margin: "clamp(50px,7vw,90px) auto 0",
            paddingTop: 30,
            borderTop: "1px solid rgba(243,234,217,.12)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 18,
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline", gap: 11 }}>
            <span
              style={{
                fontFamily: "var(--font-bodoni), serif",
                fontSize: 20,
                color: "#fbf4e7",
              }}
            >
              Creek&apos;n&apos;Greek
            </span>
            <span
              style={{
                width: 4,
                height: 4,
                borderRadius: "50%",
                background: "#caa258",
                alignSelf: "center",
                display: "inline-block",
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-space-mono), monospace",
                fontSize: 10,
                letterSpacing: ".3em",
                color: "#8a7f63",
              }}
            >
              GREEK IMPERIAL
            </span>
          </div>
          <span
            style={{
              fontFamily: "var(--font-space-mono), monospace",
              fontSize: 10,
              letterSpacing: ".16em",
              textTransform: "uppercase",
              color: "#5f5746",
            }}
          >
            © {year} · Port Harcourt · One roof, two worlds
          </span>
        </div>
      </div>
    </section>
  );
}
