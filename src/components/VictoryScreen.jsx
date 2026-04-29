import { useEffect, useRef } from 'react'
import './VictoryScreen.css'

const TEAM_CONFETTI = {
  1: ['#FF4A00', '#ff6a30', '#ff8c5a', '#ffb38a', '#fff5f3', '#cc3b00'],
  2: ['#3B82F6', '#60a5fa', '#93c5fd', '#bfdbfe', '#fff5f3', '#1d4ed8'],
}

const PARTICLE_COUNT = 80

function randomBetween(a, b) {
  return a + Math.random() * (b - a)
}

export default function VictoryScreen({ winner, onRestart }) {
  const canvasRef = useRef(null)
  const colors = TEAM_CONFETTI[winner] ?? TEAM_CONFETTI[1]

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: randomBetween(0, canvas.width),
      y: randomBetween(-canvas.height, 0),
      size: randomBetween(8, 18),
      color: colors[Math.floor(Math.random() * colors.length)],
      speed: randomBetween(2, 5),
      rotation: randomBetween(0, Math.PI * 2),
      rotationSpeed: randomBetween(-0.1, 0.1),
      shape: Math.random() > 0.5 ? 'rect' : 'circle',
    }))

    let raf
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p) => {
        p.y += p.speed
        p.x += Math.sin(p.rotation) * 1.5
        p.rotation += p.rotationSpeed
        if (p.y > canvas.height) {
          p.y = randomBetween(-80, 0)
          p.x = randomBetween(0, canvas.width)
        }
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rotation)
        ctx.fillStyle = p.color
        if (p.shape === 'rect') {
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2)
        } else {
          ctx.beginPath()
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.restore()
      })
      raf = requestAnimationFrame(draw)
    }

    draw()
    return () => cancelAnimationFrame(raf)
  }, [])

  const teamColor = winner === 1 ? '#FF4A00' : '#3B82F6'
  const teamBorder = winner === 1
    ? 'rgba(255, 74, 0, 0.4)'
    : 'rgba(59, 130, 246, 0.4)'
  const teamGlow = winner === 1
    ? 'rgba(255, 74, 0, 0.2)'
    : 'rgba(59, 130, 246, 0.2)'

  return (
    <div className="victory-overlay">
      <canvas ref={canvasRef} className="confetti-canvas" />
      <div
        className="victory-card"
        style={{
          borderColor: teamBorder,
          boxShadow: `0 0 60px ${teamGlow}, 0 30px 60px rgba(0,0,0,0.6)`,
        }}
      >
        <div className="trophy">🏆</div>
        <h2 style={{ color: teamColor }}>Команда {winner}</h2>
        <p>нашла последнюю искру и <strong style={{ color: teamColor }}>победила!</strong></p>
        <button onClick={onRestart} style={{ background: teamColor }}>
          Играть снова
        </button>
      </div>
    </div>
  )
}
