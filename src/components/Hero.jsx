import { useEffect, useState } from 'react'
import { ArrowDownRight, Sparkles } from 'lucide-react'
import { ImageReveal, RotatingSeal } from './ArtisticMotion'
import { Tilt3D, FloatingPearls3D } from './Motion3D'

export default function Hero() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const parallaxImg = Math.min(scrollY * 0.07, 44)
  const watermarkShift = Math.min(scrollY * 0.14, 90)

  return (
    <section className="relative flex min-h-[94vh] flex-col justify-between overflow-hidden bg-[#FDF9FA] pt-28 pb-12 lg:pt-32 lg:pb-14">
      {/* 3D Floating Pearls */}
      <FloatingPearls3D variant="light" />

      {/* Giant Vogue-style background serif watermark */}
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(-${watermarkShift}px, 0, 0)` }}
        className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 whitespace-nowrap font-editorial text-[22vw] leading-none font-light tracking-[0.06em] text-[#B9838E]/[0.06] select-none transition-transform duration-150 ease-out"
      >
        TIỂU MẪN MAKEUP
      </div>

      {/* Ambient slowly breathing rose-pearl orbs */}
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -top-24 right-4 h-[520px] w-[520px] rounded-full bg-[#DDAEB7]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-float-delayed pointer-events-none absolute bottom-0 -left-28 h-[420px] w-[420px] rounded-full bg-[#F7EBEE]/90 blur-3xl"
      />

      {/* Main Editorial Cover Grid */}
      <div className="relative mx-auto my-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Editorial Typography Column */}
          <div className="relative z-20 lg:col-span-6">
            <div className="animate-hero-1 inline-flex items-center gap-2.5 rounded-full border border-[#B9838E]/35 bg-[#F7EBEE]/85 px-4 py-1.5 text-[10px] font-medium tracking-[0.26em] text-[#9A636E] uppercase">
              <Sparkles className="h-3 w-3 text-[#B9838E]" />
              <span>Freelance Makeup Artist • Long Khánh</span>
            </div>

            <h1 className="animate-hero-2 mt-7 font-editorial text-5xl leading-[1.01] font-light tracking-[-0.015em] text-[#231C1E] sm:text-6xl lg:text-[78px] xl:text-[84px]">
              Nhẹ nhàng nhưng{' '}
              <span className="shimmer-gold italic block sm:inline">không tầm thường</span>.
            </h1>

            <p className="animate-hero-3 mt-6 max-w-md text-sm leading-7 font-light text-[#736469] sm:text-base">
              Lớp nền sứ trong veo, ngọt ngào và thanh lịch — nhận makeup tận nơi cho cô dâu,
              dự tiệc cổ điển và concept nghệ thuật.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="animate-hero-4 mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#portfolio"
                className="group inline-flex items-center gap-3 rounded-full bg-[#211A1D] px-8 py-4 text-xs font-medium tracking-[0.2em] text-[#FDF9FA] uppercase transition-all duration-300 hover:bg-[#B9838E] hover:shadow-[0_14px_34px_rgba(185,131,142,0.35)]"
              >
                <span>Xem bộ sưu tập</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="https://www.tiktok.com/@tieuman1011"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#231C1E]/20 bg-[#FDF9FA]/60 px-7 py-4 text-xs font-medium tracking-[0.2em] text-[#231C1E] uppercase backdrop-blur-sm transition-all duration-300 hover:border-[#B9838E] hover:text-[#A46B76]"
              >
                TikTok @tieuman1011
              </a>
            </div>
          </div>

          {/* Interactive 3D Diorama Portrait Column */}
          <div className="relative z-10 lg:col-span-6">
            <div
              style={{ transform: `translate3d(0, ${parallaxImg}px, 0)` }}
              className="relative mx-auto max-w-[440px] transition-transform duration-150 ease-out lg:ml-auto lg:mr-0"
            >
              <Tilt3D
                maxTilt={9}
                scale={1.015}
                glare={false}
                className="relative rounded-t-[250px] rounded-b-[28px]"
              >
                {/* Z-Layer 1: Offset rose-gold arch frame */}
                <div
                  aria-hidden="true"
                  style={{ transform: 'translateZ(-18px)' }}
                  className="absolute -inset-3 translate-x-3 translate-y-3 rounded-t-[260px] rounded-b-[32px] border border-[#B9838E]/45 hidden sm:block"
                />

                {/* Z-Layer 2: Main Arched Editorial Image */}
                <div
                  style={{ transform: 'translateZ(20px)' }}
                  className="relative overflow-hidden rounded-t-[250px] rounded-b-[28px] bg-[#EDDDE2] shadow-[0_36px_80px_rgba(33,26,29,0.18)]"
                >
                  <ImageReveal
                    src="/images/hero-douyin-bridal.png"
                    alt="Tiểu Mẫn Makeup — Phong cách trang điểm Cô Dâu trong suốt ngọt ngào"
                    className="aspect-[4/5]"
                    imgClassName="hover:scale-105"
                  >
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#211A1D]/20 via-transparent to-transparent" />
                  </ImageReveal>
                </div>

                {/* Z-Layer 3: Floating Rotating Seal */}
                <div
                  style={{ transform: 'translateZ(56px)' }}
                  className="absolute -top-8 -right-6 z-20 hidden sm:block"
                >
                  <RotatingSeal />
                </div>

                {/* Z-Layer 4: Floating Glass Signature Card */}
                <div
                  style={{ transform: 'translateZ(68px)' }}
                  className="absolute -bottom-6 left-4 right-4 sm:right-auto sm:-left-10 sm:w-76 rounded-2xl border border-[#EDDDE2] bg-[#FDF9FA]/92 p-4 backdrop-blur-md shadow-[0_20px_44px_rgba(33,26,29,0.14)]"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#211A1D] text-[#DDAEB7]">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-[10px] font-medium tracking-[0.2em] text-[#B9838E] uppercase">
                        Signature Look
                      </p>
                      <p className="mt-0.5 text-xs text-[#231C1E]">
                        Nền sứ hồng dâu • Mi búp bê ngọt ngào
                      </p>
                    </div>
                  </div>
                </div>
              </Tilt3D>
            </div>
          </div>
        </div>
      </div>

      {/* Magazine-style Editorial Bottom Bar */}
      <div className="relative z-10 mx-auto mt-16 w-full max-w-7xl px-6 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-[#EDDDE2] pt-6">
          <div className="flex items-center gap-8 sm:gap-12">
            <div>
              <p className="font-editorial text-2xl font-medium text-[#231C1E] sm:text-3xl">
                2<span className="text-[#B9838E]">+</span>
              </p>
              <p className="text-[10px] tracking-[0.16em] text-[#736469] uppercase">Năm nghề</p>
            </div>
            <div className="h-7 w-[1px] bg-[#EDDDE2]" />
            <div>
              <p className="font-editorial text-2xl font-medium text-[#231C1E] sm:text-3xl">
                8.4K<span className="text-[#B9838E]">+</span>
              </p>
              <p className="text-[10px] tracking-[0.16em] text-[#736469] uppercase">
                Lượt yêu thích
              </p>
            </div>
            <div className="h-7 w-[1px] bg-[#EDDDE2]" />
            <div>
              <p className="font-editorial text-2xl font-medium text-[#231C1E] sm:text-3xl">
                100<span className="text-[#B9838E]">%</span>
              </p>
              <p className="text-[10px] tracking-[0.16em] text-[#736469] uppercase">High-End</p>
            </div>
          </div>

          <div className="hidden items-center gap-3 text-[10px] tracking-[0.28em] text-[#736469]/75 uppercase sm:flex">
            <div className="h-8 w-[1px] overflow-hidden bg-[#EDDDE2]">
              <div className="h-full w-full bg-[#B9838E] animate-scroll-line" />
            </div>
            <span>Cuộn để khám phá</span>
          </div>
        </div>
      </div>
    </section>
  )
}
