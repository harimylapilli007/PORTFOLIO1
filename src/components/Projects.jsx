import { useEffect, useRef, useState } from 'react'

const PROJECTS = [
  {
    id: 'booking-engine',
    num: '01',
    title: 'OdeSpa Multi-Platform\nBooking Engine',
    tagline: 'One API. Four surfaces. ₹5L+ monthly.',
    stack: ['Flutter', 'React.js', 'Node.js', 'Express', 'Azure', 'Zenoti'],
    description: 'Unified booking system serving Android, iOS, web, and WhatsApp from a single API layer — one source of truth for services, slots, and bookings. Real-time slot availability, payment processing, and booking confirmation flows across all four channels.',
    metrics: [
      { val: '₹5L+', label: 'Monthly Volume' },
      { val: '4', label: 'Platforms' },
      { val: '1', label: 'API Layer' },
    ],
    accent: '#c8102e',
    icon: '⬡',
    platforms: ['Android', 'iOS', 'Web', 'WhatsApp'],
  },
  {
    id: 'whatsapp-bot',
    num: '02',
    title: 'WhatsApp\nBooking Bot',
    tagline: 'Zero-install. Zero-friction. Maximum reach.',
    stack: ['Gupshup WhatsApp Business API', 'Node.js', 'Webhooks'],
    description: 'Conversational booking journey covering service discovery, slot selection, and payment-link delivery — entirely inside WhatsApp. A no-friction acquisition channel with no app install needed.',
    metrics: [
      { val: '0', label: 'App Installs Needed' },
      { val: '3', label: 'Booking Steps' },
      { val: '∞', label: 'Reach' },
    ],
    accent: '#00d4ff',
    icon: '◎',
    platforms: ['WhatsApp'],
  },
  {
    id: 'zoho-books',
    num: '03',
    title: 'Zoho Books Invoice\nAutomation',
    tagline: 'Booking completion → GST invoice. Fully automatic.',
    stack: ['Python', 'Zenoti', 'Zoho Books API', 'Webhooks'],
    description: 'Automated GST-compliant invoice generation triggered by booking completion. Handles CGST/SGST/IGST, bank reconciliation, payment recording, credit notes, and refunds end-to-end.',
    metrics: [
      { val: '0', label: 'Manual Entries' },
      { val: 'GST', label: 'Compliant' },
      { val: 'Auto', label: 'Reconciliation' },
    ],
    accent: '#c8102e',
    icon: '▣',
    platforms: ['Finance', 'GST', 'Accounting'],
  },
  {
    id: 'bi-platform',
    num: '04',
    title: 'Business Intelligence\nPlatform',
    tagline: '30 outlets. One source of truth.',
    stack: ['Python', 'Zoho Analytics', 'Zenoti API', 'Zoho CRM', 'Zoho Books', 'SQL'],
    description: 'Data pipelines ingesting bookings, customers, and financials from Zenoti, Zoho CRM, and Zoho Books into a unified workspace. Executive dashboards tracking revenue, utilisation, and lead-to-booking conversion across 30+ spa outlets.',
    metrics: [
      { val: '30+', label: 'Spa Outlets' },
      { val: '3', label: 'Data Sources' },
      { val: 'Daily', label: 'KPI Digests' },
    ],
    accent: '#00d4ff',
    icon: '◈',
    platforms: ['Analytics', 'Dashboards', 'KPIs'],
  },
]

function ProjectCard({ project }) {
  const [hovered, setHovered] = useState(false)
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    card.style.setProperty('--mx', `${x}%`)
    card.style.setProperty('--my', `${y}%`)
  }

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
      style={{
        flexShrink: 0,
        width: 'clamp(320px, 38vw, 480px)',
        background: 'var(--bg2)',
        border: `1px solid ${hovered ? project.accent + '50' : 'rgba(255,255,255,0.06)'}`,
        borderRadius: '4px',
        padding: '2.5rem',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease, transform 0.2s ease',
        boxShadow: hovered ? `0 0 60px ${project.accent}18` : 'none',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
      }}
    >
      {/* Mouse-follow spotlight */}
      {hovered && (
        <div style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at var(--mx, 50%) var(--my, 50%), ${project.accent}0a 0%, transparent 60%)`,
          pointerEvents: 'none',
          zIndex: 0,
        }} />
      )}

      {/* Top bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', position: 'relative', zIndex: 1 }}>
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: '0.65rem',
          color: project.accent,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
        }}>{project.num}</span>
        <span style={{
          fontSize: '2rem',
          color: hovered ? project.accent : 'var(--gray2)',
          transition: 'color 0.3s',
          lineHeight: 1,
        }}>{project.icon}</span>
      </div>

      {/* Title */}
      <h3 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(1.2rem, 2vw, 1.5rem)',
        fontWeight: 700,
        lineHeight: 1.15,
        marginBottom: '0.7rem',
        whiteSpace: 'pre-line',
        position: 'relative',
        zIndex: 1,
      }}>{project.title}</h3>

      <p style={{
        color: project.accent,
        fontSize: '0.8rem',
        fontFamily: 'var(--font-display)',
        marginBottom: '1.2rem',
        position: 'relative',
        zIndex: 1,
      }}>{project.tagline}</p>

      <p style={{
        color: 'var(--gray)',
        fontSize: '0.88rem',
        lineHeight: 1.75,
        marginBottom: '1.8rem',
        position: 'relative',
        zIndex: 1,
      }}>{project.description}</p>

      {/* Metrics */}
      <div style={{
        display: 'flex',
        gap: '1.5rem',
        marginBottom: '1.8rem',
        position: 'relative',
        zIndex: 1,
      }}>
        {project.metrics.map(m => (
          <div key={m.label}>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.4rem',
              fontWeight: 700,
              color: hovered ? project.accent : 'var(--white)',
              transition: 'color 0.3s',
              lineHeight: 1,
            }}>{m.val}</div>
            <div style={{
              fontSize: '0.68rem',
              color: 'var(--gray)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginTop: '0.2rem',
            }}>{m.label}</div>
          </div>
        ))}
      </div>

      {/* Stack chips */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.4rem',
        marginBottom: '1.5rem',
        position: 'relative',
        zIndex: 1,
      }}>
        {project.stack.map(t => (
          <span key={t} style={{
            fontFamily: 'var(--font-display)',
            fontSize: '0.7rem',
            padding: '0.25rem 0.6rem',
            background: `${project.accent}12`,
            color: project.accent,
            borderRadius: '2px',
            border: `1px solid ${project.accent}25`,
          }}>{t}</span>
        ))}
      </div>

      {/* Platform tags */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.4rem',
        paddingTop: '1rem',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        position: 'relative',
        zIndex: 1,
      }}>
        {project.platforms.map(p => (
          <span key={p} style={{
            fontSize: '0.7rem',
            color: 'var(--gray)',
            padding: '0.2rem 0.5rem',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '2px',
          }}>{p}</span>
        ))}
      </div>

      {/* Bottom corner accent */}
      <div style={{
        position: 'absolute',
        bottom: '-1px',
        left: '-1px',
        width: '40px',
        height: '40px',
        borderBottom: `2px solid ${project.accent}`,
        borderLeft: `2px solid ${project.accent}`,
        borderRadius: '0 0 0 4px',
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.3s',
        zIndex: 1,
      }} />
    </div>
  )
}

export default function Projects() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)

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

  // Drag to scroll
  const onMouseDown = (e) => {
    setIsDragging(true)
    setStartX(e.pageX - trackRef.current.offsetLeft)
    setScrollLeft(trackRef.current.scrollLeft)
  }
  const onMouseMove = (e) => {
    if (!isDragging) return
    e.preventDefault()
    const x = e.pageX - trackRef.current.offsetLeft
    trackRef.current.scrollLeft = scrollLeft - (x - startX)
  }
  const onMouseUp = () => setIsDragging(false)

  return (
    <section id="projects" ref={sectionRef} style={{
      padding: 'clamp(80px, 12vw, 140px) 0',
      background: 'var(--bg2)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Accent */}
      <div style={{
        position: 'absolute',
        top: '50%',
        right: '-200px',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(ellipse, rgba(200,16,46,0.06), transparent 70%)',
        pointerEvents: 'none',
        transform: 'translateY(-50%)',
      }} />

      {/* Header */}
      <div className="container" style={{ marginBottom: '3.5rem' }}>
        <div className="section-label reveal-item">Selected Work</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
          <h2 className="reveal-item" style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            fontWeight: 700,
            letterSpacing: '-0.03em',
            lineHeight: 1.05,
          }}>
            Things I've<br/>
            <span style={{ color: 'var(--red)' }}>shipped.</span>
          </h2>
          <p className="reveal-item" style={{
            color: 'var(--gray)',
            fontSize: '0.82rem',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            fontFamily: 'var(--font-display)',
          }}>Drag to explore →</p>
        </div>
      </div>

      {/* Horizontal scroll track */}
      <div
        ref={trackRef}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        style={{
          display: 'flex',
          gap: '1.5rem',
          overflowX: 'auto',
          paddingLeft: 'clamp(1.2rem, 4vw, 5rem)',
          paddingRight: 'clamp(1.2rem, 4vw, 5rem)',
          paddingBottom: '2rem',
          cursor: isDragging ? 'grabbing' : 'grab',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          WebkitOverflowScrolling: 'touch',
        }}
      >
        {PROJECTS.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
        {/* Spacer */}
        <div style={{ flexShrink: 0, width: '1px' }} />
      </div>

      {/* Scroll indicator dots */}
      <div className="container" style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
        {PROJECTS.map((p, i) => (
          <div key={p.id} style={{
            width: i === 0 ? '24px' : '8px',
            height: '3px',
            borderRadius: '2px',
            background: i === 0 ? 'var(--red)' : 'var(--gray2)',
            transition: 'all 0.3s',
          }} />
        ))}
      </div>

      <style>{`
        #projects [ref] { scrollbar-width: none; }
        #projects ::-webkit-scrollbar { display: none; }
      `}</style>
    </section>
  )
}
