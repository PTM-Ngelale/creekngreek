"use client";

import { useState } from "react";

const WA_NUMBER = "2347060893264";

const TIME_OPTIONS = [
  "12:00 PM",
  "2:00 PM",
  "4:00 PM",
  "6:00 PM",
  "8:00 PM",
  "9:00 PM",
  "10:00 PM",
  "11:00 PM",
  "12:00 AM",
  "1:00 AM",
  "2:00 AM",
];

const CREEK_AREAS = [
  "Lounge Cubicle",
  "Poolside Cabana",
  "VIP Table",
  "Coconut Bar Seat",
];
const IMP_AREAS = [
  "Club Table",
  "VIP Booth",
  "Bottle-Service Table",
  "Private Suite",
];

type Exp = "creek" | "imperial";

function fmtDate(d: string): string {
  if (!d) return "To confirm";
  try {
    return new Date(d + "T00:00:00").toLocaleDateString("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
    });
  } catch {
    return d;
  }
}

function buildWaHref(
  isImp: boolean,
  area: string,
  date: string,
  time: string,
  party: number,
  name: string,
): string {
  const expLabel = isImp
    ? "Greek Imperial — The Imperial Club"
    : "Creek'n'Greek — Resort & Lounge";
  const lines = [
    "Reservation request — Creek'n'Greek x Greek Imperial",
    "",
    "Experience: " + expLabel,
    "Area: " + (area || "(to confirm)"),
    "Date: " + (date ? fmtDate(date) : "(to confirm)"),
    "Time: " + time,
    "Party: " + party + " guests",
  ];
  if (name) lines.push("Name: " + name);
  lines.push("", "Please confirm availability & quote. Thank you.");
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export default function Reservation() {
  const [exp, setExpState] = useState<Exp>("creek");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("10:00 PM");
  const [party, setParty] = useState(2);
  const [area, setArea] = useState("");
  const [name, setName] = useState("");

  const isImp = exp === "imperial";
  const areas = isImp ? IMP_AREAS : CREEK_AREAS;
  const selBg = isImp ? "#caa258" : "#1b6b8c";

  function handleSetExp(e: Exp) {
    setExpState(e);
    setArea("");
  }
  function incParty() {
    setParty((p) => Math.min(40, p + 1));
  }
  function decParty() {
    setParty((p) => Math.max(1, p - 1));
  }

  const creekT = {
    bg: !isImp ? "#15110b" : "transparent",
    fg: !isImp ? "#f4ede1" : "#6f6451",
    bd: !isImp ? "#15110b" : "rgba(20,16,11,.16)",
  };
  const impT = {
    bg: isImp ? "#0a0a0a" : "transparent",
    fg: isImp ? "#caa258" : "#6f6451",
    bd: isImp ? "#caa258" : "rgba(20,16,11,.16)",
  };

  const waHref = buildWaHref(isImp, area, date, time, party, name);

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontFamily: "var(--font-space-mono), monospace",
    fontSize: 11,
    letterSpacing: ".2em",
    textTransform: "uppercase",
    color: "#8a7c5f",
    marginBottom: 10,
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "15px 16px",
    border: "1px solid rgba(20,16,11,.18)",
    borderRadius: 4,
    background: "#fff",
    color: "#15110b",
    fontSize: 15,
  };

  return (
    <section
      id="reserve"
      style={{
        padding: "clamp(64px,9vw,140px) clamp(20px,5vw,64px)",
        background: "linear-gradient(180deg,#f4ede1 0%,#efe6d6 100%)",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Intro */}
        <div
          style={{
            textAlign: "center",
            maxWidth: "54ch",
            margin: "0 auto clamp(40px,5vw,60px)",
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
            Reservations · Quote-First
          </span>
          <h2
            style={{
              margin: "16px 0 0",
              fontFamily: "var(--font-bodoni), serif",
              fontWeight: 500,
              fontSize: "clamp(32px,4.8vw,60px)",
              lineHeight: 1.02,
              letterSpacing: "-.01em",
            }}
          >
            Reserve in under a minute.
          </h2>
          <p
            style={{
              margin: "18px auto 0",
              maxWidth: "46ch",
              fontFamily: "var(--font-jost), sans-serif",
              fontWeight: 300,
              fontSize: 16,
              lineHeight: 1.7,
              color: "#6f6451",
            }}
          >
            Tell us the shape of your night. We confirm availability and the
            quote with you on WhatsApp — no payment to request.
          </p>
        </div>

        {/* Two-column grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
            gap: "clamp(20px,2.6vw,34px)",
            alignItems: "start",
          }}
        >
          {/* ── Form card ── */}
          <div
            style={{
              background: "#fbf6ec",
              border: "1px solid rgba(20,16,11,.08)",
              borderRadius: 6,
              padding: "clamp(24px,3vw,40px)",
              boxShadow: "0 30px 60px -40px rgba(20,16,11,.5)",
            }}
          >
            {/* Experience */}
            <label style={{ ...labelStyle, marginBottom: 12 }}>
              Experience
            </label>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 12,
                marginBottom: 26,
              }}
            >
              <button
                onClick={() => handleSetExp("creek")}
                style={{
                  cursor: "pointer",
                  textAlign: "left",
                  padding: "18px 20px",
                  borderRadius: 4,
                  border: `1px solid ${creekT.bd}`,
                  background: creekT.bg,
                  color: creekT.fg,
                  transition: "all .2s",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-bodoni), serif",
                    fontSize: 19,
                    display: "block",
                  }}
                >
                  Creek&apos;n&apos;Greek
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-space-mono), monospace",
                    fontSize: 10,
                    letterSpacing: ".16em",
                    textTransform: "uppercase",
                    opacity: 0.8,
                  }}
                >
                  Resort &amp; Lounge
                </span>
              </button>
              <button
                onClick={() => handleSetExp("imperial")}
                style={{
                  cursor: "pointer",
                  textAlign: "left",
                  padding: "18px 20px",
                  borderRadius: 4,
                  border: `1px solid ${impT.bd}`,
                  background: impT.bg,
                  color: impT.fg,
                  transition: "all .2s",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-bodoni), serif",
                    fontSize: 19,
                    display: "block",
                  }}
                >
                  Greek Imperial
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-space-mono), monospace",
                    fontSize: 10,
                    letterSpacing: ".16em",
                    textTransform: "uppercase",
                    opacity: 0.8,
                  }}
                >
                  The Imperial Club
                </span>
              </button>
            </div>

            {/* Date + Time */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))",
                gap: 16,
                marginBottom: 26,
              }}
            >
              <div>
                <label style={labelStyle}>Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Time</label>
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  style={{ ...inputStyle, appearance: "none" }}
                >
                  {TIME_OPTIONS.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Party size */}
            <label style={labelStyle}>Party Size</label>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                marginBottom: 26,
              }}
            >
              <button
                onClick={decParty}
                style={{
                  cursor: "pointer",
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  border: "1px solid rgba(20,16,11,.2)",
                  background: "#fff",
                  fontSize: 22,
                  color: "#15110b",
                  lineHeight: 1,
                  flexShrink: 0,
                }}
              >
                −
              </button>
              <span
                style={{
                  fontFamily: "var(--font-bodoni), serif",
                  fontSize: 30,
                  minWidth: 64,
                  textAlign: "center",
                }}
              >
                {party}
              </span>
              <button
                onClick={incParty}
                style={{
                  cursor: "pointer",
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  border: "1px solid rgba(20,16,11,.2)",
                  background: "#fff",
                  fontSize: 22,
                  color: "#15110b",
                  lineHeight: 1,
                  flexShrink: 0,
                }}
              >
                +
              </button>
              <span
                style={{
                  fontFamily: "var(--font-jost), sans-serif",
                  fontWeight: 300,
                  fontSize: 14,
                  color: "#8a7c5f",
                }}
              >
                guests
              </span>
            </div>

            {/* Area chips */}
            <label style={{ ...labelStyle, marginBottom: 12 }}>Area</label>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 10,
                marginBottom: 26,
              }}
            >
              {areas.map((a) => {
                const sel = a === area;
                return (
                  <button
                    key={a}
                    onClick={() => setArea(a)}
                    style={{
                      cursor: "pointer",
                      padding: "13px 18px",
                      borderRadius: 40,
                      border: `1px solid ${sel ? selBg : "rgba(20,16,11,.18)"}`,
                      background: sel ? selBg : "transparent",
                      color: sel ? "#fff" : "#3a3328",
                      fontFamily: "var(--font-space-mono), monospace",
                      fontSize: 11,
                      letterSpacing: ".12em",
                      textTransform: "uppercase",
                      transition: "all .18s",
                    }}
                  >
                    {a}
                  </button>
                );
              })}
            </div>

            {/* Name */}
            <label style={labelStyle}>Name on the reservation</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              style={inputStyle}
            />
          </div>

          {/* ── Summary aside ── */}
          <aside
            style={{
              position:
                typeof window !== "undefined" && window.innerWidth < 900
                  ? "static"
                  : "sticky",
              top: 24,
              background: "#15110b",
              borderRadius: 6,
              padding: "clamp(24px,2.6vw,34px)",
              color: "#f3ead9",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-space-mono), monospace",
                fontSize: 11,
                letterSpacing: ".24em",
                textTransform: "uppercase",
                color: "#caa258",
              }}
            >
              Your Request
            </span>
            <div
              style={{
                height: 1,
                background: "rgba(243,234,217,.14)",
                margin: "20px 0 22px",
              }}
            />
            <dl style={{ margin: 0, display: "grid", gap: 18 }}>
              {[
                {
                  key: "Experience",
                  val: isImp ? "Greek Imperial" : "Creek'n'Greek",
                  serif: true,
                },
                { key: "Date", val: fmtDate(date) },
                { key: "Time", val: time },
                { key: "Party", val: `${party} guests` },
                { key: "Area", val: area || "To confirm" },
              ].map(({ key, val, serif }) => (
                <div
                  key={key}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 14,
                    alignItems: "baseline",
                  }}
                >
                  <dt
                    style={{
                      fontFamily: "var(--font-space-mono), monospace",
                      fontSize: 10,
                      letterSpacing: ".16em",
                      textTransform: "uppercase",
                      color: "#8a7f63",
                    }}
                  >
                    {key}
                  </dt>
                  <dd
                    style={{
                      margin: 0,
                      fontFamily: serif
                        ? "var(--font-bodoni), serif"
                        : "var(--font-jost), sans-serif",
                      fontSize: serif ? 17 : 16,
                      textAlign: "right",
                    }}
                  >
                    {val}
                  </dd>
                </div>
              ))}
            </dl>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="wa-btn"
              style={{
                marginTop: 28,
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 11,
                padding: "18px 22px",
                background: "#caa258",
                color: "#15110b",
                fontFamily: "var(--font-space-mono), monospace",
                fontSize: 12,
                letterSpacing: ".16em",
                textTransform: "uppercase",
                borderRadius: 3,
                transition: "background .2s",
              }}
            >
              Request on WhatsApp →
            </a>
            <p
              style={{
                margin: "16px 0 0",
                fontFamily: "var(--font-jost), sans-serif",
                fontWeight: 300,
                fontSize: 12.5,
                lineHeight: 1.6,
                color: "#8a7f63",
                textAlign: "center",
              }}
            >
              Opens a pre-filled message. A host confirms availability &amp;
              quote.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
