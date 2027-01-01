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
            ? 'bg-[#42444A]/92 backdrop-blur-md border-b border-[#D4AF63]/20 py-3.5 shadow-[0_8px_30px_rgba(0,0,0,0.28)]'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          {/* Brand Wordmark */}
          <a href="#" className="group flex flex-col leading-none">
            <span className="font-editorial text-2xl font-medium tracking-[0.22em] text-[#F2D28B] sm:text-[26px]">
              TIỂU MẪN
            </span>
            <span className="mt-1 text-[9px] font-medium tracking-[0.36em] text-[#D5D4DA] uppercase">
              Makeup
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-9 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-xs font-medium tracking-[0.16em] text-[#F3EFE6]/80 uppercase transition-colors hover:text-[#F2D28B] after:absolute after:-bottom-1 after:left-0 after:h-[1px] after:w-0 after:bg-[#F2D28B] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Contact CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-[#D4AF63] bg-[#D4AF63] px-6 py-2.5 text-xs font-medium tracking-[0.18em] text-[#32343A] uppercase transition-all duration-300 hover:border-[#F7E3B0] hover:bg-[#F7E3B0]"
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF63]/40 text-[#F2D28B] md:hidden cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <div
        className={`fixed inset-0 z-50 bg-[#32343A] text-[#F3EFE6] transition-all duration-500 md:hidden ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex h-full flex-col justify-between p-8">
          <div className="flex items-center justify-between">
            <div className="flex flex-col leading-none">
              <span className="font-editorial text-2xl tracking-[0.22em] text-[#F2D28B]">
                TIỂU MẪN
              </span>
              <span className="mt-1 text-[9px] tracking-[0.36em] text-[#D5D4DA] uppercase">
                Makeup
              </span>
            </div>
            <button
              type="button"
              aria-label="Đóng menu"
              onClick={() => setMobileOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF63]/35 text-[#F2D28B] cursor-pointer"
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
                className="flex items-baseline gap-4 font-editorial text-3xl font-light tracking-wide text-[#F3EFE6]/90 transition-colors hover:text-[#F2D28B]"
              >
                <span className="text-xs font-sans tracking-[0.2em] text-[#D4AF63]">
                  0{i + 1}
                </span>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="border-t border-white/10 pt-6">
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D4AF63] py-4 text-xs font-medium tracking-[0.22em] text-[#32343A] uppercase"
            >
              Thông tin liên hệ
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <p className="mt-4 text-center text-xs text-[#D5D4DA]">
              Makeup tận nơi • Long Khánh • @tieuman1011
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
