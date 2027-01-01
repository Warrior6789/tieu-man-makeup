import { ArrowUp } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#141210] py-12 text-[#FAF7F2]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 sm:flex-row lg:px-10">
        <div className="text-center sm:text-left">
          <p className="font-editorial text-xl tracking-[0.24em]">TIỂU MẪN</p>
          <p className="mt-1 text-[10px] tracking-[0.32em] text-[#D4B88C] uppercase">
            Makeup • Luxury Bridal &amp; Editorial
          </p>
        </div>

        <p className="text-xs font-light text-white/45">
          © {new Date().getFullYear()} Tiểu Mẫn Makeup. All rights reserved.
        </p>

        <a
          href="#"
          aria-label="Lên đầu trang"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2 text-[10px] tracking-[0.22em] text-white/75 uppercase transition-colors hover:border-[#D4B88C] hover:text-[#D4B88C]"
        >
          <span>Lên đầu trang</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  )
}
