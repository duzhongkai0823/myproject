import { useEffect, useRef } from 'react'
import type { Theme } from '../hooks/useTheme'

type ParticleBackgroundProps = {
  theme?: Theme
}

type Point = {
  x: number
  y: number
}

type ParticleCache = {
  width: number
  height: number
  points: Point[]
}

const MAX_PARTICLES_DESKTOP = 80
const MAX_PARTICLES_NARROW = 40
const NARROW_WIDTH = 640
const AREA_PER_PARTICLE = 10000
const LINK_DISTANCE = 120
const PARTICLE_RADIUS = 1.6

function createPoints(width: number, height: number): Point[] {
  const maxParticles = width < NARROW_WIDTH ? MAX_PARTICLES_NARROW : MAX_PARTICLES_DESKTOP
  const count = Math.max(
    1,
    Math.min(maxParticles, Math.round((width * height) / AREA_PER_PARTICLE)),
  )
  return Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
  }))
}

function drawParticles(canvas: HTMLCanvasElement, { width, height, points }: ParticleCache) {
  const context = canvas.getContext('2d')
  if (!context) return

  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.round(width * dpr)
  canvas.height = Math.round(height * dpr)
  context.setTransform(dpr, 0, 0, dpr, 0, 0)

  const styles = getComputedStyle(document.documentElement)
  const particleColor = styles.getPropertyValue('--hero-particle').trim()
  const lineColor = styles.getPropertyValue('--hero-line').trim()

  context.clearRect(0, 0, width, height)

  context.strokeStyle = lineColor
  context.lineWidth = 1
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const dx = points[i].x - points[j].x
      const dy = points[i].y - points[j].y
      if (dx * dx + dy * dy <= LINK_DISTANCE * LINK_DISTANCE) {
        context.beginPath()
        context.moveTo(points[i].x, points[i].y)
        context.lineTo(points[j].x, points[j].y)
        context.stroke()
      }
    }
  }

  context.fillStyle = particleColor
  for (const point of points) {
    context.beginPath()
    context.arc(point.x, point.y, PARTICLE_RADIUS, 0, Math.PI * 2)
    context.fill()
  }
}

function ParticleBackground({ theme }: ParticleBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const cacheRef = useRef<ParticleCache | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !canvas.getContext('2d')) return

    const draw = () => {
      const { width, height } = canvas.getBoundingClientRect()
      if (width === 0 || height === 0) return
      let cache = cacheRef.current
      // 尺寸不变时复用粒子坐标（如主题切换只重绘颜色）
      if (!cache || cache.width !== width || cache.height !== height) {
        cache = { width, height, points: createPoints(width, height) }
        cacheRef.current = cache
      }
      drawParticles(canvas, cache)
    }

    draw()

    const observer = new ResizeObserver(draw)
    observer.observe(canvas.parentElement ?? canvas)

    return () => observer.disconnect()
  }, [theme])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  )
}

export default ParticleBackground
