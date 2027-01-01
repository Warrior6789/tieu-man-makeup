import { Sparkles, Feather, ShieldCheck } from 'lucide-react'
import { Reveal, ImageReveal } from './ArtisticMotion'

const PILLARS = [
  {
    icon: Feather,
    title: 'Nền mỏng tựa lụa',
    desc: 'Căng mịn tự nhiên, bền màu 14 giờ.',
  },
  {
    icon: Sparkles,
    title: 'Cá nhân hóa 1:1',
    desc: 'Thiết kế riêng theo đường nét & ánh sáng.',
  },
  {
    icon: ShieldCheck,
    title: '100% High-End',
    desc: 'Chanel, Dior, Armani & La Mer chính hãng.',
  },
]

export default function AboutSection() {
  return (
    <section id="about" className="bg-[#FAF7F2] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Image with Curtain Reveal */}
          <div className="lg:col-span-5">
            <ImageReveal
              src="/images/artist-portrait.jpg"
              alt="Tiểu Mẫn — Founder & Lead Makeup Artist"
              className="aspect-[4/5] rounded-t-[200px] rounded-b-[28px] bg-[#E8DFD1] shadow-[0_24px_56px_rgba(20,18,16,0.09)]"
              imgClassName="hover:scale-105"
            />
            <Reveal delay={180}>
              <div className="mt-4 flex items-center justify-between border-t border-[#E8DFD1] pt-3 text-[11px] tracking-[0.18em] text-[#6E655E] uppercase">
                <span>Tiểu Mẫn — Lead MUA</span>
                <span className="text-[#B89768]">Est. 2024</span>
              </div>
            </Reveal>
          </div>

          {/* Poetic Minimal Editorial Copy */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-[11px] font-medium tracking-[0.3em] text-[#B89768] uppercase">
                Triết lý thẩm mỹ
              </p>
              <h2 className="mt-4 font-editorial text-4xl leading-[1.1] font-light text-[#1C1917] sm:text-5xl">
                Vẻ đẹp tinh tế &amp;{' '}
                <span className="italic text-[#9C7B4F]">vượt thời gian</span>
              </h2>
            </Reveal>

            <Reveal delay={140}>
              <blockquote className="mt-8 border-l-2 border-[#B89768] pl-6 font-editorial text-2xl leading-relaxed italic text-[#1C1917]/85 sm:text-[26px]">
                “Để 10 năm sau nhìn lại, bạn vẫn thấy chính mình ở phiên bản rạng rỡ và thanh lịch
                nhất.”
              </blockquote>
            </Reveal>

            {/* 3 Clean Pillars */}
            <div className="mt-12 grid gap-6 sm:grid-cols-3 border-t border-[#E8DFD1] pt-9">
              {PILLARS.map((item, i) => {
                const Icon = item.icon
                return (
                  <Reveal key={item.title} delay={220 + i * 110}>
                    <div className="group">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#B89768]/35 bg-[#F2ECE1] text-[#9C7B4F] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#141210] group-hover:text-[#D4B88C]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="mt-4 font-editorial text-xl font-medium text-[#1C1917]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed font-light text-[#6E655E]">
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
