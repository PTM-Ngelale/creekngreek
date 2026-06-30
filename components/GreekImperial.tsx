import Image from 'next/image'

export default function GreekImperial() {
  return (
    <section
      id="imperial"
      style={{
        position: 'relative',
        padding: 'clamp(60px,8vw,130px) clamp(20px,5vw,64px)',
        background: '#0a0a0a',
        color: '#f3ead9',
      }}
    >
      <div
        style={{
          maxWidth: 1180,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))',
          gap: 'clamp(28px,4vw,60px)',
          alignItems: 'center',
        }}
      >
        {/* Copy */}
        <div>
          <span
            style={{
              fontFamily: 'var(--font-space-mono), monospace',
              fontSize: 12,
              letterSpacing: '.3em',
              textTransform: 'uppercase',
              color: '#c9a14a',
            }}
          >
            The Imperial Club
          </span>
          <h2
            style={{
              margin: '18px 0 0',
              fontFamily: 'var(--font-bodoni), serif',
              fontWeight: 500,
              fontSize: 'clamp(34px,5vw,66px)',
              lineHeight: 1.02,
              letterSpacing: '-.01em',
              color: '#fbf4e7',
            }}
          >
            Where Port Harcourt&apos;s
            <br />
            <span style={{ fontStyle: 'italic', color: '#e9cf95' }}>best nights</span> are made.
          </h2>
          <p
            style={{
              margin: '24px 0 0',
              maxWidth: '46ch',
              fontFamily: 'var(--font-jost), sans-serif',
              fontWeight: 300,
              fontSize: 16.5,
              lineHeight: 1.75,
              color: '#b7ad95',
            }}
          >
            A premium, members-style entertainment venue and event space — the chosen room for
            high-profile nights and music-video shoots. Gold on black, cinematic light, and a sound
            system built for the moment.
          </p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 34 }}>
            <a
              href="#events"
              className="btn-gold"
              style={{
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '17px 30px',
                background: '#caa258',
                color: '#0a0a0a',
                fontFamily: 'var(--font-space-mono), monospace',
                fontSize: 12,
                letterSpacing: '.18em',
                textTransform: 'uppercase',
                borderRadius: 2,
                transition: 'background .2s',
              }}
            >
              See upcoming nights
            </a>
            <a
              href="#vip"
              className="imperial-outline"
              style={{
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '17px 30px',
                border: '1px solid rgba(201,161,74,.45)',
                color: '#f3ead9',
                fontFamily: 'var(--font-space-mono), monospace',
                fontSize: 12,
                letterSpacing: '.18em',
                textTransform: 'uppercase',
                borderRadius: 2,
                transition: 'border-color .2s',
              }}
            >
              Bottle &amp; VIP
            </a>
          </div>
        </div>

        {/* Club image */}
        <div
          style={{
            position: 'relative',
            aspectRatio: '4/5',
            borderRadius: 5,
            overflow: 'hidden',
            border: '1px solid rgba(201,161,74,.2)',
          }}
        >
          <Image
            src="/ambiance.png"
            alt="Greek Imperial Club Interior"
            fill
            style={{ objectFit: 'cover' }}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(90% 70% at 50% 0%,rgba(201,161,74,.16),transparent 60%)',
            }}
          />
        </div>
      </div>
    </section>
  )
}
