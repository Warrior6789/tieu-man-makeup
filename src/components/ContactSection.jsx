import { MapPin, Clock, Sparkles, Navigation, ArrowUpRight } from 'lucide-react'
import { Reveal } from './ArtisticMotion'
import { Tilt3D, FloatingPearls3D } from './Motion3D'

const CONTACT_ITEMS = [
  {
    icon: Navigation,
    label: 'Hình thức',
    value: 'Makeup tận nơi • Khách book là đi',
    href: null,
  },
  {
    icon: Clock,
    label: 'Thời gian',
    value: 'Linh hoạt 24/7 • Hỗ trợ lễ sáng sớm',
    href: null,
  },
  {
    icon: MapPin,
    label: 'Khu vực',
    value: 'Long Khánh, Đồng Nai',
    href: null,
  },
  {
    icon: Sparkles,
    label: 'TikTok Chính Thức',
    value: '@tieuman1011',
    href: 'https://www.tiktok.com/@tieuman1011',
  },
]

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[#E9E4DC] bg-[#F4F1EC] py-24 text-[#1F1E1C] lg:py-32"
    >
      {/* 3D Floating White & Champagne Pearls */}
      <FloatingPearls3D variant="light" />

      {/* Subtle warm champagne ambient glow */}
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#E8D5AE]/30 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl px-6 lg:px-10">
        <Reveal>
          <div className="text-center">
            <p className="text-[11px] font-medium tracking-[0.3em] text-[#A8833B] uppercase">
              Freelance Makeup Artist
            </p>
            <h2 className="mt-4 font-editorial text-4xl leading-tight font-light text-[#1F1E1C] sm:text-5xl lg:text-6xl">
              Kết nối cùng{' '}
              <span className="shimmer-gold italic">Tiểu Mẫn Makeup</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm font-light text-[#6E6A63]">
              Xem thêm các mẫu cô dâu, cổ điển kiêu sa và nhắn tin trực tiếp qua TikTok khi bạn cần
              makeup tận nơi.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CONTACT_ITEMS.map((item, i) => {
            const Icon = item.icon
            const Wrapper = item.href ? 'a' : 'div'
            return (
              <Reveal key={item.label} delay={i * 90} className="flex">
                <Tilt3D
                  maxTilt={10}
                  scale={1.03}
                  glareColor="rgba(255, 250, 238, 0.55)"
                  className="flex w-full rounded-3xl"
                >
                  <Wrapper
                    {...(item.href
                      ? {
                          href: item.href,
                          target: '_blank',
                          rel: 'noreferrer',
                        }
                      : {})}
                    className="group flex w-full flex-col items-center rounded-3xl border border-[#E9E4DC] bg-white/90 p-6 text-center shadow-[0_10px_28px_rgba(31,30,28,0.04)] backdrop-blur-sm transition-colors duration-300 hover:border-[#C9A456]/60 hover:bg-white"
                  >
                    <div
                      style={{ transform: 'translateZ(24px)' }}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A456]/35 bg-[#F8F5EE] text-[#A8833B] transition-colors group-hover:bg-[#1F1E1C] group-hover:text-[#DFC07C]"
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <p className="mt-4 text-[10px] font-medium tracking-[0.22em] text-[#A8833B] uppercase">
                      {item.label}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed font-light text-[#1F1E1C]/85">
                      {item.value}
                    </p>
                  </Wrapper>
                </Tilt3D>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={260}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://www.tiktok.com/@tieuman1011"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#1F1E1C] px-9 py-4 text-xs font-medium tracking-[0.2em] text-[#FCFBFA] uppercase transition-all duration-300 hover:bg-[#A8833B] hover:shadow-[0_14px_34px_rgba(168,131,59,0.25)]"
            >
              <span>Xem TikTok @tieuman1011</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
