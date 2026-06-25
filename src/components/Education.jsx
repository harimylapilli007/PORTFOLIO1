import { useEffect, useRef, useState } from 'react'

const EDUCATION = [
  {
    degree: 'B.Tech, Mechanical Engineering',
    institution: 'Gayatri Vidya Parishad College of Engineering',
    location: 'Visakhapatnam',
    type: 'Degree',
    icon: '🎓',
  },
  {
    degree: 'Intermediate Education',
    institution: 'Sri Chaitanya Junior College',
    location: '',
    type: 'Education',
    icon: '📘',
  },
]

const CERTS = [
  {
    title: 'Claude 101',
    issuer: 'Anthropic',
    accent: '#c8102e',
    icon: '◆',
  },
  {
    title: 'React JS',
    issuer: 'NxtWave',
    accent: '#00d4ff',
    icon: '◈',
  },
  {
    title: 'Node JS',
    issuer: 'NxtWave',
    accent: '#00d4ff',
    icon: '◉',
  },
]

function Card({ children, accent = '#c8102e' }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'var(--bg3)',
        border: `1px solid ${hovered ? accent + '40' : 'rgba(255,255,255,0.06)'}`,
        borderRadius: '4px',
        padding: '1.5rem',
        transition: 'all 0.3s ease',
        boxShadow: hovered ? `0 0 30px ${accent}12` : 'none',
        transform: hovered ? 'translateY(-3px)' : 'none',
      }}
    >
      {children}
    </div>
  )
}

export default function Education() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-item').forEach((el, i) => {
              el.style.animation = `fade-up 0.7s ease ${i * 0.1}s both`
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
    <section id="education" ref={sectionRef} style={{
      padding: 'clamp(80px, 12vw, 140px) 0',
      background: 'var(--bg2)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '600px',
        height: '300px',
        background: 'radial-gradient(ellipse at bottom, rgba(0,212,255,0.04), transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container">
        <div className="section-label reveal-item">Background</div>
        <h2 className="reveal-item" style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2rem, 4vw, 3.5rem)',
          fontWeight: 700,
          letterSpacing: '-0.03em',
          marginBottom: '3.5rem',
          lineHeight: 1.05,
        }}>
          Education &<br/>
          <span style={{ color: 'var(--red)' }}>Certifications.</span>
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '2rem',
        }}>
          {/* Education column */}
          <div>
            <p className="reveal-item" style={{
              fontFamily: 'var(--font-display)',
              fontSize: '0.7rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--gray)',
              marginBottom: '1rem',
            }}>Education</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {EDUCATION.map((ed, i) => (
                <div className="reveal-item" key={i}>
                  <Card accent="var(--red)">
                    <div style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.65rem',
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                      color: 'var(--red)',
                      marginBottom: '0.6rem',
                    }}>{ed.type}</div>
                    <h3 style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1rem',
                      fontWeight: 700,
                      marginBottom: '0.4rem',
                    }}>{ed.degree}</h3>
                    <p style={{ color: 'var(--gray)', fontSize: '0.85rem' }}>{ed.institution}</p>
                    {ed.location && (
                      <p style={{ color: 'var(--gray2)', fontSize: '0.78rem', marginTop: '0.2rem' }}>{ed.location}</p>
                    )}
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Certs column */}
          <div>
            <p className="reveal-item" style={{
              fontFamily: 'var(--font-display)',
              fontSize: '0.7rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--gray)',
              marginBottom: '1rem',
            }}>Certifications</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {CERTS.map((cert, i) => (
                <div className="reveal-item" key={i}>
                  <Card accent={cert.accent}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '0.65rem',
                          letterSpacing: '0.15em',
                          textTransform: 'uppercase',
                          color: cert.accent,
                          marginBottom: '0.4rem',
                        }}>Certificate</div>
                        <h3 style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1rem',
                          fontWeight: 700,
                          marginBottom: '0.2rem',
                        }}>{cert.title}</h3>
                        <p style={{ color: 'var(--gray)', fontSize: '0.82rem' }}>{cert.issuer}</p>
                      </div>
                      <span style={{
                        fontSize: '1.6rem',
                        color: cert.accent,
                        opacity: 0.5,
                      }}>{cert.icon}</span>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          #education .container > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
