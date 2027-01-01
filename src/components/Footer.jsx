import { ArrowUp } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-[#D4AF63]/15 bg-[#32343A] py-12 text-[#F3EFE6]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 sm:flex-row lg:px-10">
        <div className="text-center sm:text-left">
          <p className="font-editorial text-xl tracking-[0.24em] text-[#F2D28B]">TIỂU MẪN</p>
          <p className="mt-1 text-[10px] tracking-[0.32em] text-[#D5D4DA] uppercase">
            Makeup • Bridal, Party &amp; Concept
          </p>
        </div>

        <p className="text-xs font-light text-[#D5D4DA]/70">
          © {new Date().getFullYear()} Tiểu Mẫn Makeup. All rights reserved.
        </p>

        <a
          href="#"
          aria-label="Lên đầu trang"
          className="inline-flex items-center gap-2 rounded-full border border-[#D4AF63]/35 px-5 py-2 text-[10px] tracking-[0.22em] text-[#F2D28B] uppercase transition-colors hover:border-[#F7E3B0] hover:text-[#F7E3B0]"
        >
          <span>Lên đầu trang</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  )
}
