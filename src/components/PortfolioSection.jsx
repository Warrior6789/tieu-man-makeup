import { useState } from 'react'
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'
import { PORTFOLIO_ITEMS } from '../data/atelierData'
import { Reveal, ImageReveal } from './ArtisticMotion'

const CATEGORIES = ['Tất cả', 'Cô dâu Douyin', 'Cổ điển & Tiệc', 'Cổ trang & Kimono']

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState('Tất cả')
  const [selectedIndex, setSelectedIndex] = useState(null)

  const filteredItems =
    activeCategory === 'Tất cả'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory)

  const openLightbox = (index) => setSelectedIndex(index)
  const closeLightbox = () => setSelectedIndex(null)

  const showPrev = (e) => {
    e.stopPropagation()
    setSelectedIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev - 1))
  }

  const showNext = (e) => {
    e.stopPropagation()
    setSelectedIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev + 1))
  }

  return (
    <section id="portfolio" className="bg-[#FAF7F2] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header + Filter */}
        <Reveal>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-medium tracking-[0.3em] text-[#B89768] uppercase">
                Lookbook 2026
              </p>
              <h2 className="mt-3 font-editorial text-4xl font-light text-[#1C1917] sm:text-5xl">
                Bộ sưu tập <span className="italic text-[#9C7B4F]">tiêu biểu</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => {
                const active = activeCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setActiveCategory(category)
                      setSelectedIndex(null)
                    }}
                    className={`rounded-full px-5 py-2 text-xs tracking-[0.16em] uppercase transition-all duration-300 cursor-pointer ${
                      active
                        ? 'bg-[#141210] text-[#FAF7F2] border border-[#141210] shadow-sm'
                        : 'border border-[#E8DFD1] bg-transparent text-[#6E655E] hover:border-[#B89768] hover:text-[#1C1917]'
                    }`}
                  >
                    {category}
                  </button>
                )
              })}
            </div>
          </div>
        </Reveal>

        {/* Staggered Editorial Gallery Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={(idx % 3) * 110}
              className={idx % 3 === 1 ? 'lg:translate-y-8' : ''}
            >
              <button
                type="button"
                onClick={() => openLightbox(idx)}
                className="group relative block aspect-[4/5] w-full overflow-hidden rounded-3xl bg-[#E8DFD1] text-left cursor-pointer focus:outline-none shadow-[0_14px_38px_rgba(20,18,16,0.06)] transition-shadow duration-500 hover:shadow-[0_24px_56px_rgba(20,18,16,0.14)]"
              >
                <ImageReveal
                  src={item.image}
                  alt={item.title}
                  delay={(idx % 3) * 90}
                  className="h-full w-full"
                  imgClassName="group-hover:scale-105"
                />

                {/* Hover Editorial Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#141210]/85 via-[#141210]/15 to-transparent opacity-75 transition-opacity duration-500 sm:opacity-0 sm:group-hover:opacity-100" />

                <div className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF7F2]/90 text-[#1C1917] opacity-0 scale-90 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100">
                  <ZoomIn className="h-4 w-4" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6 text-[#FAF7F2] transition-all duration-500 sm:translate-y-3 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                  <p className="text-[10px] tracking-[0.24em] text-[#D4B88C] uppercase">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-editorial text-2xl font-light tracking-wide">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-light text-white/75">{item.look}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedIndex !== null && filteredItems[selectedIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141210]/92 p-4 backdrop-blur-md sm:p-8"
        >
          <button
            type="button"
            aria-label="Đóng xem ảnh"
            onClick={closeLightbox}
            className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-[#FAF7F2] transition-colors hover:border-[#D4B88C] hover:text-[#D4B88C] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          {filteredItems.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Ảnh trước"
                onClick={showPrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#141210]/60 text-[#FAF7F2] transition-colors hover:border-[#D4B88C] hover:text-[#D4B88C] cursor-pointer sm:left-8"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Ảnh tiếp theo"
                onClick={showNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#141210]/60 text-[#FAF7F2] transition-colors hover:border-[#D4B88C] hover:text-[#D4B88C] cursor-pointer sm:right-8"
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
              src={filteredItems[selectedIndex].image}
              alt={filteredItems[selectedIndex].title}
              className="max-h-[74vh] w-auto rounded-2xl object-contain border border-white/10"
            />
            <div className="mt-4 text-center text-[#FAF7F2]">
              <p className="text-[10px] tracking-[0.26em] text-[#D4B88C] uppercase">
                {filteredItems[selectedIndex].category}
              </p>
              <h3 className="mt-1 font-editorial text-2xl font-light">
                {filteredItems[selectedIndex].title}
              </h3>
              <p className="mt-1 text-xs text-white/70">
                {filteredItems[selectedIndex].look}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
