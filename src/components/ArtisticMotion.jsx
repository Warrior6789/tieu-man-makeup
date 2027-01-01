import { useEffect, useRef, useState } from 'react'

export function useInView(options = { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.unobserve(node)
      }
    }, options)

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return [ref, visible]
}

export function Reveal({ children, delay = 0, className = '', y = 28 }) {
  const [ref, visible] = useInView()

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transform: visible ? 'translate3d(0, 0, 0)' : `translate3d(0, ${y}px, 0)`,
        opacity: visible ? 1 : 0,
        filter: visible ? 'blur(0px)' : 'blur(4px)',
      }}
      className={`transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${className}`}
    >
      {children}
    </div>
  )
}

export function ImageReveal({
  src,
  alt,
  className = '',
  imgClassName = '',
  delay = 0,
  children,
}) {
  const [ref, visible] = useInView()

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        style={{ transitionDelay: `${delay}ms` }}
        className={`h-full w-full object-cover object-center transition-all duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          visible ? 'scale-100 opacity-100' : 'scale-110 opacity-0'
        } ${imgClassName}`}
      />
      {/* Silk veil curtain that glides smoothly upward on reveal */}
      <div
        aria-hidden="true"
        style={{ transitionDelay: `${delay}ms` }}
        className={`pointer-events-none absolute inset-0 bg-[#4D5057] transition-transform duration-[1100ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${
          visible ? '-translate-y-full' : 'translate-y-0'
        }`}
      />
      {children}
    </div>
  )
}

export function RotatingSeal({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none flex items-center justify-center ${className}`}
    >
      <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-[#D4AF63]/45 bg-[#42444A]/85 backdrop-blur-md shadow-[0_12px_30px_rgba(0,0,0,0.35)]">
        <svg viewBox="0 0 120 120" className="h-24 w-24 animate-spin-slow">
          <defs>
            <path
              id="atelierCirclePath"
              d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
            />
          </defs>
          <text
            fill="#F2D28B"
            fontSize="8.2"
            fontWeight="500"
            letterSpacing="3.3"
          >
            <textPath href="#atelierCirclePath" startOffset="0%">
              TIỂU MẪN MAKEUP • BRIDAL &amp; CONCEPT •
            </textPath>
          </text>
        </svg>
        <span className="absolute font-editorial text-lg italic text-[#F2D28B]">✦</span>
      </div>
    </div>
  )
}

export function CursorAura() {
  const auraRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return

    let mouseX = -300
    let mouseY = -300
    let currentX = -300
    let currentY = -300
    let rafId

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    const animate = () => {
      currentX += (mouseX - currentX) * 0.09
      currentY += (mouseY - currentY) * 0.09
      if (auraRef.current) {
        auraRef.current.style.transform = `translate3d(${currentX - 180}px, ${currentY - 180}px, 0)`
      }
      rafId = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    rafId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div
      ref={auraRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-30 hidden h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(229,197,122,0.12)_0%,rgba(229,197,122,0)_70%)] md:block"
    />
  )
}
