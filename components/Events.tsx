import Image from 'next/image'

const events = [
  { day: '04', month: 'JUL', tag: 'Saturday · Headline', title: 'Gold Rush — Live Sets', img: '/party.jpg' },
  { day: '11', month: 'JUL', tag: 'Friday · Members',    title: 'Aegean After Dark',      img: '/party2.png' },
  { day: '18', month: 'JUL', tag: 'Saturday · Shoot Night', title: 'Imperial Cinema',     img: '/party.jpg' },
]

export default function Events() {
  return (
    <section
      id="events"
      style={{
        padding:
          'clamp(40px,6vw,90px) clamp(20px,5vw,64px) clamp(60px,8vw,130px)',
        background: '#0a0a0a',
        color: '#f3ead9',
      }}
    >
      <div style={{ maxWidth: 1180, margin: '0 auto' }}>
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 24,
            flexWrap: 'wrap',
            marginBottom: 'clamp(34px,4vw,56px)',
          }}
        >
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
              Upcoming Nights
            </span>
            <h2
              style={{
                margin: '14px 0 0',
                fontFamily: 'var(--font-bodoni), serif',
                fontWeight: 500,
                fontSize: 'clamp(30px,4.4vw,54px)',
                lineHeight: 1.02,
                color: '#fbf4e7',
              }}
            >
              The Imperial calendar.
            </h2>
          </div>
          <a
            href="#contact"
            style={{
              textDecoration: 'none',
              fontFamily: 'var(--font-space-mono), monospace',
              fontSize: 12,
              letterSpacing: '.16em',
              textTransform: 'uppercase',
              color: '#c9a14a',
              borderBottom: '1px solid rgba(201,161,74,.5)',
              paddingBottom: 5,
            }}
          >
            Guest list →
          </a>
        </div>

        {/* Event rows */}
        <div style={{ display: 'grid', gap: 14 }}>
          {events.map(({ day, month, tag, title, img }) => (
            <article
              key={title}
              className="event-row"
              style={{
                position: 'relative',
                display: 'grid',
                gridTemplateColumns: 'auto 1fr auto',
                gap: 'clamp(18px,3vw,44px)',
                alignItems: 'center',
                padding: 'clamp(20px,2.4vw,30px)',
                background: '#111',
                border: '1px solid rgba(201,161,74,.16)',
                borderRadius: 4,
                overflow: 'hidden',
              }}
            >
              <Image
                src={img}
                alt={title}
                fill
                style={{ objectFit: 'cover', opacity: 0.12 }}
                sizes="(max-width: 768px) 100vw, 1180px"
              />
              <div style={{ textAlign: 'center', minWidth: 62 }}>
                <div
                  style={{
                    fontFamily: 'var(--font-bodoni), serif',
                    fontSize: 40,
                    lineHeight: 1,
                    color: '#fbf4e7',
                  }}
                >
                  {day}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-space-mono), monospace',
                    fontSize: 11,
                    letterSpacing: '.2em',
                    color: '#c9a14a',
                  }}
                >
                  {month}
                </div>
              </div>

              <div
                style={{
                  borderLeft: '1px solid rgba(201,161,74,.2)',
                  paddingLeft: 'clamp(18px,3vw,40px)',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-space-mono), monospace',
                    fontSize: 10,
                    letterSpacing: '.22em',
                    textTransform: 'uppercase',
                    color: '#8a7f63',
                  }}
                >
                  {tag}
                </div>
                <h3
                  style={{
                    margin: '8px 0 0',
                    fontFamily: 'var(--font-bodoni), serif',
                    fontWeight: 500,
                    fontSize: 'clamp(22px,2.6vw,32px)',
                    color: '#fbf4e7',
                  }}
                >
                  {title}
                </h3>
              </div>

              <a
                href="#reserve"
                className="event-table-btn"
                style={{
                  textDecoration: 'none',
                  whiteSpace: 'nowrap',
                  padding: '13px 22px',
                  border: '1px solid rgba(201,161,74,.45)',
                  color: '#f3ead9',
                  fontFamily: 'var(--font-space-mono), monospace',
                  fontSize: 11,
                  letterSpacing: '.16em',
                  textTransform: 'uppercase',
                  borderRadius: 2,
                  transition: 'background .18s, color .18s',
                }}
              >
                Table
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
