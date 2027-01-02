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
      className="relative overflow-hidden bg-[#4D5057] py-24 lg:py-32"
    >
      {/* Subtle ambient gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#D4AF63]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-10">
        {/* Header + Interactive Location Switcher */}
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[11px] font-medium tracking-[0.3em] text-[#D4AF63] uppercase">
              Tiểu Mẫn Makeup • Minh bạch
            </p>
            <h2 className="mt-3 font-editorial text-4xl font-light text-[#F2D28B] sm:text-5xl">
              Bảng giá <span className="italic text-[#F7E3B0]">dịch vụ</span>
            </h2>

            {/* Smooth Pill Switcher: Tại tiệm vs Tại nhà (<20km) */}
            <div className="mt-8 inline-flex items-center rounded-full border border-[#D4AF63]/30 bg-[#42444A] p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.3)]">
              <button
                type="button"
                onClick={() => setLocationMode('inStudio')}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase transition-all duration-300 cursor-pointer ${
                  locationMode === 'inStudio'
                    ? 'bg-[#D4AF63] text-[#32343A] shadow-sm'
                    : 'text-[#D5D4DA] hover:text-[#F2D28B]'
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
                    ? 'bg-[#D4AF63] text-[#32343A] shadow-sm'
                    : 'text-[#D5D4DA] hover:text-[#F2D28B]'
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
              glareColor="rgba(247, 227, 176, 0.14)"
              className="flex w-full rounded-[32px]"
            >
              <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-[32px] border border-[#D4AF63]/30 bg-[#42444A] p-7 shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:p-10">
                {/* Inner subtle gold couture frame line */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-[24px] border border-[#D4AF63]/15"
                />

                <div className="relative">
                  <div className="flex items-center justify-between border-b border-white/10 pb-5">
                    <div>
                      <p className="text-[10px] font-medium tracking-[0.26em] text-[#D4AF63] uppercase">
                        01 • Bridal Menu
                      </p>
                      <h3 className="mt-1 font-editorial text-3xl font-light text-[#F2D28B]">
                        Trang điểm Cô dâu
                      </h3>
                    </div>
                    <span className="rounded-full border border-[#D4AF63]/35 bg-[#4D5057] px-3.5 py-1.5 text-[10px] font-medium tracking-[0.16em] text-[#F2D28B] uppercase">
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
                              ? 'bg-[#D4AF63]/10 ring-1 ring-[#D4AF63]/35'
                              : 'hover:bg-white/[0.04]'
                          }`}
                        >
                          <div className="flex items-baseline gap-3">
                            <span className="font-editorial text-sm font-medium text-[#D4AF63]">
                              0{idx + 1}
                            </span>

                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-editorial text-xl font-medium text-[#F3EFE6] sm:text-2xl">
                                {item.name}
                              </span>
                              {item.highlight && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-[#D4AF63] px-2.5 py-0.5 text-[9px] font-medium tracking-[0.14em] text-[#32343A] uppercase">
                                  <Sparkles className="h-2.5 w-2.5" />
                                  Phổ biến
                                </span>
                              )}
                            </div>

                            {/* Delicate dotted editorial leader */}
                            <div className="hidden flex-1 border-b border-dotted border-[#D4AF63]/30 sm:block" />

                            <div className="ml-auto text-right">
                              <p className="font-editorial text-2xl font-semibold text-[#F2D28B] sm:text-[26px]">
                                {activePrice}
                              </p>
                            </div>
                          </div>

                          <div className="mt-1 flex items-center justify-between pl-7 text-[11px] font-light text-[#D5D4DA]">
                            <span>Kèm làm tóc &amp; phụ kiện cô dâu</span>
                            <span className="text-[#D5D4DA]/80">{otherLabel}</span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Included highlights */}
                <div className="relative mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-xs font-light text-[#D5D4DA]">
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-[#D4AF63]" />
                    100% mỹ phẩm High-End
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-[#D4AF63]" />
                    Làm tóc &amp; cài voan
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-[#D4AF63]" />
                    Hỗ trợ sáng sớm
                  </span>
                </div>
              </div>
            </Tilt3D>
          </Reveal>

          {/* RIGHT (5 cols): Deep Obsidian Takecare Spotlight + Add-ons Card */}
          <div className="flex flex-col gap-7 lg:col-span-5">
            {/* Deep Obsidian Gold Takecare Card */}
            <Reveal delay={180}>
              <Tilt3D
                maxTilt={6}
                scale={1.015}
                glareColor="rgba(247, 227, 176, 0.2)"
                className="rounded-[32px]"
              >
                <div className="relative overflow-hidden rounded-[32px] border border-[#D4AF63]/50 bg-[#32343A] p-8 text-[#F3EFE6] shadow-[0_26px_64px_rgba(0,0,0,0.45)]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-[#D4AF63]/18 blur-2xl"
                  />

                  <div className="relative flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF63]/40 bg-[#D4AF63]/10 px-3 py-1 text-[10px] font-medium tracking-[0.22em] text-[#F2D28B] uppercase">
                      <HeartHandshake className="h-3 w-3" />
                      Chăm sóc riêng
                    </span>
                    <span className="font-editorial text-lg italic text-[#F2D28B]">✦</span>
                  </div>

                  <h3 className="relative mt-5 font-editorial text-3xl font-light text-[#F2D28B]">
                    {WEDDING_PRICING_TAKECARE.name}
                  </h3>

                  <p className="relative mt-2 text-xs leading-6 font-light text-[#D5D4DA]">
                    {WEDDING_PRICING_TAKECARE.desc}
                  </p>

                  <div className="relative mt-6 flex items-baseline justify-between border-t border-white/10 pt-5">
                    <span className="text-[11px] tracking-[0.18em] text-[#D5D4DA] uppercase">
                      Trọn gói theo tiệc
                    </span>
                    <span className="font-editorial text-3xl font-medium text-[#F7E3B0] sm:text-4xl">
                      {WEDDING_PRICING_TAKECARE.price}
                    </span>
                  </div>
                </div>
              </Tilt3D>
            </Reveal>

            {/* Ash Add-ons & Concept Card */}
            <Reveal delay={240} className="flex-1 flex">
              <Tilt3D
                maxTilt={5}
                scale={1.012}
                glareColor="rgba(247, 227, 176, 0.14)"
                className="flex w-full rounded-[32px]"
              >
                <div className="flex w-full flex-col justify-between rounded-[32px] border border-[#D4AF63]/25 bg-[#42444A] p-8 shadow-[0_18px_46px_rgba(0,0,0,0.3)]">
                  <div>
                    <p className="text-[10px] font-medium tracking-[0.26em] text-[#D4AF63] uppercase">
                      02 • Dịch vụ bổ sung &amp; Khác
                    </p>

                    <div className="mt-5 divide-y divide-white/10">
                      {WEDDING_PRICING_ADDONS.map((addon) => (
                        <div
                          key={addon.name}
                          className="flex items-baseline justify-between gap-3 py-4 first:pt-1"
                        >
                          <span className="font-editorial text-xl font-medium text-[#F3EFE6]">
                            {addon.name}
                          </span>
                          <span className="font-editorial text-2xl font-medium text-[#F2D28B] whitespace-nowrap">
                            {addon.inStudio}
                          </span>
                        </div>
                      ))}

                      <div className="flex items-center justify-between gap-3 pt-4">
                        <div>
                          <p className="font-editorial text-xl font-medium text-[#F3EFE6]">
                            Dự tiệc • Chụp ảnh • Concept
                          </p>
                          <p className="mt-0.5 text-[11px] font-light text-[#D5D4DA]">
                            Dự tiệc, sinh nhật, sự kiện &amp; chụp ảnh cá nhân
                          </p>
                        </div>
                        <span className="rounded-full border border-[#D4AF63]/45 bg-[#4D5057] px-3.5 py-1.5 text-[10px] font-medium tracking-[0.14em] text-[#F2D28B] uppercase whitespace-nowrap">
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
          <div className="mt-8 flex flex-col items-center justify-between gap-3 rounded-3xl border border-[#D4AF63]/25 bg-[#42444A]/90 px-6 py-4 text-center backdrop-blur-sm sm:flex-row sm:text-left">
            <div className="inline-flex items-center gap-2.5 text-xs font-medium tracking-[0.12em] text-[#F2D28B] uppercase">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#D4AF63]/15 text-[#F2D28B]">
                <MapPin className="h-3.5 w-3.5" />
              </span>
              <span>Phụ thu 200K (&gt;20km trong tỉnh Đồng Nai)</span>
            </div>

            <p className="text-xs font-light text-[#D5D4DA]">
              Bảng giá áp dụng trong tỉnh Đồng Nai •{' '}
              <span className="font-medium text-[#F2D28B]">Đi tỉnh khác liên hệ báo giá riêng</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
