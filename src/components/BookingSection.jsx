import { useEffect, useState } from 'react'
import { MapPin, Phone, Clock, Instagram, Send, CheckCircle2 } from 'lucide-react'
import { Reveal } from './ArtisticMotion'

const SERVICE_OPTIONS = [
  'Trang Điểm Cô Dâu',
  'Bridal Couture (Cô dâu Tiêu chuẩn)',
  'Bridal Atelier VIP (Cô dâu Trọn ngày)',
  'Dự Tiệc & Sự Kiện',
  'Signature Event (Dự tiệc & Chụp ảnh)',
  'Chụp Ảnh & Cá Nhân',
]

export default function BookingSection({ preselectedService }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: SERVICE_OPTIONS[0],
    date: '',
    location: 'Tại Atelier (Quận 3)',
    note: '',
  })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }))
      setSubmitted(false)
    }
  }, [preselectedService])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim()) return
    setSubmitted(true)
  }

  return (
    <section id="booking" className="relative overflow-hidden bg-[#141210] py-24 text-[#FAF7F2] lg:py-32">
      {/* Subtle warm golden ambient glow */}
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#B89768]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Studio Info */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-[11px] font-medium tracking-[0.3em] text-[#D4B88C] uppercase">
                Đặt lịch giữ chỗ
              </p>
              <h2 className="mt-4 font-editorial text-4xl leading-tight font-light sm:text-5xl">
                Bắt đầu hành trình{' '}
                <span className="shimmer-gold italic">tỏa sáng</span> của riêng bạn
              </h2>
              <p className="mt-4 text-sm font-light text-white/60">
                Phản hồi qua Zalo / Điện thoại trong 30 phút.
              </p>
            </Reveal>

            <Reveal delay={140}>
              <div className="mt-10 space-y-5 border-t border-white/10 pt-8">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/5 text-[#D4B88C]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <p className="text-sm font-light text-white/75">
                    42 Trần Quốc Thảo, Quận 3, TP. Hồ Chí Minh
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/5 text-[#D4B88C]">
                    <Phone className="h-4 w-4" />
                  </div>
                  <p className="text-sm font-light text-white/75">
                    0908 686 248 • booking@tieumanmakeup.vn
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/5 text-[#D4B88C]">
                    <Clock className="h-4 w-4" />
                  </div>
                  <p className="text-sm font-light text-white/75">
                    08:00 – 20:00 (Hỗ trợ cô dâu từ 03:30)
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/5 text-[#D4B88C]">
                    <Instagram className="h-4 w-4" />
                  </div>
                  <p className="text-sm font-light text-white/75">@tieuman.makeup</p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Consultation Form */}
          <div className="lg:col-span-7">
            <Reveal delay={180}>
              <div className="rounded-[28px] border border-white/12 bg-[#FAF7F2] p-7 text-[#1C1917] shadow-[0_24px_60px_rgba(0,0,0,0.28)] sm:p-10">
                {submitted ? (
                  <div className="flex min-h-[380px] flex-col items-center justify-center text-center py-8">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F2ECE1] text-[#9C7B4F]">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <p className="mt-5 text-[11px] font-medium tracking-[0.26em] text-[#B89768] uppercase">
                      Đã tiếp nhận
                    </p>
                    <h3 className="mt-2 font-editorial text-3xl font-light text-[#1C1917]">
                      Cảm ơn {form.name}!
                    </h3>
                    <p className="mt-3 max-w-sm text-sm leading-7 font-light text-[#6E655E]">
                      Atelier sẽ liên hệ qua số{' '}
                      <strong className="font-medium text-[#1C1917]">{form.phone}</strong> để xác
                      nhận lịch <strong className="font-medium text-[#1C1917]">{form.service}</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-8 rounded-full border border-[#1C1917] px-7 py-3 text-xs font-medium tracking-[0.18em] text-[#1C1917] uppercase transition-colors hover:bg-[#141210] hover:text-[#FAF7F2] cursor-pointer"
                    >
                      Gửi yêu cầu khác
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <h3 className="font-editorial text-3xl font-light text-[#1C1917]">
                      Kiểm tra lịch trống
                    </h3>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-[11px] font-medium tracking-[0.16em] text-[#1C1917] uppercase"
                        >
                          Họ và tên *
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Nguyễn Ngọc Hà"
                          className="mt-2 w-full rounded-xl border border-[#E2D8C8] bg-white/75 px-4 py-3 text-sm text-[#1C1917] placeholder:text-[#6E655E]/45 transition-colors focus:border-[#B89768] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-[11px] font-medium tracking-[0.16em] text-[#1C1917] uppercase"
                        >
                          Số điện thoại / Zalo *
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="0908 123 456"
                          className="mt-2 w-full rounded-xl border border-[#E2D8C8] bg-white/75 px-4 py-3 text-sm text-[#1C1917] placeholder:text-[#6E655E]/45 transition-colors focus:border-[#B89768] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="service"
                          className="block text-[11px] font-medium tracking-[0.16em] text-[#1C1917] uppercase"
                        >
                          Dịch vụ
                        </label>
                        <select
                          id="service"
                          name="service"
                          value={form.service}
                          onChange={handleChange}
                          className="mt-2 w-full rounded-xl border border-[#E2D8C8] bg-white/75 px-4 py-3 text-sm text-[#1C1917] transition-colors focus:border-[#B89768] focus:bg-white focus:outline-none"
                        >
                          {!SERVICE_OPTIONS.includes(form.service) && (
                            <option value={form.service}>{form.service}</option>
                          )}
                          {SERVICE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="date"
                          className="block text-[11px] font-medium tracking-[0.16em] text-[#1C1917] uppercase"
                        >
                          Ngày dự kiến
                        </label>
                        <input
                          id="date"
                          name="date"
                          type="date"
                          value={form.date}
                          onChange={handleChange}
                          className="mt-2 w-full rounded-xl border border-[#E2D8C8] bg-white/75 px-4 py-3 text-sm text-[#1C1917] transition-colors focus:border-[#B89768] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <span className="block text-[11px] font-medium tracking-[0.16em] text-[#1C1917] uppercase">
                        Địa điểm
                      </span>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {['Tại Atelier (Quận 3)', 'Tận nơi (TP. HCM)', 'Đi tỉnh'].map((loc) => (
                          <button
                            key={loc}
                            type="button"
                            onClick={() => setForm((prev) => ({ ...prev, location: loc }))}
                            className={`rounded-full px-4 py-2 text-xs transition-all cursor-pointer ${
                              form.location === loc
                                ? 'bg-[#141210] text-[#FAF7F2] shadow-sm'
                                : 'border border-[#D6CBB8] bg-white/60 text-[#6E655E] hover:border-[#B89768] hover:text-[#1C1917]'
                            }`}
                          >
                            {loc}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="note"
                        className="block text-[11px] font-medium tracking-[0.16em] text-[#1C1917] uppercase"
                      >
                        Ghi chú
                      </label>
                      <textarea
                        id="note"
                        name="note"
                        rows={2}
                        value={form.note}
                        onChange={handleChange}
                        placeholder="Phong cách mong muốn, khung giờ..."
                        className="mt-2 w-full resize-none rounded-xl border border-[#E2D8C8] bg-white/75 px-4 py-3 text-sm text-[#1C1917] placeholder:text-[#6E655E]/45 transition-colors focus:border-[#B89768] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="group flex w-full items-center justify-center gap-2.5 rounded-full bg-[#141210] py-4 text-xs font-medium tracking-[0.22em] text-[#FAF7F2] uppercase transition-all duration-300 hover:bg-[#B89768] cursor-pointer"
                    >
                      <span>Gửi yêu cầu đặt lịch</span>
                      <Send className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
