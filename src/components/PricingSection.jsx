import { Sparkles, MapPin } from 'lucide-react'
import {
  WEDDING_PRICING_MAIN,
  WEDDING_PRICING_TAKECARE,
  WEDDING_PRICING_ADDONS,
} from '../data/atelierData'
import { Reveal } from './ArtisticMotion'
import { Tilt3D } from './Motion3D'

export default function PricingSection() {
  return (
    <section id="pricing" className="bg-[#F7EBEE]/60 py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        {/* Header */}
        <Reveal>
          <div className="mx-auto max-w-xl text-center">
            <p className="text-[11px] font-medium tracking-[0.3em] text-[#B9838E] uppercase">
              Tiểu Mẫn Makeup • Minh bạch
            </p>
            <h2 className="mt-3 font-editorial text-4xl font-light text-[#231C1E] sm:text-5xl">
              Bảng giá <span className="italic text-[#A46B76]">dịch vụ</span>
            </h2>
          </div>
        </Reveal>

        {/* Sculpted 3D Editorial Rate Card */}
        <Reveal delay={120}>
          <Tilt3D
            maxTilt={4}
            scale={1.01}
            glareColor="rgba(255, 240, 244, 0.35)"
            className="mt-12 rounded-[32px]"
          >
            <div className="overflow-hidden rounded-[32px] border border-[#E5CFD6] bg-[#FDF9FA] p-6 shadow-[0_26px_64px_rgba(33,26,29,0.09)] sm:p-10 lg:p-12">
              {/* Column Headers */}
              <div className="grid grid-cols-12 items-end gap-2 border-b border-[#B9838E]/40 pb-4 text-[11px] font-medium tracking-[0.16em] text-[#9A636E] uppercase">
                <div className="col-span-6 sm:col-span-6">Hạng mục dịch vụ</div>
                <div className="col-span-3 text-right sm:col-span-3">Tại tiệm</div>
                <div className="col-span-3 text-right sm:col-span-3">Tại nhà (&lt;20km)</div>
              </div>

              {/* Main Bridal Rows */}
              <div className="divide-y divide-[#EDDDE2]">
                {WEDDING_PRICING_MAIN.map((item) => (
                  <div
                    key={item.name}
                    className="group grid grid-cols-12 items-center gap-2 py-5 transition-colors hover:bg-[#F7EBEE]/45 -mx-3 px-3 rounded-2xl"
                  >
                    <div className="col-span-6 flex items-center gap-2.5 sm:col-span-6">
                      <span className="font-editorial text-xl font-medium text-[#231C1E] sm:text-2xl">
                        {item.name}
                      </span>
                      {item.highlight && (
                        <span className="hidden items-center gap-1 rounded-full bg-[#B9838E]/15 px-2.5 py-0.5 text-[9px] font-medium tracking-[0.14em] text-[#9A636E] uppercase sm:inline-flex">
                          <Sparkles className="h-2.5 w-2.5" />
                          Phổ biến
                        </span>
                      )}
                    </div>
                    <div className="col-span-3 text-right text-sm font-medium text-[#231C1E]/80 sm:text-base">
                      {item.inStudio}
                    </div>
                    <div className="col-span-3 text-right text-sm font-semibold text-[#A46B76] sm:text-base">
                      {item.atHome}
                    </div>
                  </div>
                ))}
              </div>

              {/* Highlighted Takecare Bar */}
              <div className="mt-4 flex flex-col justify-between gap-2 rounded-2xl bg-[#211A1D] px-6 py-5 text-[#FDF9FA] sm:flex-row sm:items-center">
                <div>
                  <p className="font-editorial text-2xl font-light tracking-wide text-[#FDF9FA]">
                    {WEDDING_PRICING_TAKECARE.name}
                  </p>
                  <p className="mt-0.5 text-xs font-light text-white/65">
                    {WEDDING_PRICING_TAKECARE.desc}
                  </p>
                </div>
                <span className="font-editorial text-2xl font-medium text-[#DDAEB7] sm:text-3xl whitespace-nowrap">
                  {WEDDING_PRICING_TAKECARE.price}
                </span>
              </div>

              {/* Add-on Services */}
              <div className="mt-8">
                <p className="border-b border-[#B9838E]/35 pb-2.5 text-[11px] font-medium tracking-[0.24em] text-[#9A636E] uppercase">
                  Dịch vụ bổ sung
                </p>

                <div className="divide-y divide-[#EDDDE2]">
                  {WEDDING_PRICING_ADDONS.map((addon) => (
                    <div
                      key={addon.name}
                      className="grid grid-cols-12 items-center gap-2 py-4 transition-colors hover:bg-[#F7EBEE]/45 -mx-3 px-3 rounded-2xl"
                    >
                      <div className="col-span-6 font-editorial text-xl font-medium text-[#231C1E] sm:col-span-6 sm:text-2xl">
                        {addon.name}
                      </div>
                      <div className="col-span-3 text-right text-sm font-medium text-[#231C1E]/80 sm:text-base">
                        {addon.inStudio}
                      </div>
                      <div className="col-span-3 text-right text-sm font-semibold text-[#A46B76] sm:text-base">
                        {addon.atHome}
                      </div>
                    </div>
                  ))}
                  <div className="grid grid-cols-12 items-center gap-2 py-4 transition-colors hover:bg-[#F7EBEE]/45 -mx-3 px-3 rounded-2xl">
                    <div className="col-span-7 font-editorial text-xl font-medium text-[#231C1E] sm:col-span-8 sm:text-2xl">
                      Dự tiệc • Chụp ảnh • Concept (Cổ trang / Kimono)
                    </div>
                    <div className="col-span-5 text-right text-xs font-medium tracking-[0.12em] text-[#9A636E] uppercase sm:col-span-4">
                      Liên hệ báo giá
                    </div>
                  </div>
                </div>
              </div>

              {/* Travel & Province Surcharge Notes */}
              <div className="mt-7 flex flex-col gap-3 border-t border-[#EDDDE2] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#B9838E]/35 bg-[#F7EBEE]/80 px-4 py-2 text-xs font-medium tracking-[0.1em] text-[#9A636E] uppercase">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#B9838E]" />
                  <span>Phụ thu 200K (&gt;20km trong tỉnh)</span>
                </div>

                <p className="text-xs font-light text-[#736469]">
                  Giá trên áp dụng trong tỉnh Đồng Nai •{' '}
                  <span className="font-medium text-[#231C1E]">Đi tỉnh báo giá riêng</span>
                </p>
              </div>
            </div>
          </Tilt3D>
        </Reveal>
      </div>
    </section>
  )
}
