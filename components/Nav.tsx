"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Nav() {
  const [mobile, setMobile] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const check = () => setMobile(window.innerWidth < 900);

    check();
    window.addEventListener("resize", check);

    return () => window.removeEventListener("resize", check);
  }, []);

  const links = [
    { label: "Experiences", href: "#worlds" },
    { label: "Menu", href: "#menu" },
    { label: "Events", href: "#events" },
    { label: "VIP", href: "#vip" },
    { label: "Visit", href: "#contact" },
  ];

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: "rgba(21,17,11,.72)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(255,255,255,.08)",
      }}
    >
      <div
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "18px clamp(20px,5vw,64px)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Logo */}
        <a
          href="#top"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            color: "#fff",
            textDecoration: "none",
          }}
        >
          <Image
            src="/images/cg-official-logo-scaled.png"
            alt="Creek'n'Greek"
            width={40}
            height={40}
          />

          {!mobile && (
            <>
              <span
                style={{
                  fontFamily: "var(--font-bodoni)",
                  fontSize: 24,
                }}
              >
                Creek'n'Greek
              </span>

              <span
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: "50%",
                  background: "#CAA258",
                }}
              />

              <span
                style={{
                  fontFamily: "var(--font-space-mono)",
                  fontSize: 11,
                  letterSpacing: ".3em",
                  color: "#CAA258",
                }}
              >
                GREEK IMPERIAL
              </span>
            </>
          )}
        </a>

        {/* Desktop Nav */}
        {!mobile && (
          <nav
            style={{
              display: "flex",
              alignItems: "center",
              gap: 28,
            }}
          >
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                style={{
                  color: "#fff",
                  textDecoration: "none",
                  fontFamily: "var(--font-space-mono)",
                  fontSize: 11,
                  letterSpacing: ".18em",
                  textTransform: "uppercase",
                }}
              >
                {item.label}
              </a>
            ))}

            <a
              href="#reserve"
              className="nav-reserve"
              style={{
                padding: "12px 22px",
                background: "#CAA258",
                color: "#15110b",
                textDecoration: "none",
                fontFamily: "var(--font-space-mono)",
                fontSize: 11,
                letterSpacing: ".18em",
                textTransform: "uppercase",
              }}
            >
              Reserve
            </a>

            <a
              href="#dusk"
              style={{
                padding: "12px 22px",
                background: "#15110b",
                color: "#CAA258",
                textDecoration: "none",
                fontFamily: "var(--font-space-mono)",
                fontSize: 11,
                letterSpacing: ".18em",
                textTransform: "uppercase",
              }}
            >
              Nights
            </a>
          </nav>
        )}

        {/* Mobile Burger */}
        {mobile && (
          <button
            onClick={() => setOpen(!open)}
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              color: "#fff",
              padding: 0,
            }}
            aria-label="Toggle navigation"
          >
            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {open ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        )}
      </div>

      {/* Mobile Menu */}
      {mobile && open && (
        <nav
          style={{
            background: "#15110b",
            display: "flex",
            flexDirection: "column",
            padding: 24,
            gap: 20,
            borderTop: "1px solid rgba(255,255,255,.08)",
          }}
        >
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              style={{
                color: "#fff",
                textDecoration: "none",
                fontFamily: "var(--font-space-mono)",
                fontSize: 14,
                letterSpacing: ".18em",
                textTransform: "uppercase",
              }}
            >
              {item.label}
            </a>
          ))}

          <a
            href="#reserve"
            onClick={() => setOpen(false)}
            style={{
              marginTop: 10,
              background: "#CAA258",
              color: "#15110b",
              padding: "14px 20px",
              textAlign: "center",
              textDecoration: "none",
              fontFamily: "var(--font-space-mono)",
              textTransform: "uppercase",
            }}
          >
            Reserve
          </a>

          <a
            href="#dusk"
            onClick={() => setOpen(false)}
            style={{
              marginTop: 10,
              background: "#15110b",
              color: "#CAA258",
              padding: "14px 20px",
              textAlign: "center",
              textDecoration: "none",
              fontFamily: "var(--font-space-mono)",
              textTransform: "uppercase",
            }}
          >
            NIGHTS
          </a>
        </nav>
      )}
    </header>
  );
}
