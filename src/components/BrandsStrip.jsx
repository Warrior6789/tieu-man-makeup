import { LUXURY_BRANDS } from '../data/atelierData'

export default function BrandsStrip() {
  const items = [...LUXURY_BRANDS, ...LUXURY_BRANDS]

  return (
    <section
      aria-label="Các dịch vụ nổi bật tại Tiểu Mẫn Makeup"
      className="overflow-hidden border-y border-[#D4AF63]/20 bg-[#3A3C42] py-5"
    >
      <div className="animate-marquee items-center">
        {items.map((brand, idx) => (
          <div key={`${brand}-${idx}`} className="flex items-center">
            <span className="px-7 font-editorial text-sm font-medium tracking-[0.28em] text-[#F2D28B]/85 uppercase sm:text-base">
              {brand}
            </span>
            <span className="text-[10px] text-[#D4AF63]" aria-hidden="true">
              ◆
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
