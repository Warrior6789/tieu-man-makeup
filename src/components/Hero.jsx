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
    <section className="relative flex min-h-[94vh] flex-col justify-between overflow-hidden bg-[#FCFBFA] pt-28 pb-12 lg:pt-32 lg:pb-14">
      {/* 3D Floating White & Champagne Pearls */}
      <FloatingPearls3D variant="light" />

      {/* Giant Vogue-style background serif watermark */}
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(-${watermarkShift}px, 0, 0)` }}
        className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 whitespace-nowrap font-editorial text-[22vw] leading-none font-light tracking-[0.06em] text-[#C9A456]/[0.055] select-none transition-transform duration-150 ease-out"
      >
        NGUYỄN MẪN MAKEUP
      </div>

      {/* Ambient slowly breathing soft silk & champagne orbs */}
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -top-24 right-4 h-[520px] w-[520px] rounded-full bg-[#E8D5AE]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-float-delayed pointer-events-none absolute bottom-0 -left-28 h-[420px] w-[420px] rounded-full bg-[#F4F1EC] blur-3xl"
      />

      {/* Main Editorial Cover Grid */}
      <div className="relative mx-auto my-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Editorial Typography Column */}
          <div className="relative z-20 lg:col-span-6">
            <div className="animate-hero-1 inline-flex items-center gap-2.5 rounded-full border border-[#C9A456]/35 bg-white/85 px-4 py-1.5 text-[10px] font-medium tracking-[0.26em] text-[#967330] uppercase shadow-[0_2px_12px_rgba(31,30,28,0.03)]">
              <Sparkles className="h-3 w-3 text-[#B8934A]" />
              <span>Trang điểm tận nơi • Long Khánh</span>
            </div>

            <h1 className="animate-hero-2 mt-7 font-editorial text-5xl leading-[1.01] font-light tracking-[-0.015em] text-[#1F1E1C] sm:text-6xl lg:text-[78px] xl:text-[84px]">
              Nhẹ nhàng nhưng{' '}
              <span className="shimmer-gold italic block sm:inline">không tầm thường</span>.
            </h1>

            <p className="animate-hero-3 mt-6 max-w-md text-sm leading-7 font-light text-[#6E6A63] sm:text-base">
              Lớp nền sứ trong veo, ngọt ngào và thanh lịch — nhận makeup tận nơi cho cô dâu,
              dự tiệc cổ điển và chụp hình nghệ thuật.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="animate-hero-4 mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#portfolio"
                className="group inline-flex items-center gap-3 rounded-full bg-[#1F1E1C] px-8 py-4 text-xs font-medium tracking-[0.2em] text-[#FCFBFA] uppercase transition-all duration-300 hover:bg-[#A8833B] hover:shadow-[0_14px_34px_rgba(168,131,59,0.26)]"
              >
                <span>Xem bộ sưu tập</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="https://www.tiktok.com/@tieuman1011"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#1F1E1C]/18 bg-white/75 px-7 py-4 text-xs font-medium tracking-[0.2em] text-[#1F1E1C] uppercase backdrop-blur-sm transition-all duration-300 hover:border-[#A8833B] hover:text-[#A8833B]"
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
                {/* Z-Layer 1: Offset champagne arch frame */}
                <div
                  aria-hidden="true"
                  style={{ transform: 'translateZ(-18px)' }}
                  className="absolute -inset-3 translate-x-3 translate-y-3 rounded-t-[260px] rounded-b-[32px] border border-[#C9A456]/45 hidden sm:block"
                />

                {/* Z-Layer 2: Main Arched Editorial Image */}
                <div
                  style={{ transform: 'translateZ(20px)' }}
                  className="relative overflow-hidden rounded-t-[250px] rounded-b-[28px] bg-[#F4F1EC] shadow-[0_32px_72px_rgba(31,30,28,0.12)]"
                >
                  <ImageReveal
                    src="/images/hero-bride.jpg"
                    alt="Nguyễn Mẫn Makeup — Cô dâu voan ngọc trai trong trẻo"
                    className="aspect-[4/5]"
                    imgClassName="object-top hover:scale-105"
                  >
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F1E1C]/18 via-transparent to-transparent" />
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
                  className="absolute -bottom-6 left-4 right-4 sm:right-auto sm:-left-10 sm:w-76 rounded-2xl border border-[#E9E4DC] bg-white/92 p-4 backdrop-blur-md shadow-[0_18px_40px_rgba(31,30,28,0.09)]"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1F1E1C] text-[#DFC07C]">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-[10px] font-medium tracking-[0.2em] text-[#A8833B] uppercase">
                        Phong cách nổi bật
                      </p>
                      <p className="mt-0.5 text-xs text-[#1F1E1C]">
                        Nền sứ trong veo • Mi búp bê ngọt ngào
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
        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-[#E9E4DC] pt-6">
          <div className="flex items-center gap-8 sm:gap-12">
            <div>
              <p className="font-editorial text-2xl font-medium text-[#1F1E1C] sm:text-3xl">
                8.4K<span className="text-[#A8833B]">+</span>
              </p>
              <p className="text-[10px] tracking-[0.16em] text-[#6E6A63] uppercase">
                Lượt yêu thích
              </p>
            </div>
            <div className="h-7 w-[1px] bg-[#E9E4DC]" />
            <div>
              <p className="font-editorial text-2xl font-medium text-[#1F1E1C] sm:text-3xl">
                100<span className="text-[#A8833B]">%</span>
              </p>
              <p className="text-[10px] tracking-[0.16em] text-[#6E6A63] uppercase">
                Mỹ phẩm cao cấp
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-3 text-[10px] tracking-[0.28em] text-[#6E6A63]/80 uppercase sm:flex">
            <div className="h-8 w-[1px] overflow-hidden bg-[#E9E4DC]">
              <div className="h-full w-full bg-[#B8934A] animate-scroll-line" />
            </div>
            <span>Cuộn để khám phá</span>
          </div>
        </div>
      </div>
    </section>
  )
}
