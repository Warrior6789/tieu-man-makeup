import { Check, Sparkles } from 'lucide-react'
import { PRICING_PACKAGES } from '../data/atelierData'
import { Reveal } from './ArtisticMotion'
import { Tilt3D } from './Motion3D'

export default function PricingSection() {
  return (
    <section id="pricing" className="bg-[#F7EBEE]/60 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <Reveal>
          <div className="mx-auto max-w-xl text-center">
            <p className="text-[11px] font-medium tracking-[0.3em] text-[#B9838E] uppercase">
              Bảng giá tham khảo
            </p>
            <h2 className="mt-3 font-editorial text-4xl font-light text-[#231C1E] sm:text-5xl">
              Gói <span className="italic text-[#A46B76]">Tiêu chuẩn &amp; Concept</span>
            </h2>
            <p className="mt-3 text-xs font-light text-[#736469]">
              Nhận makeup tận nơi theo lịch hẹn — di chuyển linh hoạt theo địa điểm của khách.
            </p>
          </div>
        </Reveal>

        {/* 3 Rate Cards with 3D Tilt */}
        <div className="mt-16 grid items-stretch gap-8 lg:grid-cols-3">
          {PRICING_PACKAGES.map((pkg, i) => (
            <Reveal key={pkg.id} delay={i * 120} className="flex">
              <Tilt3D
                maxTilt={7}
                scale={1.02}
                glareColor={
                  pkg.featured ? 'rgba(221, 174, 183, 0.22)' : 'rgba(255, 240, 244, 0.4)'
                }
                className="flex w-full rounded-3xl"
              >
                <div
                  className={`relative flex w-full flex-col rounded-3xl p-8 sm:p-9 transition-all duration-500 ${
                    pkg.featured
                      ? 'bg-[#211A1D] text-[#FDF9FA] shadow-[0_28px_70px_rgba(33,26,29,0.22)] lg:-translate-y-3 border border-[#B9838E]/50'
                      : 'bg-[#FDF9FA] text-[#231C1E] border border-[#EDDDE2] hover:border-[#B9838E]/60 hover:shadow-[0_20px_48px_rgba(33,26,29,0.08)]'
                  }`}
                >
                  {pkg.badge && (
                    <div
                      style={{ transform: 'translateZ(26px)' }}
                      className="absolute -top-3.5 left-8 inline-flex items-center gap-1.5 rounded-full bg-[#B9838E] px-4 py-1 text-[10px] font-medium tracking-[0.2em] text-[#FDF9FA] uppercase shadow-md"
                    >
                      <Sparkles className="h-3 w-3" />
                      <span>{pkg.badge}</span>
                    </div>
                  )}

                  <p
                    className={`text-[10px] font-medium tracking-[0.26em] uppercase ${
                      pkg.featured ? 'text-[#DDAEB7]' : 'text-[#B9838E]'
                    }`}
                  >
                    {pkg.label}
                  </p>

                  <h3 className="mt-2 font-editorial text-3xl font-light">{pkg.name}</h3>

                  <div className="mt-5 flex items-baseline gap-2 border-b pb-6 border-current/10">
                    <span className="font-editorial text-4xl font-medium tracking-tight sm:text-[42px]">
                      {pkg.price}
                    </span>
                    <span
                      className={`text-xs font-light ${
                        pkg.featured ? 'text-white/60' : 'text-[#736469]'
                      }`}
                    >
                      {pkg.unit}
                    </span>
                  </div>

                  <ul className="mt-7 space-y-3.5">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-xs leading-relaxed">
                        <Check
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                            pkg.featured ? 'text-[#DDAEB7]' : 'text-[#B9838E]'
                          }`}
                        />
                        <span className={pkg.featured ? 'text-white/85' : 'text-[#231C1E]/85'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Tilt3D>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
