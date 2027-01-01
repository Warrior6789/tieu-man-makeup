import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Reveal } from './ArtisticMotion'

const FAQ_ITEMS = [
  {
    q: 'Lễ cưới sáng sớm (3h – 4h sáng) Tiểu Mẫn có nhận makeup tận nơi không?',
    a: 'Có nhé! Tiểu Mẫn làm freelance nên giờ giấc cực kỳ linh hoạt, luôn có mặt đúng giờ tận nhà theo khung giờ làm lễ gia tiên hoặc lễ Nhà Thờ.',
  },
  {
    q: 'Bảng giá đã bao gồm làm tóc và phụ kiện chưa?',
    a: 'Tất cả các gói Cô Dâu và Dự Tiệc đều đã bao gồm tạo kiểu tóc phù hợp với trang phục cùng các phụ kiện cơ bản như kẹp hoa, ngọc trai và cài voan.',
  },
  {
    q: 'Phí đi lại trong tỉnh Đồng Nai và đi tỉnh khác tính như thế nào?',
    a: 'Tại nhà dưới 20km áp dụng đúng giá niêm yết. Từ trên 20km trong tỉnh Đồng Nai phụ thu 200.000đ. Đối với lịch đi tỉnh ngoài Đồng Nai, Tiểu Mẫn sẽ trao đổi và báo giá riêng theo khoảng cách.',
  },
  {
    q: 'Nên liên hệ giữ ngày trước bao lâu để không bị trùng lịch?',
    a: 'Với lịch Cô Dâu mùa cưới hoặc cuối tuần, bạn nên nhắn trước 2–4 tuần. Với lịch dự tiệc hoặc chụp ảnh ngày thường, chỉ cần nhắn trước 2–3 ngày để Tiểu Mẫn sắp xếp chu đáo nhất.',
  },
]

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="bg-[#FDF9FA] py-20 lg:py-24 border-b border-[#EDDDE2]">
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <Reveal>
          <div className="text-center">
            <p className="text-[11px] font-medium tracking-[0.3em] text-[#B9838E] uppercase">
              Giải đáp nhanh
            </p>
            <h2 className="mt-2 font-editorial text-4xl font-light text-[#231C1E] sm:text-5xl">
              Câu hỏi <span className="italic text-[#A46B76]">thường gặp</span>
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <Reveal key={item.q} delay={idx * 70}>
                <div
                  className={`overflow-hidden rounded-3xl border transition-colors duration-300 ${
                    isOpen
                      ? 'border-[#B9838E]/55 bg-[#F7EBEE]/45'
                      : 'border-[#EDDDE2] bg-[#FDF9FA] hover:border-[#B9838E]/40'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer sm:px-7"
                  >
                    <span className="font-editorial text-xl font-medium text-[#231C1E] sm:text-2xl">
                      {item.q}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#B9838E]/35 text-[#A46B76] transition-transform duration-300 ${
                        isOpen ? 'rotate-45 bg-[#211A1D] text-[#DDAEB7] border-[#211A1D]' : ''
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-400 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 text-xs leading-7 font-light text-[#736469] sm:px-7 sm:text-sm">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
