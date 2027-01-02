import { ArrowUp } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-[#E9E4DC] bg-[#FCFBFA] py-12 text-[#1F1E1C]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 sm:flex-row lg:px-10">
        <div className="text-center sm:text-left">
          <p className="font-editorial text-xl tracking-[0.24em] text-[#1F1E1C]">NGUYỄN MẪN</p>
          <p className="mt-1 text-[10px] tracking-[0.32em] text-[#A8833B] uppercase">
            Trang điểm Cô dâu &amp; Dự tiệc
          </p>
        </div>

        <p className="text-xs font-light text-[#6E6A63]">
          © {new Date().getFullYear()} Nguyễn Mẫn Makeup. Bảo lưu mọi quyền.
        </p>

        <a
          href="#"
          aria-label="Lên đầu trang"
          className="inline-flex items-center gap-2 rounded-full border border-[#E9E4DC] px-5 py-2 text-[10px] tracking-[0.22em] text-[#1F1E1C]/75 uppercase transition-colors hover:border-[#A8833B] hover:text-[#A8833B]"
        >
          <span>Lên đầu trang</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  )
}
