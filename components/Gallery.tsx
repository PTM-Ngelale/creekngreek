import Image from "next/image";

const tiles = [
  {
    src: "/placeholder.png",
    alt: "Poolside golden hour",
    span: "2 / span 2",
    rowSpan: "1 / span 2",
  },
  { src: "/ambiance.png", alt: "Resort ambiance" },
  { src: "/rooftop.png", alt: "Rooftop view" },
  { src: "/pool2.png", alt: "Pool area" },
  { src: "/ambiance2.png", alt: "Club interior", rowSpan: "span 2" },
  { src: "/rooftop2.png", alt: "Rooftop at dusk" },
  { src: "/party.jpg", alt: "Imperial night" },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      style={{
        padding: "clamp(60px,8vw,130px) clamp(20px,5vw,64px)",
        background: "#0a0a0a",
        color: "#f3ead9",
      }}
    >
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        <div
          style={{ textAlign: "center", marginBottom: "clamp(36px,4vw,56px)" }}
        >
          <span
            style={{
              fontFamily: "var(--font-space-mono), monospace",
              fontSize: 12,
              letterSpacing: ".3em",
              textTransform: "uppercase",
              color: "#c9a14a",
            }}
          >
            Ambience · Food · Nightlife
          </span>
          <h2
            style={{
              margin: "14px 0 0",
              fontFamily: "var(--font-bodoni), serif",
              fontWeight: 500,
              fontSize: "clamp(30px,4.4vw,54px)",
              color: "#fbf4e7",
            }}
          >
            Inside the empire.
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
            gridAutoRows: 200,
            gap: 12,
          }}
        >
          {tiles.map(({ src, alt, span, rowSpan }, i) => (
            <div
              key={i}
              style={{
                position: "relative",
                gridColumn: span,
                gridRow: rowSpan,
                borderRadius: 4,
                overflow: "hidden",
                background: "#141414",
              }}
            >
              <Image
                src={src}
                alt={alt}
                fill
                style={{ objectFit: "cover", transition: "transform .4s ease" }}
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(0,0,0,.45) 0%, transparent 50%)",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
