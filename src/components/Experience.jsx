import { useEffect, useRef, useState } from 'react'

const EXPERIENCE = [
  {
    role: 'Full Stack Developer',
    company: 'Ridhira Group',
    period: '2025 – 2026',
    tagline: 'Multi-vertical wellness & hospitality group; parent of the Ode Spa luxury spa chain.',
    bullets: [
      'Architected and shipped the OdeSpa unified booking engine across four platforms — Android, iOS, website, and WhatsApp bot currently processing ₹5,00,000+ in transaction volume every month.',
      'Designed a single backend API layer powering mobile apps, web platform, and WhatsApp chatbot with consistent slot availability, pricing, and confirmation flows across all surfaces.',
      'Built end-to-end Zoho CRM integration with real-time webhook pipelines, eliminating manual lead entry and keeping customer records in sync across booking platforms.',
      'Engineered the Zoho Books automation stack — auto-invoicing on booking completion, GST-compliant line items with place-of-supply handling, payment reconciliation, and credit notes for cancellations.',
      'Set up CI/CD pipelines on GitHub Actions with automated builds, tests, and deployments to Azure — turning manual releases into one-click, low-risk shipments.',
    ],
  },
]

export default function Experience() {
  const sectionRef = useRef(null)
  const [expanded, setExpanded] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-item').forEach((el, i) => {
              el.style.animation = `fade-up 0.7s ease ${i * 0.12}s both`
            })
          }
        })
      },
      { threshold: 0.1 }
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="experience" ref={sectionRef} style={{
      padding: 'clamp(80px, 12vw, 140px) 0',
      background: 'var(--bg)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Red glow top right */}
      <div style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '350px',
        height: '350px',
        background: 'radial-gradient(ellipse at top right, rgba(200,16,46,0.07), transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container">
        <div className="section-label reveal-item">Work History</div>
        <h2 className="reveal-item" style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2rem, 4vw, 3.5rem)',
          fontWeight: 700,
          letterSpacing: '-0.03em',
          marginBottom: '4rem',
          lineHeight: 1.05,
        }}>
          Where I've<br/>
          <span style={{ color: 'var(--red)' }}>made impact.</span>
        </h2>

        {/* Timeline */}
        <div style={{ position: 'relative', paddingLeft: '2rem' }}>
          {/* Vertical line */}
          <div style={{
            position: 'absolute',
            left: 0,
            top: '16px',
            bottom: '16px',
            width: '1px',
            background: 'linear-gradient(to bottom, var(--red), rgba(200,16,46,0.1))',
          }} />

          {EXPERIENCE.map((exp, i) => (
            <div
              key={i}
              className="reveal-item"
              style={{ marginBottom: '2rem', position: 'relative' }}
            >
              {/* Timeline dot */}
              <div style={{
                position: 'absolute',
                left: '-2.42rem',
                top: '1.1rem',
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: 'var(--red)',
                boxShadow: '0 0 16px rgba(200,16,46,0.6)',
                border: '2px solid var(--bg)',
              }} />

              {/* Card */}
              <div
                onClick={() => setExpanded(expanded === i ? null : i)}
                style={{
                  background: 'var(--bg2)',
                  border: `1px solid ${expanded === i ? 'rgba(200,16,46,0.3)' : 'rgba(255,255,255,0.06)'}`,
                  borderRadius: '4px',
                  padding: '1.8rem 2rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: expanded === i ? '0 0 40px rgba(200,16,46,0.08)' : 'none',
                }}
              >
                {/* Header */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                }}>
                  <div>
                    <h3 style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.3rem',
                      fontWeight: 700,
                      marginBottom: '0.25rem',
                      color: 'var(--white)',
                    }}>{exp.role}</h3>
                    <div style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.85rem',
                      color: 'var(--red)',
                      fontWeight: 500,
                    }}>{exp.company}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.75rem',
                      color: 'var(--gray)',
                      letterSpacing: '0.08em',
                      padding: '0.3rem 0.7rem',
                      border: '1px solid var(--gray2)',
                      borderRadius: '2px',
                    }}>{exp.period}</span>
                    <span style={{
                      color: expanded === i ? 'var(--red)' : 'var(--gray)',
                      fontSize: '1rem',
                      transition: 'transform 0.3s, color 0.3s',
                      display: 'inline-block',
                      transform: expanded === i ? 'rotate(180deg)' : 'rotate(0deg)',
                    }}>▾</span>
                  </div>
                </div>

                <p style={{
                  color: 'var(--gray)',
                  fontSize: '0.85rem',
                  marginTop: '0.7rem',
                  fontStyle: 'italic',
                }}>{exp.tagline}</p>

                {/* Expanded bullets */}
                {expanded === i && (
                  <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                      {exp.bullets.map((b, bi) => (
                        <li key={bi} style={{
                          display: 'flex',
                          gap: '0.8rem',
                          color: 'var(--gray)',
                          fontSize: '0.9rem',
                          lineHeight: 1.7,
                          animation: `fade-up 0.4s ease ${bi * 0.08}s both`,
                        }}>
                          <span style={{ color: 'var(--red)', marginTop: '0.4rem', flexShrink: 0, fontSize: '0.5rem' }}>◆</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
