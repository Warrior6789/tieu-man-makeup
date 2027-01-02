import { LUXURY_BRANDS } from '../data/atelierData'

export default function BrandsStrip() {
  const items = [...LUXURY_BRANDS, ...LUXURY_BRANDS]

  return (
    <section
      aria-label="Các dịch vụ nổi bật tại Nguyễn Mẫn Makeup"
      className="overflow-hidden border-y border-[#E9E4DC] bg-[#F4F1EC]/80 py-5"
    >
      <div className="animate-marquee items-center">
        {items.map((brand, idx) => (
          <div key={`${brand}-${idx}`} className="flex items-center">
            <span className="px-7 font-editorial text-sm font-medium tracking-[0.28em] text-[#1F1E1C]/75 uppercase sm:text-base">
              {brand}
            </span>
            <span className="text-[10px] text-[#B8934A]" aria-hidden="true">
              ◆
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
