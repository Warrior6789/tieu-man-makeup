import { LUXURY_BRANDS } from '../data/atelierData'

export default function BrandsStrip() {
  const items = [...LUXURY_BRANDS, ...LUXURY_BRANDS]

  return (
    <section
      aria-label="Thương hiệu mỹ phẩm cao cấp sử dụng"
      className="overflow-hidden border-y border-[#E8DFD1] bg-[#F2ECE1]/70 py-5"
    >
      <div className="animate-marquee items-center">
        {items.map((brand, idx) => (
          <div key={`${brand}-${idx}`} className="flex items-center">
            <span className="px-7 font-editorial text-sm font-medium tracking-[0.28em] text-[#1C1917]/70 uppercase sm:text-base">
              {brand}
            </span>
            <span className="text-[10px] text-[#B89768]" aria-hidden="true">
              ◆
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
