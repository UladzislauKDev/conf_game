import { useEffect, useRef } from 'react'
import './VictoryScreen.css'

const COLORS = ['#ffd700', '#ff4757', '#2ed573', '#1e90ff', '#ff6b81', '#eccc68', '#a29bfe']
const PARTICLE_COUNT = 80

function randomBetween(a, b) {
  return a + Math.random() * (b - a)
}

export default function VictoryScreen({ onRestart }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: randomBetween(0, canvas.width),
      y: randomBetween(-canvas.height, 0),
      size: randomBetween(8, 18),
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      speed: randomBetween(2, 5),
      angle: randomBetween(-0.5, 0.5),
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

  return (
    <div className="victory-overlay">
      <canvas ref={canvasRef} className="confetti-canvas" />
      <div className="victory-card">
        <div className="trophy">🏆</div>
        <h2>Поздравляем!</h2>
        <p>Ты нашёл все <strong>15 подарков</strong>!</p>
        <button onClick={onRestart}>Играть снова</button>
      </div>
    </div>
  )
}
