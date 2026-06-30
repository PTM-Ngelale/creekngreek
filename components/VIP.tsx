const WA_NUMBER = '2347060893264'
const VIP_HREF =
  `https://wa.me/${WA_NUMBER}?text=` +
  encodeURIComponent(
    "Hello — I'd like details on bottle service & VIP packages at Greek Imperial."
  )

const packages = [
  {
    tier: 'Entry',
    name: 'Creek Reserve',
    desc: 'Lounge cubicle for up to 6, two signature bottles, dedicated host.',
    highlight: false,
  },
  {
    tier: 'Signature',
    name: 'Aegean Gold',
    desc: 'VIP booth for up to 10, premium spirits, mixers & Shark Kitchen platter.',
    highlight: true,
  },
  {
    tier: 'Exclusive',
    name: 'Imperial Magnum',
    desc: 'Private suite, magnum presentations, full host team & stage-side view.',
    highlight: false,
  },
]

export default function VIP() {
  return (
    <section
      id="vip"
      style={{
        padding: 'clamp(60px,8vw,130px) clamp(20px,5vw,64px)',
        background: '#0c0c0c',
        color: '#f3ead9',
        borderTop: '1px solid rgba(201,161,74,.12)',
      }}
    >
      <div style={{ maxWidth: 1180, margin: '0 auto' }}>
        {/* Intro */}
        <div
          style={{
            textAlign: 'center',
            maxWidth: '52ch',
            margin: '0 auto clamp(40px,5vw,64px)',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-space-mono), monospace',
              fontSize: 12,
              letterSpacing: '.3em',
              textTransform: 'uppercase',
              color: '#c9a14a',
            }}
          >
            Bottle Service &amp; VIP
          </span>
          <h2
            style={{
              margin: '16px 0 0',
              fontFamily: 'var(--font-bodoni), serif',
              fontWeight: 500,
              fontSize: 'clamp(32px,4.8vw,58px)',
              lineHeight: 1.02,
              color: '#fbf4e7',
            }}
          >
            Packages for the inner circle.
          </h2>
          <p
            style={{
              margin: '18px auto 0',
              maxWidth: '46ch',
              fontFamily: 'var(--font-jost), sans-serif',
              fontWeight: 300,
              fontSize: 16,
              lineHeight: 1.7,
              color: '#b7ad95',
            }}
          >
            Reserve a table with bottles, a host, and the best sightline in the room. Tell us the
            occasion — we tailor the rest.
          </p>
        </div>

        {/* Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))',
            gap: 'clamp(16px,2vw,24px)',
          }}
        >
          {packages.map(({ tier, name, desc, highlight }) => (
            <article
              key={name}
              style={{
                background: highlight
                  ? 'linear-gradient(180deg,#1a1407,#0e0e0e)'
                  : '#111',
                border: `1px solid ${highlight ? 'rgba(201,161,74,.5)' : 'rgba(201,161,74,.18)'}`,
                borderRadius: 5,
                padding: 'clamp(28px,3vw,40px)',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
              }}
            >
              {highlight && (
                <span
                  style={{
                    position: 'absolute',
                    top: 18,
                    right: 18,
                    fontFamily: 'var(--font-space-mono), monospace',
                    fontSize: 9,
                    letterSpacing: '.2em',
                    textTransform: 'uppercase',
                    color: '#0a0a0a',
                    background: '#caa258',
                    padding: '5px 10px',
                    borderRadius: 30,
                  }}
                >
                  Most Loved
                </span>
              )}
              <span
                style={{
                  fontFamily: 'var(--font-space-mono), monospace',
                  fontSize: 11,
                  letterSpacing: '.2em',
                  textTransform: 'uppercase',
                  color: highlight ? '#c9a14a' : '#8a7f63',
                }}
              >
                {tier}
              </span>
              <h3
                style={{
                  margin: '12px 0 0',
                  fontFamily: 'var(--font-bodoni), serif',
                  fontWeight: 500,
                  fontSize: 30,
                  color: '#fbf4e7',
                }}
              >
                {name}
              </h3>
              <p
                style={{
                  margin: '14px 0 0',
                  fontFamily: 'var(--font-jost), sans-serif',
                  fontWeight: 300,
                  fontSize: 15,
                  lineHeight: 1.7,
                  color: highlight ? '#cdc2a6' : '#b7ad95',
                  flex: 1,
                }}
              >
                {desc}
              </p>
              <a
                href={VIP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className={highlight ? 'vip-gold-btn' : 'vip-outline-btn'}
                style={{
                  marginTop: 26,
                  textDecoration: 'none',
                  textAlign: 'center',
                  padding: 15,
                  ...(highlight
                    ? {
                        background: '#caa258',
                        color: '#0a0a0a',
                      }
                    : {
                        border: '1px solid rgba(201,161,74,.45)',
                        color: '#f3ead9',
                      }),
                  fontFamily: 'var(--font-space-mono), monospace',
                  fontSize: 11,
                  letterSpacing: '.16em',
                  textTransform: 'uppercase',
                  borderRadius: 2,
                  transition: 'background .18s, color .18s',
                }}
              >
                Inquire
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
