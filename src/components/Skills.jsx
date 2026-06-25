import { useEffect, useRef, useState } from 'react'

const SKILL_GROUPS = [
  {
    category: 'Languages',
    color: '#c8102e',
    skills: ['JavaScript', 'TypeScript', 'Python', 'Node.js', 'Dart'],
  },
  {
    category: 'Frontend',
    color: '#c8102e',
    skills: ['React.js', 'HTML5', 'CSS3', 'Bootstrap', 'Responsive Design'],
  },
  {
    category: 'Mobile',
    color: '#00d4ff',
    skills: ['Flutter', 'Android (native)', 'iOS', 'Cross-Platform'],
  },
  {
    category: 'Backend',
    color: '#00d4ff',
    skills: ['Express.js', 'REST API Design', 'Webhook Architecture', 'Event-Driven Sync'],
  },
  {
    category: 'Cloud & DevOps',
    color: '#c8102e',
    skills: ['Microsoft Azure', 'Docker', 'GitHub Actions', 'CI/CD Pipelines', 'App Service', 'Azure Functions'],
  },
  {
    category: 'Databases',
    color: '#00d4ff',
    skills: ['PostgreSQL', 'SQLite', 'MongoDB'],
  },
  {
    category: 'Integrations',
    color: '#c8102e',
    skills: ['Zenoti API', 'Zoho CRM API', 'Zoho Books API', 'Zoho Analytics', 'Gupshup WhatsApp API', 'Payment Gateways'],
  },
  {
    category: 'Tools',
    color: '#00d4ff',
    skills: ['Git', 'GitHub', 'Android Studio', 'Postman', 'Figma'],
  },
]

function SkillBadge({ skill, color }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontFamily: 'var(--font-display)',
        fontSize: '0.8rem',
        fontWeight: 500,
        padding: '0.45rem 0.9rem',
        border: `1px solid ${hovered ? color : 'rgba(255,255,255,0.07)'}`,
        color: hovered ? color : 'var(--gray)',
        borderRadius: '2px',
        cursor: 'default',
        transition: 'all 0.2s ease',
        background: hovered ? `${color}10` : 'transparent',
        boxShadow: hovered ? `0 0 16px ${color}30` : 'none',
        whiteSpace: 'nowrap',
      }}
    >
      {skill}
    </div>
  )
}

export default function Skills() {
  const sectionRef = useRef(null)
  const [activeGroup, setActiveGroup] = useState(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-item').forEach((el, i) => {
              el.style.animation = `fade-up 0.7s ease ${i * 0.08}s both`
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
    <section id="skills" ref={sectionRef} style={{
      padding: 'clamp(80px, 12vw, 140px) 0',
      background: 'var(--bg)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background accent */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '400px',
        height: '400px',
        background: 'radial-gradient(ellipse at bottom left, rgba(0,212,255,0.05), transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container">
        <div className="section-label reveal-item">Tech Arsenal</div>
        <h2 className="reveal-item" style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2rem, 4vw, 3.5rem)',
          fontWeight: 700,
          letterSpacing: '-0.03em',
          marginBottom: '1rem',
        }}>
          Built with the<br/>
          <span style={{ color: 'var(--red)' }}>right tools.</span>
        </h2>
        <p className="reveal-item" style={{
          color: 'var(--gray)',
          maxWidth: '500px',
          lineHeight: 1.8,
          marginBottom: '4rem',
          fontSize: '0.95rem',
        }}>
          Hover over a category to explore the stack. Built across the full layer — from native mobile to cloud infra.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.5rem',
        }}>
          {SKILL_GROUPS.map((group, gi) => (
            <div
              key={group.category}
              className="reveal-item"
              onMouseEnter={() => setActiveGroup(gi)}
              onMouseLeave={() => setActiveGroup(null)}
              style={{
                background: activeGroup === gi ? 'var(--bg3)' : 'var(--bg2)',
                border: `1px solid ${activeGroup === gi ? group.color + '40' : 'rgba(255,255,255,0.06)'}`,
                borderRadius: '4px',
                padding: '1.5rem',
                transition: 'all 0.3s ease',
                boxShadow: activeGroup === gi ? `0 0 40px ${group.color}15` : 'none',
                cursor: 'default',
              }}
            >
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                marginBottom: '1rem',
              }}>
                <div style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: group.color,
                  boxShadow: `0 0 8px ${group.color}`,
                  animation: activeGroup === gi ? 'pulse-red 1s ease infinite' : 'none',
                }} />
                <span style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: activeGroup === gi ? group.color : 'var(--gray)',
                  transition: 'color 0.2s',
                }}>
                  {group.category}
                </span>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {group.skills.map(skill => (
                  <SkillBadge key={skill} skill={skill} color={group.color} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
