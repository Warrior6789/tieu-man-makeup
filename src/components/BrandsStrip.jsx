import { LUXURY_BRANDS } from '../data/atelierData'

export default function BrandsStrip() {
  const items = [...LUXURY_BRANDS, ...LUXURY_BRANDS]

  return (
    <section
      aria-label="Các dịch vụ nổi bật tại Tiểu Mẫn Makeup"
      className="overflow-hidden border-y border-[#EDDDE2] bg-[#F7EBEE]/75 py-5"
    >
      <div className="animate-marquee items-center">
        {items.map((brand, idx) => (
          <div key={`${brand}-${idx}`} className="flex items-center">
            <span className="px-7 font-editorial text-sm font-medium tracking-[0.28em] text-[#231C1E]/70 uppercase sm:text-base">
              {brand}
            </span>
            <span className="text-[10px] text-[#B9838E]" aria-hidden="true">
              ◆
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
