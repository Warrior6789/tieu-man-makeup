import { ArrowUpRight } from 'lucide-react'
import { SERVICES } from '../data/atelierData'
import { Reveal, ImageReveal } from './ArtisticMotion'
import { Tilt3D } from './Motion3D'

export default function ServicesSection() {
  return (
    <section id="services" className="bg-[#4D5057] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-medium tracking-[0.3em] text-[#D4AF63] uppercase">
                Dịch vụ chuyên biệt
              </p>
              <h2 className="mt-3 font-editorial text-4xl leading-tight font-light text-[#F2D28B] sm:text-5xl">
                Cho mọi <span className="italic text-[#F7E3B0]">khoảnh khắc</span> tỏa sáng
              </h2>
            </div>
            <p className="text-xs tracking-[0.14em] text-[#D5D4DA] uppercase">
              Nhận makeup tận nơi • Kèm tạo kiểu tóc
            </p>
          </div>
        </Reveal>

        {/* 2 Interactive 3D Editorial Cards */}
        <div className="mx-auto mt-14 grid max-w-4xl gap-8 md:grid-cols-2">
          {SERVICES.map((service, i) => (
            <Reveal key={service.id} delay={i * 130}>
              <Tilt3D
                maxTilt={8}
                scale={1.02}
                className="h-full rounded-3xl"
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#42444A] shadow-[0_18px_46px_rgba(0,0,0,0.3)] transition-all duration-500 hover:border-[#D4AF63]/50 hover:shadow-[0_28px_64px_rgba(0,0,0,0.45)]">
                  {/* Large Image with Silk Curtain Reveal */}
                  <ImageReveal
                    src={service.image}
                    alt={service.title}
                    delay={i * 100}
                    className="aspect-[4/5] bg-[#3A3C42]"
                    imgClassName="group-hover:scale-105"
                  >
                    <div
                      style={{ transform: 'translateZ(30px)' }}
                      className="absolute top-4 left-4 rounded-full border border-[#D4AF63]/35 bg-[#32343A]/85 px-3.5 py-1.5 text-[10px] font-medium tracking-[0.22em] text-[#F2D28B] backdrop-blur-sm shadow-sm"
                    >
                      {service.number} • {service.subtitle}
                    </div>
                  </ImageReveal>

                  {/* Crisp, Minimal Content */}
                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-editorial text-2xl font-medium text-[#F2D28B] sm:text-[26px]">
                        {service.title}
                      </h3>
                      <span className="text-xs font-medium text-[#F7E3B0] whitespace-nowrap">
                        {service.priceFrom}
                      </span>
                    </div>

                    <p className="mt-3 text-xs leading-6 font-light text-[#D5D4DA]">
                      {service.tagline}
                    </p>

                    <div className="mt-auto pt-5">
                      <a
                        href="#portfolio"
                        className="group/btn inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.18em] text-[#F2D28B] uppercase transition-colors hover:text-[#F7E3B0]"
                      >
                        <span>Xem hình ảnh thực tế</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </a>
                    </div>
                  </div>
                </article>
              </Tilt3D>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
