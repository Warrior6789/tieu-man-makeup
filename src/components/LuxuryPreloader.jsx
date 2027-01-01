import { useEffect, useState } from 'react'

export function LuxuryPreloader() {
  const [progress, setProgress] = useState(0)
  const [lifting, setLifting] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    let frame
    const start = performance.now()
    const duration = 1050

    const tick = (now) => {
      const elapsed = now - start
      const pct = Math.min(100, Math.round((elapsed / duration) * 100))
      setProgress(pct)

      if (pct < 100) {
        frame = requestAnimationFrame(tick)
      } else {
        setTimeout(() => setLifting(true), 120)
        setTimeout(() => setDone(true), 1050)
      }
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  if (done) return null

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#32343A] text-[#F2D28B] transition-transform duration-[950ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${
        lifting ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div className="flex flex-col items-center">
        <p className="text-[10px] tracking-[0.42em] text-[#D5D4DA] uppercase">
          Makeup Artist • Long Khánh
        </p>
        <h2 className="mt-3 font-editorial text-4xl font-light tracking-[0.28em] text-[#F2D28B] sm:text-6xl">
          TIỂU MẪN
        </h2>

        {/* Hairline gold progress bar */}
        <div className="mt-8 h-[1px] w-48 overflow-hidden bg-white/12 sm:w-64">
          <div
            style={{ width: `${progress}%` }}
            className="h-full bg-gradient-to-r from-[#B68C3E] via-[#FFF2C6] to-[#D4AF63] transition-[width] duration-75 ease-out"
          />
        </div>

        <span className="mt-3 font-editorial text-sm tracking-[0.24em] text-[#F2D28B]/80">
          {String(progress).padStart(2, '0')}%
        </span>
      </div>
    </div>
  )
}

export function ScrollProgressBar() {
  const [percent, setPercent] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      if (docHeight <= 0) return
      setPercent((window.scrollY / docHeight) * 100)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px]">
      <div
        style={{ width: `${percent}%` }}
        className="h-full bg-gradient-to-r from-[#B68C3E] via-[#F7E3B0] to-[#D4AF63] transition-[width] duration-100 ease-out"
      />
    </div>
  )
}
