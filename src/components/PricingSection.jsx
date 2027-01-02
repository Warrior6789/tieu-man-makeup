import { useState } from 'react'
import { Sparkles, MapPin, HeartHandshake, Check, Home, Store } from 'lucide-react'
import {
  WEDDING_PRICING_MAIN,
  WEDDING_PRICING_TAKECARE,
  WEDDING_PRICING_ADDONS,
} from '../data/atelierData'
import { Reveal } from './ArtisticMotion'
import { Tilt3D } from './Motion3D'

export default function PricingSection() {
  const [locationMode, setLocationMode] = useState('atHome') // 'inStudio' | 'atHome'

  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-[#F4F1EC]/80 py-24 lg:py-32"
    >
      {/* Subtle ambient champagne glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#E8D5AE]/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-10">
        {/* Header + Interactive Location Switcher */}
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[11px] font-medium tracking-[0.3em] text-[#A8833B] uppercase">
              Nguyễn Mẫn Makeup • Minh bạch
            </p>
            <h2 className="mt-3 font-editorial text-4xl font-light text-[#1F1E1C] sm:text-5xl">
              Bảng giá <span className="italic text-[#A8833B]">dịch vụ</span>
            </h2>

            {/* Smooth Pill Switcher: Tại tiệm vs Tại nhà (<20km) */}
            <div className="mt-8 inline-flex items-center rounded-full border border-[#E9E4DC] bg-white p-1.5 shadow-[0_6px_22px_rgba(31,30,28,0.05)]">
              <button
                type="button"
                onClick={() => setLocationMode('inStudio')}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase transition-all duration-300 cursor-pointer ${
                  locationMode === 'inStudio'
                    ? 'bg-[#1F1E1C] text-[#FCFBFA] shadow-xs'
                    : 'text-[#6E6A63] hover:text-[#1F1E1C]'
                }`}
              >
                <Store className="h-3.5 w-3.5" />
                <span>Tại tiệm</span>
              </button>
              <button
                type="button"
                onClick={() => setLocationMode('atHome')}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase transition-all duration-300 cursor-pointer ${
                  locationMode === 'atHome'
                    ? 'bg-[#1F1E1C] text-[#FCFBFA] shadow-xs'
                    : 'text-[#6E6A63] hover:text-[#1F1E1C]'
                }`}
              >
                <Home className="h-3.5 w-3.5" />
                <span>Tại nhà (&lt;20km)</span>
              </button>
            </div>
          </div>
        </Reveal>

        {/* Asymmetric 7 / 5 Luxury Couture Bento Layout */}
        <div className="mt-12 grid items-stretch gap-7 lg:grid-cols-12">
          {/* LEFT (7 cols): Main Bridal Couture Menu */}
          <Reveal delay={100} className="lg:col-span-7 flex">
            <Tilt3D
              maxTilt={4}
              scale={1.008}
              glareColor="rgba(255, 250, 238, 0.5)"
              className="flex w-full rounded-[32px]"
            >
              <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-[32px] border border-[#E9E4DC] bg-white p-7 shadow-[0_22px_54px_rgba(31,30,28,0.06)] sm:p-10">
                {/* Inner subtle couture frame line */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-[24px] border border-[#C9A456]/20"
                />

                <div className="relative">
                  <div className="flex items-center justify-between border-b border-[#EFECE6] pb-5">
                    <div>
                      <p className="text-[10px] font-medium tracking-[0.26em] text-[#A8833B] uppercase">
                        01 • Tiệc cưới &amp; Cô dâu
                      </p>
                      <h3 className="mt-1 font-editorial text-3xl font-light text-[#1F1E1C]">
                        Trang điểm Cô dâu
                      </h3>
                    </div>
                    <span className="rounded-full bg-[#F4F1EC] px-3.5 py-1.5 text-[10px] font-medium tracking-[0.16em] text-[#967330] uppercase">
                      {locationMode === 'atHome' ? 'Tại nhà (<20km)' : 'Tại tiệm'}
                    </span>
                  </div>

                  {/* Editorial Numbered Rows with Dotted Leader */}
                  <div className="mt-6 space-y-2">
                    {WEDDING_PRICING_MAIN.map((item, idx) => {
                      const activePrice =
                        locationMode === 'atHome' ? item.atHome : item.inStudio
                      const otherLabel =
                        locationMode === 'atHome'
                          ? `Tại tiệm: ${item.inStudio}`
                          : `Tại nhà: ${item.atHome}`

                      return (
                        <div
                          key={item.name}
                          className={`group rounded-2xl px-4 py-4 transition-all duration-300 ${
                            item.highlight
                              ? 'bg-[#F8F5EE] ring-1 ring-[#C9A456]/30'
                              : 'hover:bg-[#F8F5EE]/60'
                          }`}
                        >
                          <div className="flex items-baseline gap-3">
                            <span className="font-editorial text-sm font-medium text-[#A8833B]">
                              0{idx + 1}
                            </span>

                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-editorial text-xl font-medium text-[#1F1E1C] sm:text-2xl">
                                {item.name}
                              </span>
                              {item.highlight && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-[#1F1E1C] px-2.5 py-0.5 text-[9px] font-medium tracking-[0.14em] text-[#DFC07C] uppercase">
                                  <Sparkles className="h-2.5 w-2.5" />
                                  Phổ biến
                                </span>
                              )}
                            </div>

                            {/* Delicate dotted editorial leader */}
                            <div className="hidden flex-1 border-b border-dotted border-[#DDD6CA] sm:block" />

                            <div className="ml-auto text-right">
                              <p className="font-editorial text-2xl font-semibold text-[#A8833B] sm:text-[26px]">
                                {activePrice}
                              </p>
                            </div>
                          </div>

                          <div className="mt-1 flex items-center justify-between pl-7 text-[11px] font-light text-[#6E6A63]">
                            <span>Kèm làm tóc &amp; phụ kiện cô dâu</span>
                            <span className="text-[#6E6A63]/80">{otherLabel}</span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Included highlights */}
                <div className="relative mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#EFECE6] pt-5 text-xs font-light text-[#6E6A63]">
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-[#A8833B]" />
                    100% mỹ phẩm cao cấp
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-[#A8833B]" />
                    Làm tóc &amp; cài voan
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-[#A8833B]" />
                    Hỗ trợ sáng sớm
                  </span>
                </div>
              </div>
            </Tilt3D>
          </Reveal>

          {/* RIGHT (5 cols): Refined Spotlight Takecare + Add-ons Card */}
          <div className="flex flex-col gap-7 lg:col-span-5">
            {/* Soft Champagne Spotlight Takecare Card */}
            <Reveal delay={180}>
              <Tilt3D
                maxTilt={6}
                scale={1.015}
                glareColor="rgba(223, 192, 124, 0.22)"
                className="rounded-[32px]"
              >
                <div className="relative overflow-hidden rounded-[32px] border border-[#C9A456]/40 bg-[#1F1E1C] p-8 text-[#FCFBFA] shadow-[0_24px_56px_rgba(31,30,28,0.16)]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-[#C9A456]/20 blur-2xl"
                  />

                  <div className="relative flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DFC07C]/35 bg-white/5 px-3 py-1 text-[10px] font-medium tracking-[0.22em] text-[#DFC07C] uppercase">
                      <HeartHandshake className="h-3 w-3" />
                      Chăm sóc riêng
                    </span>
                    <span className="font-editorial text-lg italic text-[#DFC07C]">✦</span>
                  </div>

                  <h3 className="relative mt-5 font-editorial text-3xl font-light text-[#FCFBFA]">
                    {WEDDING_PRICING_TAKECARE.name}
                  </h3>

                  <p className="relative mt-2 text-xs leading-6 font-light text-white/70">
                    {WEDDING_PRICING_TAKECARE.desc}
                  </p>

                  <div className="relative mt-6 flex items-baseline justify-between border-t border-white/10 pt-5">
                    <span className="text-[11px] tracking-[0.18em] text-white/55 uppercase">
                      Trọn gói theo tiệc
                    </span>
                    <span className="font-editorial text-3xl font-medium text-[#DFC07C] sm:text-4xl">
                      {WEDDING_PRICING_TAKECARE.price}
                    </span>
                  </div>
                </div>
              </Tilt3D>
            </Reveal>

            {/* White Add-ons & Party Card */}
            <Reveal delay={240} className="flex-1 flex">
              <Tilt3D
                maxTilt={5}
                scale={1.012}
                glareColor="rgba(255, 250, 238, 0.5)"
                className="flex w-full rounded-[32px]"
              >
                <div className="flex w-full flex-col justify-between rounded-[32px] border border-[#E9E4DC] bg-white p-8 shadow-[0_18px_46px_rgba(31,30,28,0.05)]">
                  <div>
                    <p className="text-[10px] font-medium tracking-[0.26em] text-[#A8833B] uppercase">
                      02 • Dịch vụ bổ sung &amp; Khác
                    </p>

                    <div className="mt-5 divide-y divide-[#EFECE6]">
                      {WEDDING_PRICING_ADDONS.map((addon) => (
                        <div
                          key={addon.name}
                          className="flex items-baseline justify-between gap-3 py-4 first:pt-1"
                        >
                          <span className="font-editorial text-xl font-medium text-[#1F1E1C]">
                            {addon.name}
                          </span>
                          <span className="font-editorial text-2xl font-medium text-[#A8833B] whitespace-nowrap">
                            {addon.inStudio}
                          </span>
                        </div>
                      ))}

                      <div className="flex items-center justify-between gap-3 pt-4">
                        <div>
                          <p className="font-editorial text-xl font-medium text-[#1F1E1C]">
                            Dự tiệc • Chụp ảnh • Sự kiện
                          </p>
                          <p className="mt-0.5 text-[11px] font-light text-[#6E6A63]">
                            Dự tiệc, sinh nhật, sự kiện &amp; chụp ảnh cá nhân
                          </p>
                        </div>
                        <span className="rounded-full border border-[#C9A456]/40 bg-[#F8F5EE] px-3.5 py-1.5 text-[10px] font-medium tracking-[0.14em] text-[#967330] uppercase whitespace-nowrap">
                          Báo giá riêng
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Tilt3D>
            </Reveal>
          </div>
        </div>

        {/* Sleek Travel & Province Policy Strip */}
        <Reveal delay={280}>
          <div className="mt-8 flex flex-col items-center justify-between gap-3 rounded-3xl border border-[#E9E4DC] bg-white/90 px-6 py-4 text-center backdrop-blur-sm sm:flex-row sm:text-left">
            <div className="inline-flex items-center gap-2.5 text-xs font-medium tracking-[0.12em] text-[#967330] uppercase">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F8F5EE] text-[#A8833B]">
                <MapPin className="h-3.5 w-3.5" />
              </span>
              <span>Phụ thu 200K (&gt;20km trong tỉnh Đồng Nai)</span>
            </div>

            <p className="text-xs font-light text-[#6E6A63]">
              Bảng giá áp dụng trong tỉnh Đồng Nai •{' '}
              <span className="font-medium text-[#1F1E1C]">Đi tỉnh khác liên hệ báo giá riêng</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
