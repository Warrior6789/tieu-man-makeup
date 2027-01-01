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
      className="relative overflow-hidden bg-[#32343A] py-24 text-[#F3EFE6] lg:py-32"
    >
      {/* 3D Floating Gold Orbs */}
      <FloatingPearls3D variant="dark" />

      {/* Subtle warm golden ambient glow */}
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#D4AF63]/14 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl px-6 lg:px-10">
        <Reveal>
          <div className="text-center">
            <p className="text-[11px] font-medium tracking-[0.3em] text-[#D4AF63] uppercase">
              Freelance Makeup Artist
            </p>
            <h2 className="mt-4 font-editorial text-4xl leading-tight font-light text-[#F2D28B] sm:text-5xl lg:text-6xl">
              Kết nối cùng{' '}
              <span className="shimmer-gold italic">Tiểu Mẫn Makeup</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm font-light text-[#D5D4DA]">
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
                  glareColor="rgba(247, 227, 176, 0.22)"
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
                    className="group flex w-full flex-col items-center rounded-3xl border border-[#D4AF63]/20 bg-[#42444A]/80 p-6 text-center backdrop-blur-sm transition-colors duration-300 hover:border-[#F2D28B]/60 hover:bg-[#4D5057]"
                  >
                    <div
                      style={{ transform: 'translateZ(24px)' }}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF63]/35 bg-[#D4AF63]/10 text-[#F2D28B] transition-colors group-hover:bg-[#D4AF63] group-hover:text-[#32343A]"
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <p className="mt-4 text-[10px] font-medium tracking-[0.22em] text-[#D4AF63] uppercase">
                      {item.label}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed font-light text-[#F3EFE6]/90">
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
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#D4AF63] px-9 py-4 text-xs font-medium tracking-[0.2em] text-[#32343A] uppercase transition-all duration-300 hover:bg-[#F7E3B0] hover:shadow-[0_14px_34px_rgba(212,175,99,0.3)]"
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
