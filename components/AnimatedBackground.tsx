'use client'

import { useEffect, useRef } from 'react'

export default function AnimatedBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        if (!ctx) return

        let W = (canvas.width = window.innerWidth)
        let H = (canvas.height = window.innerHeight)
        let t = 0

        const onResize = () => {
            W = canvas.width = window.innerWidth
            H = canvas.height = window.innerHeight
        }
        window.addEventListener('resize', onResize)

        const orbs = [
            { x: 0.2, y: 0.3, r: 320, hue: 220, a: 0.12 },
            { x: 0.8, y: 0.2, r: 280, hue: 270, a: 0.10 },
            { x: 0.5, y: 0.7, r: 350, hue: 190, a: 0.08 },
            { x: 0.1, y: 0.8, r: 200, hue: 300, a: 0.07 },
            { x: 0.9, y: 0.85, r: 250, hue: 240, a: 0.09 },
        ]

        const particles = Array.from({ length: 55 }, () => ({
            x: Math.random() * W,
            y: Math.random() * H,
            r: 0.5 + Math.random() * 1.5,
            dx: (Math.random() - 0.5) * 0.25,
            dy: -0.1 - Math.random() * 0.2,
            alpha: 0.2 + Math.random() * 0.5,
        }))

        let frame: number
        const draw = () => {
            t += 0.005
            ctx.clearRect(0, 0, W, H)
            ctx.fillStyle = '#060610'
            ctx.fillRect(0, 0, W, H)

            orbs.forEach((orb, i) => {
                const ox = orb.x * W + Math.sin(t + i * 1.3) * 80
                const oy = orb.y * H + Math.cos(t * 0.7 + i) * 60
                const g = ctx.createRadialGradient(ox, oy, 0, ox, oy, orb.r)
                g.addColorStop(0, `hsla(${orb.hue},80%,60%,${orb.a})`)
                g.addColorStop(1, `hsla(${orb.hue},80%,60%,0)`)
                ctx.beginPath(); ctx.arc(ox, oy, orb.r, 0, Math.PI * 2)
                ctx.fillStyle = g; ctx.fill()
            })

            const vanishY = H * 0.55
            const gridLines = 16
            const speed = (t * 30) % (H * 0.45 / gridLines)
            ctx.strokeStyle = 'rgba(99,102,241,0.12)'; ctx.lineWidth = 1

            for (let i = 0; i <= gridLines; i++) {
                const prog = i / gridLines
                const y = vanishY + (H - vanishY) * prog + speed * (1 - prog)
                if (y > H) continue
                ctx.globalAlpha = prog * 0.3
                ctx.beginPath()
                const spread = prog * W * 0.5
                ctx.moveTo(W / 2 - spread, y); ctx.lineTo(W / 2 + spread, y); ctx.stroke()
            }
            for (let i = 0; i <= 12; i++) {
                const prog = i / 12 - 0.5
                ctx.globalAlpha = (1 - Math.abs(prog) * 1.5) * 0.15
                if (ctx.globalAlpha <= 0) continue
                ctx.beginPath()
                ctx.moveTo(W / 2 + prog * 80, vanishY)
                ctx.lineTo(W / 2 + prog * W * 0.55, H); ctx.stroke()
            }
            ctx.globalAlpha = 1

            particles.forEach(p => {
                p.x += p.dx; p.y += p.dy
                if (p.y < 0) { p.y = H; p.x = Math.random() * W }
                if (p.x < 0 || p.x > W) p.x = Math.random() * W
                ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
                ctx.fillStyle = `rgba(147,197,253,${p.alpha})`; ctx.fill()
            })

            frame = requestAnimationFrame(draw)
        }
        draw()
        return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', onResize) }
    }, [])

    return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
}
