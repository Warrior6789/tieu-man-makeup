import { Star } from 'lucide-react'
import { PROCESS_STEPS, TESTIMONIALS } from '../data/atelierData'
import { Reveal } from './ArtisticMotion'

export default function ProcessAndTestimonials() {
  return (
    <>
      {/* 4-Step Editorial Process */}
      <section className="bg-[#FCFBFA] py-20 lg:py-24 border-b border-[#E9E4DC]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-[11px] font-medium tracking-[0.3em] text-[#A8833B] uppercase">
                  Quy trình
                </p>
                <h2 className="mt-2 font-editorial text-4xl font-light text-[#1F1E1C] sm:text-5xl">
                  4 bước <span className="italic text-[#A8833B]">chăm chút</span>
                </h2>
              </div>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, i) => (
              <Reveal key={item.step} delay={i * 110}>
                <div className="group border-t border-[#C9A456]/40 pt-5 transition-colors hover:border-[#A8833B]">
                  <span className="font-editorial text-4xl font-light text-[#B8934A]/85 transition-transform duration-300 inline-block group-hover:translate-x-1">
                    {item.step}
                  </span>
                  <h3 className="mt-2 font-editorial text-2xl font-medium text-[#1F1E1C]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 font-light text-[#6E6A63]">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section id="testimonials" className="bg-[#FCFBFA] py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-[11px] font-medium tracking-[0.3em] text-[#A8833B] uppercase">
                  Cảm nhận
                </p>
                <h2 className="mt-2 font-editorial text-4xl font-light text-[#1F1E1C] sm:text-5xl">
                  Từ những <span className="italic text-[#A8833B]">cô dâu &amp; khách VIP</span>
                </h2>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#6E6A63]">
                <div className="flex text-[#C9A456]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <span>5.0 / 5.0 đánh giá thực tế</span>
              </div>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {TESTIMONIALS.map((item, i) => (
              <Reveal key={item.id} delay={i * 120} className="flex">
                <figure className="flex w-full flex-col justify-between rounded-3xl border border-[#E9E4DC] bg-white p-8 shadow-[0_10px_30px_rgba(31,30,28,0.03)] transition-all duration-500 hover:-translate-y-1 hover:border-[#C9A456]/55 hover:shadow-[0_18px_40px_rgba(31,30,28,0.07)]">
                  <div>
                    <span
                      aria-hidden="true"
                      className="font-editorial text-5xl leading-none text-[#C9A456]/65"
                    >
                      “
                    </span>
                    <blockquote className="mt-1 text-sm leading-7 font-light text-[#1F1E1C]/85">
                      {item.quote}
                    </blockquote>
                  </div>

                  <figcaption className="mt-7 border-t border-[#EFECE6] pt-4">
                    <p className="font-editorial text-xl font-medium text-[#1F1E1C]">
                      {item.author}
                    </p>
                    <p className="mt-0.5 text-xs text-[#6E6A63]">{item.role}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
