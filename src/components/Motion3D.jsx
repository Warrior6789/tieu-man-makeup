import { useRef, useState } from 'react'

export function Tilt3D({
  children,
  className = '',
  maxTilt = 10,
  scale = 1.02,
  glare = true,
  glareColor = 'rgba(255, 250, 238, 0.45)',
}) {
  const ref = useRef(null)
  const [transform, setTransform] = useState(
    'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
  )
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 })

  const handleMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height

    const rotateY = (x - 0.5) * (maxTilt * 2)
    const rotateX = (0.5 - y) * (maxTilt * 2)

    setTransform(
      `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`,
    )
    if (glare) {
      setGlarePos({ x: x * 100, y: y * 100, opacity: 1 })
    }
  }

  const handleLeave = () => {
    setTransform('perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)')
    if (glare) {
      setGlarePos((prev) => ({ ...prev, opacity: 0 }))
    }
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ transform, transformStyle: 'preserve-3d' }}
      className={`relative transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
      {glare && (
        <div
          aria-hidden="true"
          style={{
            opacity: glarePos.opacity,
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, ${glareColor} 0%, rgba(255,255,255,0) 62%)`,
          }}
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-300"
        />
      )}
    </div>
  )
}

export function FloatingPearls3D({ variant = 'light' }) {
  const isDark = variant === 'dark'

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Large soft pearl top-left */}
      <div
        className={`animate-float-3d absolute top-24 left-[6%] h-9 w-9 ${
          isDark ? 'pearl-3d-gold opacity-75' : 'pearl-3d opacity-85'
        } hidden md:block`}
      />
      {/* Medium pearl mid-right */}
      <div
        className={`animate-float-3d-delayed absolute top-44 right-[7%] h-12 w-12 ${
          isDark ? 'pearl-3d opacity-60' : 'pearl-3d-gold opacity-80'
        } hidden lg:block`}
      />
      {/* Tiny delicate pearl lower-left */}
      <div
        className={`animate-float-3d-delayed absolute bottom-24 left-[14%] h-5 w-5 ${
          isDark ? 'pearl-3d opacity-70' : 'pearl-3d opacity-90'
        }`}
      />
      {/* Small pearl lower-right */}
      <div
        className={`animate-float-3d absolute bottom-32 right-[12%] h-7 w-7 ${
          isDark ? 'pearl-3d-gold opacity-65' : 'pearl-3d opacity-85'
        } hidden sm:block`}
      />
    </div>
  )
}
