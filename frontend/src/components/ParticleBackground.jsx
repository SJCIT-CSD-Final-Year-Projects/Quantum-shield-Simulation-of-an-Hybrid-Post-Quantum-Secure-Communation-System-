import React, { useEffect, useRef } from 'react'

export default function ParticleBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationFrameId
    let mouse = { x: -1000, y: -1000 }

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }

    const handleMouseLeave = () => {
      mouse.x = -1000
      mouse.y = -1000
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseleave', handleMouseLeave)

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Quantum states and lattice math symbols
    const symbols = [
      '|0⟩', '|1⟩', '|+⟩', '|-⟩', '|Ψ⁺⟩', '|Φ⁺⟩',
      'q=3329', 'Kyber-768', 'Dilithium-IV', 'BB84',
      'η=2', 'H·|ψ⟩', 'σ_z', 'mod q'
    ]

    const colors = [
      'rgba(0, 245, 160, 0.75)',  // Neon Green
      'rgba(6, 182, 212, 0.75)',   // Cyan
      'rgba(168, 85, 247, 0.7)',   // Quantum Purple
      'rgba(245, 158, 11, 0.7)'    // Amber Gold
    ]

    const particles = []
    const particleCount = 55
    const connectionDistance = 135

    class Particle {
      constructor() {
        this.reset(true)
      }

      reset(init = false) {
        this.x = init ? Math.random() * canvas.width : (Math.random() > 0.5 ? 0 : canvas.width)
        this.y = init ? Math.random() * canvas.height : Math.random() * canvas.height
        this.vx = (Math.random() - 0.5) * 0.45
        this.vy = (Math.random() - 0.5) * 0.45
        this.size = Math.random() * 2 + 1.2
        this.color = colors[Math.floor(Math.random() * colors.length)]
        this.symbol = symbols[Math.floor(Math.random() * symbols.length)]
        this.hasLabel = Math.random() > 0.65
        this.pulse = Math.random() * Math.PI
        this.pulseSpeed = 0.02 + Math.random() * 0.02
      }

      update() {
        this.x += this.vx
        this.y += this.vy
        this.pulse += this.pulseSpeed

        // Subtle mouse interaction
        const dx = mouse.x - this.x
        const dy = mouse.y - this.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 120 && dist > 0) {
          const force = (120 - dist) / 120
          this.x -= (dx / dist) * force * 1.5
          this.y -= (dy / dist) * force * 1.5
        }

        // Screen boundary bounce
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1
      }

      draw() {
        const currentSize = this.size + Math.sin(this.pulse) * 0.5
        ctx.beginPath()
        ctx.arc(this.x, this.y, Math.max(0.5, currentSize), 0, Math.PI * 2)
        ctx.fillStyle = this.color
        ctx.shadowBlur = 10
        ctx.shadowColor = this.color
        ctx.fill()
        ctx.shadowBlur = 0

        if (this.hasLabel) {
          ctx.font = '9px "Share Tech Mono", monospace'
          ctx.fillStyle = this.color.replace('0.75', '0.45').replace('0.7', '0.4')
          ctx.fillText(this.symbol, this.x + 8, this.y + 3)
        }
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle())
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw subtle entanglement lines between particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < connectionDistance) {
            const alpha = (1 - dist / connectionDistance) * 0.16
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(0, 245, 160, ${alpha})`
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }
      }

      // Draw and update all particles
      particles.forEach((p) => {
        p.update()
        p.draw()
      })

      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', resizeCanvas)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full pointer-events-none opacity-85 z-0" 
    />
  )
}
