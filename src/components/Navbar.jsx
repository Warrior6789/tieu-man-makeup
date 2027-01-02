import { useEffect, useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Giới thiệu', href: '#about' },
  { label: 'Dịch vụ', href: '#services' },
  { label: 'Bộ sưu tập', href: '#portfolio' },
  { label: 'Bảng giá', href: '#pricing' },
  { label: 'Cảm nhận', href: '#testimonials' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLinkClick = () => setMobileOpen(false)

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/88 backdrop-blur-md border-b border-[#E9E4DC] py-3.5 shadow-[0_4px_24px_rgba(31,30,28,0.04)]'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          {/* Brand Wordmark */}
          <a href="#" className="group flex flex-col leading-none">
            <span className="font-editorial text-2xl font-medium tracking-[0.22em] text-[#1F1E1C] sm:text-[26px]">
              NGUYỄN MẪN
            </span>
            <span className="mt-1 text-[9px] font-medium tracking-[0.36em] text-[#A8833B] uppercase">
              Makeup
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-9 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-xs font-medium tracking-[0.16em] text-[#1F1E1C]/80 uppercase transition-colors hover:text-[#A8833B] after:absolute after:-bottom-1 after:left-0 after:h-[1px] after:w-0 after:bg-[#A8833B] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Contact CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-[#1F1E1C] bg-[#1F1E1C] px-6 py-2.5 text-xs font-medium tracking-[0.18em] text-[#FCFBFA] uppercase transition-all duration-300 hover:border-[#A8833B] hover:bg-[#A8833B]"
            >
              <span>Liên hệ</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label="Mở menu điều hướng"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1F1E1C]/15 text-[#1F1E1C] md:hidden cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <div
        className={`fixed inset-0 z-50 bg-[#FCFBFA] text-[#1F1E1C] transition-all duration-500 md:hidden ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex h-full flex-col justify-between p-8">
          <div className="flex items-center justify-between">
            <div className="flex flex-col leading-none">
              <span className="font-editorial text-2xl tracking-[0.22em] text-[#1F1E1C]">
                NGUYỄN MẪN
              </span>
              <span className="mt-1 text-[9px] tracking-[0.36em] text-[#A8833B] uppercase">
                Makeup
              </span>
            </div>
            <button
              type="button"
              aria-label="Đóng menu"
              onClick={() => setMobileOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E9E4DC] text-[#1F1E1C] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-6">
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex items-baseline gap-4 font-editorial text-3xl font-light tracking-wide text-[#1F1E1C] transition-colors hover:text-[#A8833B]"
              >
                <span className="text-xs font-sans tracking-[0.2em] text-[#A8833B]">
                  0{i + 1}
                </span>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="border-t border-[#E9E4DC] pt-6">
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1F1E1C] py-4 text-xs font-medium tracking-[0.22em] text-[#FCFBFA] uppercase"
            >
              Thông tin liên hệ
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <p className="mt-4 text-center text-xs text-[#6E6A63]">
              Makeup tận nơi • Long Khánh • @tieuman1011
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
