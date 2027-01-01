import { Star } from 'lucide-react'
import { PROCESS_STEPS, TESTIMONIALS } from '../data/atelierData'
import { Reveal } from './ArtisticMotion'

export default function ProcessAndTestimonials() {
  return (
    <>
      {/* 4-Step Editorial Process */}
      <section className="bg-[#FDF9FA] py-20 lg:py-24 border-b border-[#EDDDE2]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-[11px] font-medium tracking-[0.3em] text-[#B9838E] uppercase">
                  Quy trình
                </p>
                <h2 className="mt-2 font-editorial text-4xl font-light text-[#231C1E] sm:text-5xl">
                  4 bước <span className="italic text-[#A46B76]">chăm chút</span>
                </h2>
              </div>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, i) => (
              <Reveal key={item.step} delay={i * 110}>
                <div className="group border-t border-[#B9838E]/40 pt-5 transition-colors hover:border-[#B9838E]">
                  <span className="font-editorial text-4xl font-light text-[#B9838E]/80 transition-transform duration-300 inline-block group-hover:translate-x-1">
                    {item.step}
                  </span>
                  <h3 className="mt-2 font-editorial text-2xl font-medium text-[#231C1E]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 font-light text-[#736469]">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section id="testimonials" className="bg-[#FDF9FA] py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-[11px] font-medium tracking-[0.3em] text-[#B9838E] uppercase">
                  Cảm nhận
                </p>
                <h2 className="mt-2 font-editorial text-4xl font-light text-[#231C1E] sm:text-5xl">
                  Từ những <span className="italic text-[#A46B76]">cô dâu &amp; khách VIP</span>
                </h2>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#736469]">
                <div className="flex text-[#B9838E]">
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
                <figure className="flex w-full flex-col justify-between rounded-3xl border border-[#EDDDE2] bg-[#F7EBEE]/50 p-8 transition-all duration-500 hover:-translate-y-1 hover:border-[#B9838E]/55 hover:shadow-[0_18px_40px_rgba(33,26,29,0.06)]">
                  <div>
                    <span
                      aria-hidden="true"
                      className="font-editorial text-5xl leading-none text-[#B9838E]/55"
                    >
                      “
                    </span>
                    <blockquote className="mt-1 text-sm leading-7 font-light text-[#231C1E]/85">
                      {item.quote}
                    </blockquote>
                  </div>

                  <figcaption className="mt-7 border-t border-[#EDDDE2] pt-4">
                    <p className="font-editorial text-xl font-medium text-[#231C1E]">
                      {item.author}
                    </p>
                    <p className="mt-0.5 text-xs text-[#736469]">{item.role}</p>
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
