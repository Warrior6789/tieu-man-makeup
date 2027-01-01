import { Check, ArrowUpRight, Sparkles } from 'lucide-react'
import { PRICING_PACKAGES } from '../data/atelierData'
import { Reveal } from './ArtisticMotion'

export default function PricingSection({ onSelectPackage }) {
  return (
    <section id="pricing" className="bg-[#F2ECE1]/70 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <Reveal>
          <div className="mx-auto max-w-xl text-center">
            <p className="text-[11px] font-medium tracking-[0.3em] text-[#B89768] uppercase">
              Bảng giá dịch vụ
            </p>
            <h2 className="mt-3 font-editorial text-4xl font-light text-[#1C1917] sm:text-5xl">
              Gói <span className="italic text-[#9C7B4F]">Tiêu chuẩn &amp; VIP</span>
            </h2>
          </div>
        </Reveal>

        {/* 3 Rate Cards */}
        <div className="mt-16 grid items-stretch gap-8 lg:grid-cols-3">
          {PRICING_PACKAGES.map((pkg, i) => (
            <Reveal key={pkg.id} delay={i * 120} className="flex">
              <div
                className={`relative flex w-full flex-col rounded-3xl p-8 sm:p-9 transition-all duration-500 ${
                  pkg.featured
                    ? 'bg-[#141210] text-[#FAF7F2] shadow-[0_28px_70px_rgba(20,18,16,0.22)] lg:-translate-y-3 border border-[#B89768]/50'
                    : 'bg-[#FAF7F2] text-[#1C1917] border border-[#E8DFD1] hover:-translate-y-1 hover:border-[#B89768]/60 hover:shadow-[0_20px_48px_rgba(20,18,16,0.06)]'
                }`}
              >
                {pkg.badge && (
                  <div className="absolute -top-3.5 left-8 inline-flex items-center gap-1.5 rounded-full bg-[#B89768] px-4 py-1 text-[10px] font-medium tracking-[0.2em] text-[#141210] uppercase">
                    <Sparkles className="h-3 w-3" />
                    <span>{pkg.badge}</span>
                  </div>
                )}

                <p
                  className={`text-[10px] font-medium tracking-[0.26em] uppercase ${
                    pkg.featured ? 'text-[#D4B88C]' : 'text-[#B89768]'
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
                      pkg.featured ? 'text-white/60' : 'text-[#6E655E]'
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
                          pkg.featured ? 'text-[#D4B88C]' : 'text-[#B89768]'
                        }`}
                      />
                      <span className={pkg.featured ? 'text-white/85' : 'text-[#1C1917]/85'}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-9">
                  <button
                    type="button"
                    onClick={() => onSelectPackage(`${pkg.name} (${pkg.label})`)}
                    className={`group flex w-full items-center justify-center gap-2 rounded-full py-4 text-xs font-medium tracking-[0.2em] uppercase transition-all duration-300 cursor-pointer ${
                      pkg.featured
                        ? 'bg-[#B89768] text-[#141210] hover:bg-[#D4B88C]'
                        : 'border border-[#1C1917] bg-transparent text-[#1C1917] hover:bg-[#141210] hover:text-[#FAF7F2]'
                    }`}
                  >
                    <span>Giữ lịch gói này</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
