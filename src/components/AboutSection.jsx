import { Sparkles, Heart, ShieldCheck } from 'lucide-react'
import { Reveal, ImageReveal } from './ArtisticMotion'
import { Tilt3D } from './Motion3D'

const PILLARS = [
  {
    icon: Sparkles,
    title: 'Nền sứ căng mướt',
    desc: 'Trong trẻo chuẩn Douyin, bền đẹp suốt ngày dài.',
  },
  {
    icon: Heart,
    title: 'Má hồng dâu & Mi búp bê',
    desc: 'Đôi mắt long lanh, má ửng ngọt ngào trẻ trung.',
  },
  {
    icon: ShieldCheck,
    title: '100% High-End',
    desc: 'Dior, Chanel, YSL & bảng màu chính hãng tuyển chọn.',
  },
]

export default function AboutSection() {
  return (
    <section id="about" className="bg-[#FDF9FA] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* High-End Kit Flatlay with 3D Tilt */}
          <div className="lg:col-span-5">
            <Tilt3D
              maxTilt={8}
              scale={1.015}
              className="rounded-t-[200px] rounded-b-[28px]"
            >
              <ImageReveal
                src="/images/style-cosmetics.png"
                alt="Bộ mỹ phẩm High-End tuyển chọn của Tiểu Mẫn Makeup"
                className="aspect-[4/5] rounded-t-[200px] rounded-b-[28px] bg-[#EDDDE2] shadow-[0_26px_60px_rgba(33,26,29,0.11)]"
                imgClassName="hover:scale-105"
              />
            </Tilt3D>
            <Reveal delay={180}>
              <div className="mt-4 flex items-center justify-between border-t border-[#EDDDE2] pt-3 text-[11px] tracking-[0.18em] text-[#736469] uppercase">
                <span>Tiểu Mẫn — Freelance MUA</span>
                <span className="text-[#B9838E]">Est. 2024</span>
              </div>
            </Reveal>
          </div>

          {/* Poetic Minimal Editorial Copy */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-[11px] font-medium tracking-[0.3em] text-[#B9838E] uppercase">
                Dấu ấn Tiểu Mẫn
              </p>
              <h2 className="mt-4 font-editorial text-4xl leading-[1.1] font-light text-[#231C1E] sm:text-5xl">
                Một chút cổ điển,{' '}
                <span className="italic text-[#A46B76]">một chút kiêu sa</span>
              </h2>
            </Reveal>

            <Reveal delay={140}>
              <blockquote className="mt-8 border-l-2 border-[#B9838E] pl-6 font-editorial text-2xl leading-relaxed italic text-[#231C1E]/85 sm:text-[26px]">
                “Nhẹ nhàng nhưng không tầm thường — mỗi layout đều mang nét ngọt ngào trong trẻo
                cùng sự chăm chút tỉ mỉ đến từng sợi mi.”
              </blockquote>
            </Reveal>

            {/* 3 Clean Pillars */}
            <div className="mt-12 grid gap-6 sm:grid-cols-3 border-t border-[#EDDDE2] pt-9">
              {PILLARS.map((item, i) => {
                const Icon = item.icon
                return (
                  <Reveal key={item.title} delay={220 + i * 110}>
                    <div className="group">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#B9838E]/35 bg-[#F7EBEE] text-[#A46B76] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#211A1D] group-hover:text-[#DDAEB7]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="mt-4 font-editorial text-xl font-medium text-[#231C1E]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed font-light text-[#736469]">
                        {item.desc}
                      </p>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
