import { useEffect, useRef, useState } from 'react'

const ROLES = ['Full-Stack Developer', 'Mobile Architect', 'Problem Solver', 'Creative Coder']

function ParticleCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId
    let particles = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 1.5 + 0.3
        this.speedX = (Math.random() - 0.5) * 0.4
        this.speedY = (Math.random() - 0.5) * 0.4
        this.color = Math.random() > 0.85 ? '#c8102e' : Math.random() > 0.7 ? '#00d4ff' : '#333344'
        this.opacity = Math.random() * 0.7 + 0.1
      }
      update() {
        this.x += this.speedX
        this.y += this.speedY
        if (this.x < 0) this.x = canvas.width
        if (this.x > canvas.width) this.x = 0
        if (this.y < 0) this.y = canvas.height
        if (this.y > canvas.height) this.y = 0
      }
      draw() {
        ctx.save()
        ctx.globalAlpha = this.opacity
        ctx.fillStyle = this.color
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }
    }

    for (let i = 0; i < 180; i++) particles.push(new Particle())

    const drawConnections = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 100) {
            ctx.save()
            ctx.globalAlpha = (1 - dist / 100) * 0.08
            ctx.strokeStyle = '#c8102e'
            ctx.lineWidth = 0.5
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
            ctx.restore()
          }
        }
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => { p.update(); p.draw() })
      drawConnections()
      animId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas ref={canvasRef} style={{
      position: 'absolute',
      inset: 0,
      zIndex: 0,
      pointerEvents: 'none',
    }} />
  )
}

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0)
  const [glitching, setGlitching] = useState(false)
  const nameRef = useRef(null)
  const heroRef = useRef(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIdx(i => (i + 1) % ROLES.length)
    }, 2800)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const glitchInterval = setInterval(() => {
      setGlitching(true)
      setTimeout(() => setGlitching(false), 300)
    }, 4000)
    return () => clearInterval(glitchInterval)
  }, [])

  // Parallax on mousemove
  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return
    const handler = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20
      const y = (e.clientY / window.innerHeight - 0.5) * 20
      const name = nameRef.current
      if (name) name.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`
    }
    hero.addEventListener('mousemove', handler)
    return () => hero.removeEventListener('mousemove', handler)
  }, [])

  return (
    <section id="hero" ref={heroRef} style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'flex-start',
      position: 'relative',
      overflow: 'hidden',
      padding: '0 2rem',
    }}>
      <ParticleCanvas />

      {/* Grid overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(200,16,46,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(200,16,46,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        zIndex: 0,
      }} />

      {/* Red vignette bottom */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '40%',
        background: 'linear-gradient(to top, rgba(200,16,46,0.06), transparent)',
        zIndex: 0,
        pointerEvents: 'none',
      }} />

      {/* Content */}
      <div className="container" style={{ position: 'relative', zIndex: 1, maxWidth: '1280px', margin: '0 auto', width: '100%' }}>

        <div style={{ marginBottom: '1rem', animation: 'fade-up 0.8s ease 0.2s both' }}>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: '0.72rem',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: 'var(--cyan)',
            padding: '0.3rem 0.8rem',
            border: '1px solid rgba(0,212,255,0.2)',
            borderRadius: '2px',
          }}>
            Available for opportunities
          </span>
        </div>

        {/* Name with glitch */}
        <div ref={nameRef} style={{
          position: 'relative',
          display: 'inline-block',
          transition: 'transform 0.1s ease-out',
          marginBottom: '0.5rem',
          animation: 'fade-up 0.8s ease 0.4s both',
        }}>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 'clamp(3rem, 10vw, 9rem)',
            lineHeight: 0.9,
            letterSpacing: '-0.04em',
            color: 'var(--white)',
            position: 'relative',
          }}>
            HARISH
          </h1>

          {/* Glitch layers */}
          {glitching && <>
            <h1 aria-hidden="true" style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 'clamp(3rem, 10vw, 9rem)',
              lineHeight: 0.9,
              letterSpacing: '-0.04em',
              color: '#c8102e',
              position: 'absolute',
              top: 0,
              left: 0,
              animation: 'glitch1 0.3s steps(2) forwards',
              mixBlendMode: 'screen',
              pointerEvents: 'none',
            }}>HARISH</h1>
            <h1 aria-hidden="true" style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 'clamp(3rem, 10vw, 9rem)',
              lineHeight: 0.9,
              letterSpacing: '-0.04em',
              color: '#00d4ff',
              position: 'absolute',
              top: 0,
              left: 0,
              animation: 'glitch2 0.3s steps(2) forwards',
              mixBlendMode: 'screen',
              pointerEvents: 'none',
            }}>HARISH</h1>
          </>}
        </div>

        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: 'clamp(3rem, 10vw, 9rem)',
          lineHeight: 0.9,
          letterSpacing: '-0.04em',
          marginBottom: '2rem',
          animation: 'fade-up 0.8s ease 0.5s both',
        }}>
          <span style={{ color: 'var(--red)', WebkitTextStroke: '1px var(--red)', WebkitTextFillColor: 'transparent' }}>
            MAILAPALLY
          </span>
        </h1>

        {/* Cycling role */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          marginBottom: '2.5rem',
          animation: 'fade-up 0.8s ease 0.6s both',
        }}>
          <span style={{
            display: 'inline-block',
            width: '32px',
            height: '2px',
            background: 'var(--red)',
          }} />
          <span key={roleIdx} style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1rem, 2.5vw, 1.4rem)',
            fontWeight: 500,
            color: 'var(--gray)',
            letterSpacing: '0.02em',
            animation: 'fade-up 0.4s ease both',
          }}>
            {ROLES[roleIdx]}
          </span>
        </div>

        <p style={{
          fontSize: '1rem',
          color: 'var(--gray)',
          maxWidth: '540px',
          lineHeight: 1.8,
          marginBottom: '3rem',
          animation: 'fade-up 0.8s ease 0.7s both',
        }}>
          Building production systems that move real money. Shipped a unified booking engine 
          across Android, iOS, Web &amp; WhatsApp processing{' '}
          <span style={{ color: 'var(--white)', fontWeight: 600 }}>₹5L+ monthly</span>.
        </p>

        {/* CTAs */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', animation: 'fade-up 0.8s ease 0.8s both' }}>
          <a href="#projects" style={{
            fontFamily: 'var(--font-display)',
            fontSize: '0.85rem',
            fontWeight: 600,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            padding: '0.9rem 2rem',
            background: 'var(--red)',
            color: '#fff',
            borderRadius: '2px',
            transition: 'all 0.3s ease',
            boxShadow: '0 0 30px rgba(200,16,46,0.3)',
          }}
          onMouseEnter={e => e.currentTarget.style.boxShadow = '0 0 50px rgba(200,16,46,0.6)'}
          onMouseLeave={e => e.currentTarget.style.boxShadow = '0 0 30px rgba(200,16,46,0.3)'}
          >
            View Projects →
          </a>
          <a href="#contact" style={{
            fontFamily: 'var(--font-display)',
            fontSize: '0.85rem',
            fontWeight: 600,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            padding: '0.9rem 2rem',
            border: '1px solid var(--gray2)',
            color: 'var(--gray)',
            borderRadius: '2px',
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--white)'; e.currentTarget.style.color = 'var(--white)'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--gray2)'; e.currentTarget.style.color = 'var(--gray)'; }}
          >
            Get in Touch
          </a>
        </div>

        {/* Stats row */}
        <div style={{
          display: 'flex',
          gap: '3rem',
          marginTop: '5rem',
          paddingTop: '2rem',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          flexWrap: 'wrap',
          animation: 'fade-up 0.8s ease 1s both',
        }}>
          {[
            { val: '₹5L+', label: 'Monthly Transaction Volume' },
            { val: '4', label: 'Platforms Shipped' },
            { val: '1+', label: 'Year Production' },
            { val: '30+', label: 'Spa Outlets Served' },
          ].map(s => (
            <div key={s.label}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
                fontWeight: 700,
                color: 'var(--red)',
                lineHeight: 1,
              }}>{s.val}</div>
              <div style={{
                fontSize: '0.75rem',
                color: 'var(--gray)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                marginTop: '0.3rem',
              }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div style={{
        position: 'absolute',
        bottom: '2rem',
        right: '2rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.5rem',
        animation: 'pulse-red 2s ease infinite',
        zIndex: 1,
      }}>
        <span style={{ fontSize: '0.65rem', letterSpacing: '0.15em', color: 'var(--gray)', textTransform: 'uppercase', writingMode: 'vertical-rl' }}>Scroll</span>
        <div style={{ width: '1px', height: '48px', background: 'linear-gradient(to bottom, var(--red), transparent)' }} />
      </div>
    </section>
  )
}
