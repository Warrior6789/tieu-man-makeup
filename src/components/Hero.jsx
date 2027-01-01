import { useEffect, useState } from 'react'
import { ArrowDownRight, Sparkles, CalendarCheck } from 'lucide-react'
import { ImageReveal, RotatingSeal } from './ArtisticMotion'

export default function Hero({ onBookClick }) {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const parallaxImg = Math.min(scrollY * 0.08, 42)
  const parallaxBadge = Math.min(scrollY * -0.05, 0)

  return (
    <section className="relative overflow-hidden bg-[#FAF7F2] pt-28 pb-20 lg:pt-36 lg:pb-28">
      {/* Ambient slowly breathing champagne orbs */}
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -top-24 right-4 h-[520px] w-[520px] rounded-full bg-[#B89768]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-float-delayed pointer-events-none absolute bottom-0 -left-28 h-[420px] w-[420px] rounded-full bg-[#E8DFD1]/70 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6">
            <div className="animate-hero-1 inline-flex items-center gap-2.5 rounded-full border border-[#B89768]/35 bg-[#F2ECE1]/70 px-4 py-1.5 text-[10px] font-medium tracking-[0.26em] text-[#8E7047] uppercase">
              <Sparkles className="h-3 w-3 text-[#B89768]" />
              <span>Makeup Atelier • TP. Hồ Chí Minh</span>
            </div>

            <h1 className="animate-hero-2 mt-7 font-editorial text-5xl leading-[1.04] font-light tracking-[-0.01em] text-[#1C1917] sm:text-6xl lg:text-[72px]">
              Tôn vinh vẻ đẹp{' '}
              <span className="shimmer-gold italic">nguyên bản</span> &amp; thanh lịch.
            </h1>

            <p className="animate-hero-3 mt-6 max-w-md text-sm leading-7 font-light text-[#6E655E] sm:text-base">
              Nghệ thuật trang điểm tối giản cho cô dâu, đêm tiệc và ống kính editorial.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="animate-hero-4 mt-9 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onBookClick()}
                className="group inline-flex items-center gap-3 rounded-full bg-[#141210] px-8 py-4 text-xs font-medium tracking-[0.2em] text-[#FAF7F2] uppercase transition-all duration-300 hover:bg-[#B89768] hover:shadow-[0_14px_34px_rgba(184,151,104,0.32)] cursor-pointer"
              >
                <span>Đặt lịch tư vấn</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 rounded-full border border-[#1C1917]/20 px-7 py-4 text-xs font-medium tracking-[0.2em] text-[#1C1917] uppercase transition-all duration-300 hover:border-[#B89768] hover:text-[#9C7B4F]"
              >
                Xem Lookbook
              </a>
            </div>

            {/* Minimal Metrics */}
            <div className="animate-hero-4 mt-12 flex items-center gap-10 border-t border-[#E8DFD1] pt-7 max-w-md">
              <div>
                <p className="font-editorial text-3xl font-medium text-[#1C1917] sm:text-4xl">
                  2<span className="text-[#B89768]">+</span>
                </p>
                <p className="mt-0.5 text-[10px] tracking-[0.16em] text-[#6E655E] uppercase">
                  Năm nghề
                </p>
              </div>
              <div className="h-8 w-[1px] bg-[#E8DFD1]" />
              <div>
                <p className="font-editorial text-3xl font-medium text-[#1C1917] sm:text-4xl">
                  500<span className="text-[#B89768]">+</span>
                </p>
                <p className="mt-0.5 text-[10px] tracking-[0.16em] text-[#6E655E] uppercase">
                  Cô dâu &amp; VIP
                </p>
              </div>
              <div className="h-8 w-[1px] bg-[#E8DFD1]" />
              <div>
                <p className="font-editorial text-3xl font-medium text-[#1C1917] sm:text-4xl">
                  100<span className="text-[#B89768]">%</span>
                </p>
                <p className="mt-0.5 text-[10px] tracking-[0.16em] text-[#6E655E] uppercase">
                  High-End
                </p>
              </div>
            </div>
          </div>

          {/* Editorial Portrait Column with Parallax + Rotating Seal */}
          <div className="relative lg:col-span-6">
            <div
              style={{ transform: `translate3d(0, ${parallaxImg}px, 0)` }}
              className="relative mx-auto max-w-[460px] transition-transform duration-150 ease-out lg:ml-auto lg:mr-0"
            >
              {/* Rotating circular editorial seal */}
              <RotatingSeal className="absolute -top-8 -right-6 z-20 hidden sm:flex" />

              {/* Decorative thin champagne arch frame offset */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 translate-x-3 translate-y-3 rounded-t-[260px] rounded-b-[32px] border border-[#B89768]/40 hidden sm:block"
              />

              {/* Main Arched Editorial Image with Silk Curtain Reveal */}
              <ImageReveal
                src="/images/hero-editorial.jpg"
                alt="Tiểu Mẫn Makeup — Phong cách trang điểm trong suốt sang trọng"
                className="aspect-[4/5] rounded-t-[250px] rounded-b-[28px] bg-[#E8DFD1] shadow-[0_28px_68px_rgba(20,18,16,0.13)]"
                imgClassName="hover:scale-105"
              >
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141210]/25 via-transparent to-transparent" />
              </ImageReveal>

              {/* Floating Availability Glass Card */}
              <div
                style={{ transform: `translate3d(0, ${parallaxBadge}px, 0)` }}
                className="absolute -bottom-6 left-4 right-4 sm:right-auto sm:-left-10 sm:w-72 rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2]/92 p-4 backdrop-blur-md shadow-[0_16px_38px_rgba(20,18,16,0.1)]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#141210] text-[#D4B88C]">
                    <CalendarCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-medium tracking-[0.2em] text-[#B89768] uppercase">
                      Mùa cưới 2026
                    </p>
                    <p className="mt-0.5 text-xs text-[#1C1917]">
                      Đang mở lịch giữ chỗ cuối tuần
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Minimalist Scroll Cue */}
        <div className="mt-16 hidden items-center gap-3 text-[10px] tracking-[0.28em] text-[#6E655E]/70 uppercase lg:flex">
          <div className="h-10 w-[1px] overflow-hidden bg-[#E8DFD1]">
            <div className="h-full w-full bg-[#B89768] animate-scroll-line" />
          </div>
          <span>Cuộn để khám phá</span>
        </div>
      </div>
    </section>
  )
}
