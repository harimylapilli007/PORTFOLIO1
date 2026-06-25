import { useEffect, useRef } from 'react'

export default function About() {
  const sectionRef = useRef(null)
  const cardRef = useRef(null)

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
      { threshold: 0.15 }
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  // 3D tilt effect on card
  useEffect(() => {
    const card = cardRef.current
    if (!card) return

    const handler = (e) => {
      const rect = card.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      card.style.transform = `perspective(600px) rotateX(${-y * 12}deg) rotateY(${x * 12}deg)`
    }
    const reset = () => {
      card.style.transform = 'perspective(600px) rotateX(0deg) rotateY(0deg)'
    }
    card.addEventListener('mousemove', handler)
    card.addEventListener('mouseleave', reset)
    return () => {
      card.removeEventListener('mousemove', handler)
      card.removeEventListener('mouseleave', reset)
    }
  }, [])

  return (
    <section id="about" ref={sectionRef} style={{
      padding: 'clamp(80px, 12vw, 140px) 0',
      background: 'var(--bg2)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Corner accent */}
      <div style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '300px',
        height: '300px',
        background: 'radial-gradient(ellipse at top right, rgba(200,16,46,0.08), transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>

        {/* Left: text */}
        <div>
          <div className="section-label reveal-item">About Me</div>

          <h2 className="reveal-item" style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            fontWeight: 700,
            letterSpacing: '-0.03em',
            marginBottom: '1.5rem',
            lineHeight: 1.05,
          }}>
            I build systems that<br/>
            <span style={{ color: 'var(--red)' }}>move real money.</span>
          </h2>

          <p className="reveal-item" style={{
            color: 'var(--gray)',
            lineHeight: 1.85,
            marginBottom: '1.2rem',
            fontSize: '0.97rem',
          }}>
            Full-stack developer with 1+ year shipping production systems under real load. 
            My flagship project — the OdeSpa unified booking engine — runs across Android, iOS, 
            web, and WhatsApp from a single API layer, handling 5L+ in monthly transactions.
          </p>

          <p className="reveal-item" style={{
            color: 'var(--gray)',
            lineHeight: 1.85,
            marginBottom: '2rem',
            fontSize: '0.97rem',
          }}>
            I'm drawn to the messy intersection of product and infrastructure: designing APIs 
            that serve four surfaces simultaneously, automating Zoho Books so accountants never 
            touch a booking entry, and wiring up GitHub Actions pipelines so deployments are boring.
          </p>

          <div className="reveal-item" style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
            {['+91 99635 76946', 'harimylapilli007@gmail.com'].map(t => (
              <span key={t} style={{
                fontSize: '0.78rem',
                padding: '0.4rem 0.9rem',
                border: '1px solid var(--gray2)',
                color: 'var(--gray)',
                borderRadius: '2px',
                fontFamily: 'var(--font-display)',
                letterSpacing: '0.04em',
              }}>{t}</span>
            ))}
          </div>
        </div>

        {/* Right: tilt card */}
        <div className="reveal-item" style={{ display: 'flex', justifyContent: 'center' }}>
          <div
            ref={cardRef}
            style={{
              width: '320px',
              maxWidth: '100%',
              background: 'var(--bg3)',
              border: '1px solid rgba(200,16,46,0.2)',
              borderRadius: '4px',
              padding: '2.5rem',
              transition: 'transform 0.15s ease',
              boxShadow: '0 0 60px rgba(200,16,46,0.08)',
              cursor: 'default',
            }}
          >
            {/* Avatar placeholder */}
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--red), #660010)',
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-display)',
              fontSize: '1.8rem',
              fontWeight: 700,
              color: '#fff',
              boxShadow: '0 0 30px rgba(200,16,46,0.4)',
            }}>HM</div>

            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.3rem',
              fontWeight: 700,
              marginBottom: '0.3rem',
            }}>Harish Mailapally</h3>
            <p style={{ color: 'var(--red)', fontSize: '0.82rem', marginBottom: '1.5rem', fontFamily: 'var(--font-display)' }}>
              Full-Stack Developer
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              {[
                { icon: '◆', label: 'Hyderabad, India' },
                { icon: '◆', label: 'Open to Remote' },
                { icon: '◆', label: '1+ yr Production Exp.' },
              ].map(row => (
                <div key={row.label} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <span style={{ color: 'var(--red)', fontSize: '0.5rem' }}>{row.icon}</span>
                  <span style={{ color: 'var(--gray)', fontSize: '0.85rem' }}>{row.label}</span>
                </div>
              ))}
            </div>

            {/* Glow corner */}
            <div style={{
              position: 'absolute',
              top: '-1px',
              right: '-1px',
              width: '60px',
              height: '60px',
              borderTop: '2px solid var(--red)',
              borderRight: '2px solid var(--red)',
              borderRadius: '0 4px 0 0',
              pointerEvents: 'none',
            }} />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #about .container { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  )
}
