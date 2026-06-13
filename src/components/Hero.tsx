import React, { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

type Item = { src: string; bg: string }

const IMAGES: Item[] = [
  { src: '/images/img1.png', bg: '#4A7BB0' },
  { src: '/images/img2.png', bg: '#D49B2A' },
  { src: '/images/img3.png', bg: '#708A7A' },
  { src: '/images/img4.png', bg: '#415A77' },
]

const CHARACTERS = [
  {
    id: 'ALAN',
    title: 'ALAN',
    desc: 'The visionary. Calm, intelligent, and always looking ahead. Alan represents creativity, innovation, and the confidence to turn ideas into reality.',
  },
  {
    id: 'AUREL',
    title: 'AUREL',
    desc: 'The achiever. Bold, ambitious, and driven by purpose. Aurel symbolizes success, leadership, and the pursuit of excellence.',
  },
  {
    id: 'SAGE',
    title: 'SAGE',
    desc: 'The guardian. Grounded, thoughtful, and dependable. Sage embodies balance, wisdom, and a steady presence in any challenge.',
  },
  {
    id: 'NOIR',
    title: 'NOIR',
    desc: 'The strategist. Focused, resilient, and analytical. Noir represents determination, precision, and strength under pressure.',
  },
]

export default function Hero(): JSX.Element {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [isMobile, setIsMobile] = useState<boolean>(typeof window !== 'undefined' ? window.innerWidth < 640 : true)

  // preload images on mount
  useEffect(() => {
    IMAGES.forEach((it) => {
      const img = new Image()
      img.src = it.src
    })
  }, [])

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const navigate = (dir: 'next' | 'prev') => {
    if (isAnimating) return
    setIsAnimating(true)
    // brief outgoing animation before switching text/images
    setTimeout(() => {
      setActiveIndex((prev) => (dir === 'next' ? (prev + 1) % IMAGES.length : (prev + IMAGES.length - 1) % IMAGES.length))
    }, 140)
    setTimeout(() => setIsAnimating(false), 650)
  }

  const roles = useMemo(() => {
    const center = activeIndex
    const left = (activeIndex + 3) % 4
    const right = (activeIndex + 1) % 4
    const back = (activeIndex + 2) % 4
    return { center, left, right, back }
  }, [activeIndex])

  // grain SVG data URI
  const grainSvg = useMemo(() => {
    const svg = `<?xml version='1.0' encoding='UTF-8'?><svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='noise'><feTurbulence baseFrequency='0.9' numOctaves='4' stitchTiles='stitch' type='fractalNoise'/><feColorMatrix type='saturate' values='0' /></filter><rect width='100%' height='100%' filter='url(#noise)' opacity='0.08' fill='white'/></svg>`
    return `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`
  }, [])

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        backgroundColor: IMAGES[activeIndex].bg,
        transition: 'background-color 650ms cubic-bezier(0.4,0,0.2,1)',
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div style={{ height: '100vh', overflow: 'hidden' }} className="relative w-full">

        {/* Grain overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            zIndex: 50,
            backgroundImage: grainSvg,
            opacity: 0.4,
            backgroundSize: '200px 200px',
            backgroundRepeat: 'repeat',
            mixBlendMode: 'overlay',
          }}
        />

        {/* Giant ghost text */}
        <div className="absolute inset-x-0 flex items-center justify-center pointer-events-none select-none" style={{ zIndex: 2, top: '18%' }}>
          <h1
            className="display-anton text-white uppercase"
            style={{
              fontSize: 'clamp(48px, 10vw, 140px)',
              fontWeight: 900,
              opacity: 1,
              lineHeight: 1,
              letterSpacing: '0.03em',
              whiteSpace: 'nowrap',
            }}
          >
            PREMIUM COLLECTIBLES
          </h1>
        </div>

        {/* Top-left brand */}
        <div className="absolute top-6 left-4 sm:left-8 text-xs font-semibold uppercase text-white" style={{ zIndex: 60, opacity: 0.9, letterSpacing: '0.18em' }}>
          HEXTERPIE
        </div>

        {/* Carousel items */}
        <div className="absolute inset-0" style={{ zIndex: 3 }}>
          {IMAGES.map((it, i) => {
            let role: 'center' | 'left' | 'right' | 'back' = 'back'
            if (i === roles.center) role = 'center'
            if (i === roles.left) role = 'left'
            if (i === roles.right) role = 'right'
            if (i === roles.back) role = 'back'

            const commonTransition = 'transform 650ms cubic-bezier(0.4,0,0.2,1), filter 650ms cubic-bezier(0.4,0,0.2,1), opacity 650ms cubic-bezier(0.4,0,0.2,1), left 650ms cubic-bezier(0.4,0,0.2,1)'

            let style: React.CSSProperties = {
              position: 'absolute',
              aspectRatio: '0.6 / 1',
              transform: 'translateX(-50%)',
              transition: commonTransition,
              willChange: 'transform, filter, opacity',
              left: '50%',
            }

            if (role === 'center') {
              style = {
                ...style,
                transform: `translateX(-50%) scale(${isMobile ? 1.25 : 1.68})`,
                filter: 'blur(0px)',
                opacity: 1,
                zIndex: 20,
                left: '50%',
                height: isMobile ? '60%' : '92%',
                bottom: isMobile ? '22%' : 0,
              }
            }

            if (role === 'left') {
              style = {
                ...style,
                transform: `translateX(-50%) scale(1)`,
                filter: 'blur(2px)',
                opacity: 0.85,
                zIndex: 10,
                left: isMobile ? '20%' : '30%',
                height: isMobile ? '16%' : '28%',
                bottom: isMobile ? '32%' : '12%',
              }
            }

            if (role === 'right') {
              style = {
                ...style,
                transform: `translateX(-50%) scale(1)`,
                filter: 'blur(2px)',
                opacity: 0.85,
                zIndex: 10,
                left: isMobile ? '80%' : '70%',
                height: isMobile ? '16%' : '28%',
                bottom: isMobile ? '32%' : '12%',
              }
            }

            if (role === 'back') {
              style = {
                ...style,
                transform: `translateX(-50%) scale(1)`,
                filter: 'blur(4px)',
                opacity: 1,
                zIndex: 5,
                left: '50%',
                height: isMobile ? '13%' : '22%',
                bottom: isMobile ? '32%' : '12%',
              }
            }

            return (
              <div key={i} style={style}>
                <img
                  src={it.src}
                  alt={`toon-${i}`}
                  style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'bottom center' }}
                  draggable={false}
                />
              </div>
            )
          })}
        </div>

        {/* Bottom-left text + nav */}
        <div className="absolute bottom-6 left-4 sm:bottom-20 sm:left-24 text-white" style={{ zIndex: 60, maxWidth: 420 }}>
          {/* character panel: title prominent, description below */}
          <div style={{ marginBottom: 12 }}>
            <div key={activeIndex} className="char-anim">
              <p
                className="uppercase font-extrabold"
                style={{
                  opacity: 0.98,
                  marginBottom: 8,
                  fontSize: 'clamp(20px, 4vw, 36px)',
                  letterSpacing: '0.03em',
                }}
              >
                {CHARACTERS[activeIndex].title}
              </p>
              <p className="text-xs sm:text-sm" style={{ opacity: 0.85, lineHeight: 1.5 }}>{CHARACTERS[activeIndex].desc}</p>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => navigate('prev')}
              className="flex items-center justify-center rounded-full"
              style={{
                width: isMobile ? 48 : 64,
                height: isMobile ? 48 : 64,
                background: 'transparent',
                border: '2px solid rgba(255,255,255,1)',
                color: 'white',
                transition: 'transform 150ms, background-color 150ms',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            >
              <ArrowLeft size={26} strokeWidth={2.25} />
            </button>

            <button
              onClick={() => navigate('next')}
              className="flex items-center justify-center rounded-full"
              style={{
                width: isMobile ? 48 : 64,
                height: isMobile ? 48 : 64,
                background: 'transparent',
                border: '2px solid rgba(255,255,255,1)',
                color: 'white',
                transition: 'transform 150ms, background-color 150ms',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            >
              <ArrowRight size={26} strokeWidth={2.25} />
            </button>
          </div>
        </div>

        {/* Bottom-right discover link */}
        <div className="absolute bottom-6 right-4 sm:bottom-20 sm:right-10" style={{ zIndex: 60 }}>
          <a
            href="#"
            className="flex items-center text-white display-anton"
            style={{
              fontSize: 'clamp(20px, 4vw, 56px)',
              fontWeight: 400,
              opacity: 0.95,
              letterSpacing: '-0.02em',
              lineHeight: 1,
              textDecoration: 'none',
              transition: 'opacity 200ms',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.95')}
          >
            DISCOVER IT
            <span style={{ display: 'inline-flex', marginLeft: 10 }}>
              <ArrowRight size={20} strokeWidth={2.25} />
            </span>
          </a>
        </div>

      </div>
    </div>
  )
}
