import { MapPin, Phone, Clock, Sparkles, ArrowUpRight } from 'lucide-react'
import { Reveal } from './ArtisticMotion'

const CONTACT_ITEMS = [
  {
    icon: Sparkles,
    label: 'TikTok Chính Thức',
    value: '@tieuman1011',
    href: 'https://www.tiktok.com/@tieuman1011',
  },
  {
    icon: Phone,
    label: 'Hotline / Zalo',
    value: '0908 686 248',
    href: 'tel:0908686248',
  },
  {
    icon: MapPin,
    label: 'Khu vực',
    value: 'TP. Hồ Chí Minh & Tiền Giang',
    href: null,
  },
  {
    icon: Clock,
    label: 'Giờ làm việc',
    value: '08:00 – 20:00 hằng ngày',
    href: null,
  },
]

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#211A1D] py-24 text-[#FDF9FA] lg:py-32"
    >
      {/* Subtle warm rose-pearl ambient glow */}
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#B9838E]/18 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl px-6 lg:px-10">
        <Reveal>
          <div className="text-center">
            <p className="text-[11px] font-medium tracking-[0.3em] text-[#DDAEB7] uppercase">
              Kết nối &amp; Theo dõi
            </p>
            <h2 className="mt-4 font-editorial text-4xl leading-tight font-light sm:text-5xl lg:text-6xl">
              Theo dõi thêm mẫu mới tại{' '}
              <span className="shimmer-gold italic">Tiểu Mẫn Makeup</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm font-light text-white/65">
              Cập nhật liên tục các layout cô dâu Douyin, cổ điển kiêu sa và concept Cổ trang – Kimono
              mỗi tuần trên TikTok.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CONTACT_ITEMS.map((item, i) => {
            const Icon = item.icon
            const Wrapper = item.href ? 'a' : 'div'
            return (
              <Reveal key={item.label} delay={i * 90} className="flex">
                <Wrapper
                  {...(item.href
                    ? {
                        href: item.href,
                        target: item.href.startsWith('http') ? '_blank' : undefined,
                        rel: item.href.startsWith('http') ? 'noreferrer' : undefined,
                      }
                    : {})}
                  className="group flex w-full flex-col items-center rounded-3xl border border-white/10 bg-white/[0.03] p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#DDAEB7]/45 hover:bg-white/[0.06]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#DDAEB7] transition-colors group-hover:bg-[#B9838E] group-hover:text-[#211A1D]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <p className="mt-4 text-[10px] font-medium tracking-[0.22em] text-[#DDAEB7] uppercase">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed font-light text-white/85">
                    {item.value}
                  </p>
                </Wrapper>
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
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#B9838E] px-8 py-4 text-xs font-medium tracking-[0.2em] text-[#211A1D] uppercase transition-all duration-300 hover:bg-[#DDAEB7]"
            >
              <span>Xem TikTok @tieuman1011</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="tel:0908686248"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/20 px-8 py-4 text-xs font-medium tracking-[0.2em] text-[#FDF9FA] uppercase transition-all duration-300 hover:border-[#DDAEB7] hover:text-[#DDAEB7]"
            >
              <span>Liên hệ Zalo</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
