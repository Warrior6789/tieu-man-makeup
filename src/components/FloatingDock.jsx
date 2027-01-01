import { useEffect, useState } from 'react'
import { Sparkles, Tag, Images } from 'lucide-react'

export default function FloatingDock() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 380)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className={`fixed right-5 bottom-5 z-40 transition-all duration-500 sm:right-7 sm:bottom-7 ${
        visible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-6 opacity-0 pointer-events-none'
      }`}
    >
      <div className="flex items-center gap-1.5 rounded-full border border-[#EDDDE2]/80 bg-[#211A1D]/88 p-1.5 text-[#FDF9FA] shadow-[0_16px_40px_rgba(33,26,29,0.28)] backdrop-blur-md">
        <a
          href="#portfolio"
          title="Xem Bộ sưu tập"
          className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-medium tracking-[0.12em] text-white/80 uppercase transition-colors hover:bg-white/10 hover:text-white"
        >
          <Images className="h-3.5 w-3.5 text-[#DDAEB7]" />
          <span className="hidden sm:inline">Mẫu</span>
        </a>

        <a
          href="#pricing"
          title="Xem Bảng giá"
          className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-medium tracking-[0.12em] text-white/80 uppercase transition-colors hover:bg-white/10 hover:text-white"
        >
          <Tag className="h-3.5 w-3.5 text-[#DDAEB7]" />
          <span className="hidden sm:inline">Bảng giá</span>
        </a>

        <a
          href="https://www.tiktok.com/@tieuman1011"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#B9838E] px-4 py-2 text-[11px] font-medium tracking-[0.14em] text-[#211A1D] uppercase transition-colors hover:bg-[#DDAEB7]"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>TikTok</span>
        </a>
      </div>
    </div>
  )
}
