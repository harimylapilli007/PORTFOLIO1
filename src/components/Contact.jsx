import { useEffect, useRef, useState } from 'react'

const SOCIALS = [
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'in' },
  { label: 'GitHub', href: 'https://github.com', icon: 'gh' },
  { label: 'Email', href: 'mailto:harimylapilli007@gmail.com', icon: '@' },
]

function InputField({ label, type = 'text', required, multiline }) {
  const [focused, setFocused] = useState(false)
  const [value, setValue] = useState('')

  const inputStyle = {
    width: '100%',
    background: 'transparent',
    border: 'none',
    outline: 'none',
    color: 'var(--white)',
    fontFamily: 'var(--font-body)',
    fontSize: '0.95rem',
    padding: '0',
    resize: 'none',
    minHeight: multiline ? '100px' : 'auto',
  }

  return (
    <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
      <label style={{
        display: 'block',
        fontFamily: 'var(--font-display)',
        fontSize: '0.68rem',
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
        color: focused ? 'var(--cyan)' : 'var(--gray)',
        marginBottom: '0.5rem',
        transition: 'color 0.2s',
      }}>{label}{required && <span style={{ color: 'var(--red)' }}> *</span>}</label>

      <div style={{
        borderBottom: `1px solid ${focused ? 'var(--cyan)' : 'rgba(255,255,255,0.12)'}`,
        paddingBottom: '0.6rem',
        transition: 'border-color 0.2s',
        position: 'relative',
      }}>
        {multiline ? (
          <textarea
            value={value}
            onChange={e => setValue(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            style={inputStyle}
            required={required}
          />
        ) : (
          <input
            type={type}
            value={value}
            onChange={e => setValue(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            style={inputStyle}
            required={required}
          />
        )}
        {/* Animated underline */}
        <div style={{
          position: 'absolute',
          bottom: '-1px',
          left: 0,
          height: '2px',
          background: 'var(--cyan)',
          width: focused ? '100%' : '0%',
          transition: 'width 0.3s ease',
          boxShadow: '0 0 10px var(--cyan)',
        }} />
      </div>
    </div>
  )
}

export default function Contact() {
  const sectionRef = useRef(null)
  const [submitted, setSubmitted] = useState(false)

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

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <section id="contact" ref={sectionRef} style={{
        padding: 'clamp(80px, 12vw, 140px) 0',
        background: 'var(--bg)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Large background text */}
        <div style={{
          position: 'absolute',
          bottom: '-60px',
          left: '50%',
          transform: 'translateX(-50%)',
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(80px, 18vw, 200px)',
          fontWeight: 700,
          letterSpacing: '-0.05em',
          color: 'rgba(200,16,46,0.03)',
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
          userSelect: 'none',
        }}>CONTACT</div>

        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(ellipse, rgba(200,16,46,0.04), transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '5rem',
            alignItems: 'start',
          }}>
            {/* Left: info */}
            <div>
              <div className="section-label reveal-item">Get in Touch</div>
              <h2 className="reveal-item" style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
                marginBottom: '1.5rem',
                lineHeight: 1.05,
              }}>
                Let's build<br/>
                <span style={{ color: 'var(--red)' }}>something real.</span>
              </h2>

              <p className="reveal-item" style={{
                color: 'var(--gray)',
                lineHeight: 1.8,
                fontSize: '0.95rem',
                marginBottom: '3rem',
                maxWidth: '400px',
              }}>
                I'm open to full-time roles, contract work, and interesting problems 
                that involve building systems at scale. Let's talk.
              </p>

              <div className="reveal-item" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '3rem' }}>
                {[
                  { label: 'Phone', value: '+91 99635 76946', href: 'tel:+919963576946' },
                  { label: 'Email', value: 'harimylapilli007@gmail.com', href: 'mailto:harimylapilli007@gmail.com' },
                ].map(item => (
                  <div key={item.label}>
                    <span style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.65rem',
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      color: 'var(--gray2)',
                      display: 'block',
                      marginBottom: '0.2rem',
                    }}>{item.label}</span>
                    <a href={item.href} style={{
                      color: 'var(--white)',
                      fontSize: '0.95rem',
                      transition: 'color 0.2s',
                    }}
                    onMouseEnter={e => e.target.style.color = 'var(--cyan)'}
                    onMouseLeave={e => e.target.style.color = 'var(--white)'}
                    >{item.value}</a>
                  </div>
                ))}
              </div>

              {/* Social links */}
              <div className="reveal-item" style={{ display: 'flex', gap: '0.8rem' }}>
                {SOCIALS.map(s => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      width: '40px',
                      height: '40px',
                      border: '1px solid var(--gray2)',
                      borderRadius: '2px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      color: 'var(--gray)',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = 'var(--red)'
                      e.currentTarget.style.color = 'var(--red)'
                      e.currentTarget.style.boxShadow = '0 0 16px rgba(200,16,46,0.3)'
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = 'var(--gray2)'
                      e.currentTarget.style.color = 'var(--gray)'
                      e.currentTarget.style.boxShadow = 'none'
                    }}
                    title={s.label}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Right: form */}
            <div className="reveal-item">
              {submitted ? (
                <div style={{
                  background: 'var(--bg2)',
                  border: '1px solid rgba(200,16,46,0.3)',
                  borderRadius: '4px',
                  padding: '3rem',
                  textAlign: 'center',
                  animation: 'fade-up 0.5s ease both',
                }}>
                  <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>✓</div>
                  <h3 style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.3rem',
                    fontWeight: 700,
                    color: 'var(--red)',
                    marginBottom: '0.5rem',
                  }}>Message sent.</h3>
                  <p style={{ color: 'var(--gray)', fontSize: '0.9rem' }}>
                    I'll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  style={{
                    background: 'var(--bg2)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '4px',
                    padding: '2.5rem',
                  }}
                >
                  <InputField label="Your Name" required />
                  <InputField label="Email Address" type="email" required />
                  <InputField label="Subject" />
                  <InputField label="Message" multiline required />

                  <button
                    type="submit"
                    style={{
                      width: '100%',
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      padding: '1rem',
                      background: 'var(--red)',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '2px',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      boxShadow: '0 0 30px rgba(200,16,46,0.3)',
                    }}
                    onMouseEnter={e => e.currentTarget.style.boxShadow = '0 0 50px rgba(200,16,46,0.6)'}
                    onMouseLeave={e => e.currentTarget.style.boxShadow = '0 0 30px rgba(200,16,46,0.3)'}
                  >
                    Send Message →
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        padding: '2rem',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        background: 'var(--bg)',
      }}>
        <div className="container" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
        }}>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: '0.85rem',
            fontWeight: 700,
            color: 'var(--white)',
          }}>
            HM<span style={{ color: 'var(--red)' }}>.</span>
          </span>

          <p style={{ fontSize: '0.78rem', color: 'var(--gray2)' }}>
            © 2025 Harish Mailapally. Built with React + Vite.
          </p>

          <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
            <div style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: '#22c55e',
              animation: 'pulse-red 2s ease infinite',
            }} />
            <span style={{ fontSize: '0.75rem', color: 'var(--gray)' }}>Open to opportunities</span>
          </div>
        </div>
      </footer>

      <style>{`
        @media (max-width: 768px) {
          #contact .container > div { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </>
  )
}
