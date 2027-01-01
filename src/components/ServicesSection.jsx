import { ArrowUpRight } from 'lucide-react'
import { SERVICES } from '../data/atelierData'
import { Reveal, ImageReveal } from './ArtisticMotion'

export default function ServicesSection({ onSelectService }) {
  return (
    <section id="services" className="bg-[#F2ECE1]/65 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-medium tracking-[0.3em] text-[#B89768] uppercase">
                Dịch vụ chuyên biệt
              </p>
              <h2 className="mt-3 font-editorial text-4xl leading-tight font-light text-[#1C1917] sm:text-5xl">
                Cho mọi <span className="italic text-[#9C7B4F]">khoảnh khắc</span> tỏa sáng
              </h2>
            </div>
            <p className="text-xs tracking-[0.14em] text-[#6E655E] uppercase">
              Kèm chăm sóc da &amp; tạo kiểu tóc
            </p>
          </div>
        </Reveal>

        {/* 3 Visual-First Editorial Cards */}
        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <Reveal key={service.id} delay={i * 130}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#E8DFD1] bg-[#FAF7F2] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#B89768]/60 hover:shadow-[0_26px_58px_rgba(20,18,16,0.09)]">
                {/* Large Image with Silk Curtain Reveal */}
                <ImageReveal
                  src={service.image}
                  alt={service.title}
                  delay={i * 100}
                  className="aspect-[4/5] bg-[#E8DFD1]"
                  imgClassName="group-hover:scale-105"
                >
                  <div className="absolute top-4 left-4 rounded-full bg-[#FAF7F2]/90 px-3.5 py-1.5 text-[10px] font-medium tracking-[0.22em] text-[#1C1917] backdrop-blur-sm">
                    {service.number} • {service.subtitle}
                  </div>
                </ImageReveal>

                {/* Crisp, Minimal Content */}
                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-editorial text-2xl font-medium text-[#1C1917] sm:text-[26px]">
                      {service.title}
                    </h3>
                    <span className="text-xs font-medium text-[#9C7B4F] whitespace-nowrap">
                      {service.priceFrom}
                    </span>
                  </div>

                  <p className="mt-3 text-xs leading-6 font-light text-[#6E655E]">
                    {service.tagline}
                  </p>

                  <div className="mt-auto pt-6">
                    <button
                      onClick={() => onSelectService(service.title)}
                      className="group/btn flex w-full items-center justify-between rounded-full border border-[#1C1917]/20 px-6 py-3.5 text-xs font-medium tracking-[0.18em] text-[#1C1917] uppercase transition-all duration-300 hover:border-[#141210] hover:bg-[#141210] hover:text-[#FAF7F2] cursor-pointer"
                    >
                      <span>Đặt lịch</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
