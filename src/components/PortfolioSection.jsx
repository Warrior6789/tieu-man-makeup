import { useState } from 'react'
import { X, ChevronLeft, ChevronRight, ZoomIn, Layers, LayoutGrid } from 'lucide-react'
import { PORTFOLIO_ITEMS } from '../data/atelierData'
import { Reveal, ImageReveal } from './ArtisticMotion'
import { Tilt3D } from './Motion3D'

const CATEGORIES = ['Tất cả', 'Cô dâu Douyin', 'Cổ điển & Tiệc', 'Cổ trang & Kimono']

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState('Tất cả')
  const [viewMode, setViewMode] = useState('3d') // '3d' coverflow or 'grid'
  const [activeSlide, setActiveSlide] = useState(0)
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const filteredItems =
    activeCategory === 'Tất cả'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory)

  const safeActive = Math.min(activeSlide, Math.max(filteredItems.length - 1, 0))

  const prevSlide = () =>
    setActiveSlide((prev) => (prev <= 0 ? filteredItems.length - 1 : prev - 1))
  const nextSlide = () =>
    setActiveSlide((prev) => (prev >= filteredItems.length - 1 ? 0 : prev + 1))

  const showPrevLightbox = (e) => {
    e.stopPropagation()
    setLightboxIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev - 1))
  }

  const showNextLightbox = (e) => {
    e.stopPropagation()
    setLightboxIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev + 1))
  }

  return (
    <section id="portfolio" className="overflow-hidden bg-[#FDF9FA] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header + Filter + 3D/Grid Toggle */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-[11px] font-medium tracking-[0.3em] text-[#B9838E] uppercase">
                Lookbook 3D • @tieuman1011
              </p>
              <h2 className="mt-3 font-editorial text-4xl font-light text-[#231C1E] sm:text-5xl">
                Bộ sưu tập <span className="italic text-[#A46B76]">thực tế</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {CATEGORIES.map((category) => {
                const active = activeCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setActiveCategory(category)
                      setActiveSlide(0)
                      setLightboxIndex(null)
                    }}
                    className={`rounded-full px-4 py-2 text-xs tracking-[0.14em] uppercase transition-all duration-300 cursor-pointer ${
                      active
                        ? 'bg-[#211A1D] text-[#FDF9FA] border border-[#211A1D] shadow-sm'
                        : 'border border-[#EDDDE2] bg-transparent text-[#736469] hover:border-[#B9838E] hover:text-[#231C1E]'
                    }`}
                  >
                    {category}
                  </button>
                )
              })}

              {/* 3D Stage vs Grid Toggle */}
              <div className="ml-1 inline-flex rounded-full border border-[#EDDDE2] bg-[#F7EBEE]/70 p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('3d')}
                  title="Xem dạng sân khấu 3D"
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium transition-all cursor-pointer ${
                    viewMode === '3d'
                      ? 'bg-[#211A1D] text-[#FDF9FA] shadow-sm'
                      : 'text-[#736469] hover:text-[#231C1E]'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>3D</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  title="Xem dạng lưới"
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium transition-all cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-[#211A1D] text-[#FDF9FA] shadow-sm'
                      : 'text-[#736469] hover:text-[#231C1E]'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  <span>Lưới</span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* MODE 1: Interactive 3D Coverflow Stage */}
        {viewMode === '3d' ? (
          <div className="mt-14">
            <div className="perspective-1200 relative mx-auto flex h-[470px] sm:h-[540px] items-center justify-center">
              {filteredItems.map((item, idx) => {
                let offset = idx - safeActive
                const total = filteredItems.length
                if (total > 2) {
                  if (offset > total / 2) offset -= total
                  if (offset < -total / 2) offset += total
                }

                const isCenter = offset === 0
                const isVisible = Math.abs(offset) <= 2

                const translateX = offset * 245
                const translateZ = isCenter ? 70 : -Math.abs(offset) * 120
                const rotateY = offset * -24
                const scale = isCenter ? 1 : Math.max(0.76, 1 - Math.abs(offset) * 0.13)
                const opacity = !isVisible ? 0 : isCenter ? 1 : Math.max(0.42, 0.85 - Math.abs(offset) * 0.22)

                return (
                  <div
                    key={item.id}
                    onClick={() => (isCenter ? setLightboxIndex(idx) : setActiveSlide(idx))}
                    style={{
                      transform: `translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                      opacity,
                      zIndex: 30 - Math.abs(offset) * 5,
                      pointerEvents: isVisible ? 'auto' : 'none',
                    }}
                    className="preserve-3d absolute w-[290px] sm:w-[340px] cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  >
                    <div
                      className={`group relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[#EDDDE2] transition-shadow duration-500 ${
                        isCenter
                          ? 'ring-2 ring-[#B9838E]/50 shadow-[0_32px_70px_rgba(33,26,29,0.24)]'
                          : 'shadow-[0_18px_40px_rgba(33,26,29,0.14)]'
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#211A1D]/85 via-[#211A1D]/15 to-transparent" />

                      {isCenter && (
                        <div className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#FDF9FA]/90 text-[#231C1E] shadow-md transition-transform duration-300 group-hover:scale-110">
                          <ZoomIn className="h-4 w-4" />
                        </div>
                      )}

                      <div className="absolute inset-x-0 bottom-0 p-6 text-[#FDF9FA]">
                        <p className="text-[10px] tracking-[0.24em] text-[#DDAEB7] uppercase">
                          {item.category}
                        </p>
                        <h3 className="mt-1 font-editorial text-2xl font-light tracking-wide">
                          {item.title}
                        </h3>
                        {isCenter && (
                          <p className="mt-1 text-xs font-light text-white/80">{item.look}</p>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* 3D Carousel Controls */}
            <div className="mt-6 flex items-center justify-center gap-5">
              <button
                type="button"
                aria-label="Mẫu trước"
                onClick={prevSlide}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#EDDDE2] bg-[#FDF9FA] text-[#231C1E] shadow-sm transition-all hover:border-[#B9838E] hover:bg-[#211A1D] hover:text-[#FDF9FA] cursor-pointer"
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
                        ? 'w-8 bg-[#B9838E]'
                        : 'w-2 bg-[#DEC4CB] hover:bg-[#B9838E]/60'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                aria-label="Mẫu tiếp theo"
                onClick={nextSlide}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#EDDDE2] bg-[#FDF9FA] text-[#231C1E] shadow-sm transition-all hover:border-[#B9838E] hover:bg-[#211A1D] hover:text-[#FDF9FA] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        ) : (
          /* MODE 2: 3D Tilt Grid */
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, idx) => (
              <Reveal
                key={item.id}
                delay={(idx % 3) * 110}
                className={idx % 3 === 1 ? 'lg:translate-y-8' : ''}
              >
                <Tilt3D maxTilt={9} scale={1.02} className="rounded-3xl">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="group relative block aspect-[4/5] w-full overflow-hidden rounded-3xl bg-[#EDDDE2] text-left cursor-pointer focus:outline-none shadow-[0_14px_38px_rgba(33,26,29,0.08)] transition-shadow duration-500 hover:shadow-[0_24px_56px_rgba(33,26,29,0.16)]"
                  >
                    <ImageReveal
                      src={item.image}
                      alt={item.title}
                      delay={(idx % 3) * 90}
                      className="h-full w-full"
                      imgClassName="group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#211A1D]/85 via-[#211A1D]/15 to-transparent opacity-75 transition-opacity duration-500 sm:opacity-0 sm:group-hover:opacity-100" />

                    <div className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#FDF9FA]/90 text-[#231C1E] opacity-0 scale-90 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100">
                      <ZoomIn className="h-4 w-4" />
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-6 text-[#FDF9FA] transition-all duration-500 sm:translate-y-3 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                      <p className="text-[10px] tracking-[0.24em] text-[#DDAEB7] uppercase">
                        {item.category}
                      </p>
                      <h3 className="mt-1 font-editorial text-2xl font-light tracking-wide">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs font-light text-white/75">{item.look}</p>
                    </div>
                  </button>
                </Tilt3D>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && filteredItems[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#211A1D]/92 p-4 backdrop-blur-md sm:p-8"
        >
          <button
            type="button"
            aria-label="Đóng xem ảnh"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-[#FDF9FA] transition-colors hover:border-[#DDAEB7] hover:text-[#DDAEB7] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          {filteredItems.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Ảnh trước"
                onClick={showPrevLightbox}
                className="absolute left-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#211A1D]/60 text-[#FDF9FA] transition-colors hover:border-[#DDAEB7] hover:text-[#DDAEB7] cursor-pointer sm:left-8"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Ảnh tiếp theo"
                onClick={showNextLightbox}
                className="absolute right-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#211A1D]/60 text-[#FDF9FA] transition-colors hover:border-[#DDAEB7] hover:text-[#DDAEB7] cursor-pointer sm:right-8"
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
              className="max-h-[74vh] w-auto rounded-2xl object-contain border border-white/10 shadow-2xl"
            />
            <div className="mt-4 text-center text-[#FDF9FA]">
              <p className="text-[10px] tracking-[0.26em] text-[#DDAEB7] uppercase">
                {filteredItems[lightboxIndex].category}
              </p>
              <h3 className="mt-1 font-editorial text-2xl font-light">
                {filteredItems[lightboxIndex].title}
              </h3>
              <p className="mt-1 text-xs text-white/70">
                {filteredItems[lightboxIndex].look}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
