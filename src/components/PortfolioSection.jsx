import { useRef, useState } from 'react'
import { X, ChevronLeft, ChevronRight, ZoomIn, ArrowUpRight } from 'lucide-react'
import { PORTFOLIO_ITEMS } from '../data/atelierData'
import { Reveal } from './ArtisticMotion'

export default function PortfolioSection() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const dragStartX = useRef(null)
  const [dragOffset, setDragOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)

  const filteredItems = PORTFOLIO_ITEMS
  const safeActive = Math.min(activeSlide, Math.max(filteredItems.length - 1, 0))

  const prevSlide = () =>
    setActiveSlide((prev) => (prev <= 0 ? filteredItems.length - 1 : prev - 1))
  const nextSlide = () =>
    setActiveSlide((prev) => (prev >= filteredItems.length - 1 ? 0 : prev + 1))

  const handlePointerDown = (e) => {
    dragStartX.current = e.clientX
    setIsDragging(true)
    setDragOffset(0)
  }

  const handlePointerMove = (e) => {
    if (!isDragging || dragStartX.current === null) return
    const delta = e.clientX - dragStartX.current
    setDragOffset(Math.max(-180, Math.min(180, delta)))
  }

  const handlePointerUp = () => {
    if (!isDragging) return
    if (dragOffset > 55) {
      prevSlide()
    } else if (dragOffset < -55) {
      nextSlide()
    }
    dragStartX.current = null
    setIsDragging(false)
    setDragOffset(0)
  }

  const showPrevLightbox = (e) => {
    e.stopPropagation()
    setLightboxIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev - 1))
  }

  const showNextLightbox = (e) => {
    e.stopPropagation()
    setLightboxIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev + 1))
  }

  return (
    <section id="portfolio" className="overflow-hidden bg-[#42444A] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <Reveal>
          <div className="text-center">
            <p className="text-[11px] font-medium tracking-[0.3em] text-[#D4AF63] uppercase">
              Lookbook • @tieuman1011
            </p>
            <h2 className="mt-3 font-editorial text-4xl font-light text-[#F2D28B] sm:text-5xl">
              Bộ sưu tập <span className="italic text-[#F7E3B0]">thực tế</span>
            </h2>
          </div>
        </Reveal>

        {/* Interactive Drag + 3D Coverflow Exhibition Stage */}
        <div className="mt-14">
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            className={`perspective-1200 relative mx-auto flex h-[480px] sm:h-[550px] items-center justify-center select-none touch-pan-y ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            {filteredItems.map((item, idx) => {
              let offset = idx - safeActive
              const total = filteredItems.length
              if (total > 2) {
                if (offset > total / 2) offset -= total
                if (offset < -total / 2) offset += total
              }

              const isCenter = offset === 0
              const isVisible = Math.abs(offset) <= 2

              const translateX = offset * 250 + dragOffset * 0.65
              const translateZ = isCenter ? 75 : -Math.abs(offset) * 125
              const dragSkew = dragOffset * 0.045
              const rotateY = offset * -24 + dragSkew
              const scale = isCenter ? 1 : Math.max(0.75, 1 - Math.abs(offset) * 0.13)
              const opacity = !isVisible
                ? 0
                : isCenter
                  ? 1
                  : Math.max(0.38, 0.8 - Math.abs(offset) * 0.22)

              return (
                <div
                  key={item.id}
                  onClick={() => {
                    if (Math.abs(dragOffset) > 10) return
                    if (isCenter) {
                      setLightboxIndex(idx)
                    } else {
                      setActiveSlide(idx)
                    }
                  }}
                  style={{
                    transform: `translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                    opacity,
                    zIndex: 30 - Math.abs(offset) * 5,
                    pointerEvents: isVisible ? 'auto' : 'none',
                  }}
                  className={`preserve-3d absolute w-[290px] sm:w-[345px] ${
                    isDragging
                      ? 'transition-none'
                      : 'transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'
                  }`}
                >
                  <div
                    className={`group relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[#4D5057] transition-shadow duration-500 ${
                      isCenter
                        ? 'ring-2 ring-[#D4AF63]/65 shadow-[0_36px_80px_rgba(0,0,0,0.55)]'
                        : 'ring-1 ring-white/10 shadow-[0_18px_40px_rgba(0,0,0,0.35)]'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      draggable={false}
                      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#32343A]/90 via-[#32343A]/18 to-transparent" />

                    {isCenter && (
                      <div className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF63]/45 bg-[#32343A]/85 text-[#F2D28B] shadow-md transition-transform duration-300 group-hover:scale-110">
                        <ZoomIn className="h-4 w-4" />
                      </div>
                    )}

                    <div className="absolute inset-x-0 bottom-0 p-6 text-[#F3EFE6]">
                      <p className="text-[10px] tracking-[0.24em] text-[#D4AF63] uppercase">
                        {item.category}
                      </p>
                      <h3 className="mt-1 font-editorial text-2xl font-light tracking-wide text-[#F2D28B]">
                        {item.title}
                      </h3>
                      {isCenter && (
                        <p className="mt-1 text-xs font-light text-[#F3EFE6]/80">{item.look}</p>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Controls */}
          <div className="mt-6 flex items-center justify-center gap-5">
            <button
              type="button"
              aria-label="Mẫu trước"
              onClick={prevSlide}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF63]/35 bg-[#4D5057] text-[#F2D28B] shadow-sm transition-all hover:border-[#F2D28B] hover:bg-[#D4AF63] hover:text-[#32343A] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2">
              {filteredItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Xem mẫu ${idx + 1}`}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === safeActive
                      ? 'w-8 bg-[#F2D28B]'
                      : 'w-2 bg-white/20 hover:bg-[#D4AF63]/60'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              aria-label="Mẫu tiếp theo"
              onClick={nextSlide}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF63]/35 bg-[#4D5057] text-[#F2D28B] shadow-sm transition-all hover:border-[#F2D28B] hover:bg-[#D4AF63] hover:text-[#32343A] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && filteredItems[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141518]/94 p-4 backdrop-blur-md sm:p-8"
        >
          <button
            type="button"
            aria-label="Đóng xem ảnh"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF63]/40 text-[#F2D28B] transition-colors hover:border-[#F7E3B0] hover:text-[#F7E3B0] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          {filteredItems.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Ảnh trước"
                onClick={showPrevLightbox}
                className="absolute left-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF63]/35 bg-[#32343A]/70 text-[#F2D28B] transition-colors hover:border-[#F7E3B0] hover:text-[#F7E3B0] cursor-pointer sm:left-8"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Ảnh tiếp theo"
                onClick={showNextLightbox}
                className="absolute right-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF63]/35 bg-[#32343A]/70 text-[#F2D28B] transition-colors hover:border-[#F7E3B0] hover:text-[#F7E3B0] cursor-pointer sm:right-8"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] max-w-2xl flex-col items-center"
          >
            <img
              src={filteredItems[lightboxIndex].image}
              alt={filteredItems[lightboxIndex].title}
              className="max-h-[74vh] w-auto rounded-2xl object-contain border border-[#D4AF63]/25 shadow-2xl"
            />
            <div className="mt-4 text-center text-[#F3EFE6]">
              <p className="text-[10px] tracking-[0.26em] text-[#D4AF63] uppercase">
                {filteredItems[lightboxIndex].category}
              </p>
              <h3 className="mt-1 font-editorial text-2xl font-light text-[#F2D28B]">
                {filteredItems[lightboxIndex].title}
              </h3>
              <p className="mt-1 text-xs text-[#D5D4DA]">
                {filteredItems[lightboxIndex].look}
              </p>
              {filteredItems[lightboxIndex].tiktokUrl && (
                <a
                  href={filteredItems[lightboxIndex].tiktokUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#D4AF63]/55 bg-[#4D5057]/80 px-5 py-2 text-[11px] font-medium tracking-[0.16em] text-[#F2D28B] uppercase backdrop-blur-sm transition-colors hover:bg-[#D4AF63] hover:text-[#32343A]"
                >
                  <span>Xem bài gốc trên TikTok</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
