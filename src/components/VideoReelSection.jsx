import { useEffect, useRef, useState } from 'react'
import { Play, X, ChevronLeft, ChevronRight, Volume2, VolumeX } from 'lucide-react'
import { Reveal } from './ArtisticMotion'
import { Tilt3D } from './Motion3D'

const BEAUTY_FILMS = [
  {
    id: 'film-1',
    number: '01',
    tag: 'BRIDAL FILM',
    title: 'Nền Sứ Trong Veo',
    subtitle: 'Ánh sáng thực tế • Không filter',
    src: '/videos/reel-1.mp4',
    poster: '/images/hero-bride.jpg',
  },
  {
    id: 'film-2',
    number: '02',
    tag: 'BEAUTY REEL',
    title: 'Vẻ Đẹp Ngọt Ngào',
    subtitle: 'Tỉ mỉ từng sợi mi & sắc môi',
    src: '/videos/reel-2.mp4',
    poster: '/images/service-bride-pearl.jpg',
  },
  {
    id: 'film-3',
    number: '03',
    tag: 'BEHIND THE GLOW',
    title: 'Khoảnh Khắc Tỏa Sáng',
    subtitle: 'Chuyển động thực tế sau hoàn thiện',
    src: '/videos/reel-3.mp4',
    poster: '/images/service-orchid-braid.jpg',
  },
]

function FilmCard({ film, index, onOpen }) {
  const videoRef = useRef(null)

  useEffect(() => {
    const el = videoRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.play().catch(() => {})
        } else {
          el.pause()
        }
      },
      { threshold: 0.35 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <Reveal delay={index * 130}>
      <Tilt3D
        maxTilt={6}
        scale={1.015}
        glareColor="rgba(255, 250, 238, 0.35)"
        className="rounded-[30px]"
      >
        <button
          type="button"
          onClick={() => onOpen(index)}
          className="group relative block aspect-[9/16] w-full overflow-hidden rounded-[30px] border border-[#E9E4DC] bg-[#1F1E1C] text-left shadow-[0_20px_54px_rgba(31,30,28,0.1)] transition-all duration-500 hover:border-[#C9A456]/65 hover:shadow-[0_30px_70px_rgba(31,30,28,0.18)] cursor-pointer focus:outline-none"
        >
          <video
            ref={videoRef}
            src={film.src}
            poster={film.poster}
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />

          {/* Subtle luxury bottom vignette */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F1E1C]/82 via-[#1F1E1C]/12 to-transparent" />

          {/* Top-left editorial film badge */}
          <div className="absolute top-4 left-4 rounded-full border border-white/20 bg-[#1F1E1C]/55 px-3.5 py-1.5 text-[10px] font-medium tracking-[0.22em] text-[#FCFBFA] uppercase backdrop-blur-md">
            {film.number} • {film.tag}
          </div>

          {/* Center-bottom editorial caption + frosted play button */}
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6 text-[#FCFBFA]">
            <div>
              <h3 className="font-editorial text-2xl font-light tracking-wide">
                {film.title}
              </h3>
              <p className="mt-1 text-xs font-light text-white/75">{film.subtitle}</p>
            </div>

            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/35 bg-white/18 text-[#FCFBFA] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#DFC07C] group-hover:bg-[#C9A456] group-hover:text-[#1F1E1C]">
              <Play className="h-4 w-4 fill-current translate-x-0.5" />
            </span>
          </div>
        </button>
      </Tilt3D>
    </Reveal>
  )
}

export default function VideoReelSection() {
  const [activeFilm, setActiveFilm] = useState(null)
  const [muted, setMuted] = useState(false)
  const modalVideoRef = useRef(null)

  const closeCinema = () => setActiveFilm(null)

  const showPrev = (e) => {
    e.stopPropagation()
    setActiveFilm((prev) => (prev === 0 ? BEAUTY_FILMS.length - 1 : prev - 1))
  }

  const showNext = (e) => {
    e.stopPropagation()
    setActiveFilm((prev) => (prev === BEAUTY_FILMS.length - 1 ? 0 : prev + 1))
  }

  const toggleMute = (e) => {
    e.stopPropagation()
    setMuted((prev) => !prev)
  }

  return (
    <section
      id="films"
      className="border-t border-[#E9E4DC] bg-[#FCFBFA] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[11px] font-medium tracking-[0.3em] text-[#A8833B] uppercase">
              Beauty Film • Chuyển động thực tế
            </p>
            <h2 className="mt-3 font-editorial text-4xl font-light text-[#1F1E1C] sm:text-5xl">
              Cận cảnh <span className="italic text-[#A8833B]">lớp nền &amp; ánh nhìn</span>
            </h2>
            <p className="mt-3 max-w-md text-xs leading-6 font-light text-[#6E6A63] sm:text-sm">
              Bấm vào từng khung phim để xem toàn màn hình kèm âm thanh gốc.
            </p>
          </div>
        </Reveal>

        {/* 3 Vertical 9:16 Luxury Film Cards */}
        <div className="mx-auto mt-14 grid max-w-5xl gap-7 sm:grid-cols-3 lg:gap-9">
          {BEAUTY_FILMS.map((film, idx) => (
            <FilmCard
              key={film.id}
              film={film}
              index={idx}
              onOpen={(i) => {
                setMuted(false)
                setActiveFilm(i)
              }}
            />
          ))}
        </div>
      </div>

      {/* Cinema Lightbox Modal */}
      {activeFilm !== null && BEAUTY_FILMS[activeFilm] && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={closeCinema}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1E1C]/94 p-4 backdrop-blur-md sm:p-8"
        >
          {/* Top-right Controls */}
          <div className="absolute top-5 right-5 flex items-center gap-2.5">
            <button
              type="button"
              aria-label={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
              onClick={toggleMute}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-[#FCFBFA] transition-colors hover:border-[#DFC07C] hover:text-[#DFC07C] cursor-pointer"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <button
              type="button"
              aria-label="Đóng video"
              onClick={closeCinema}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-[#FCFBFA] transition-colors hover:border-[#DFC07C] hover:text-[#DFC07C] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Prev / Next Film Arrows */}
          <button
            type="button"
            aria-label="Video trước"
            onClick={showPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#1F1E1C]/60 text-[#FCFBFA] transition-colors hover:border-[#DFC07C] hover:text-[#DFC07C] cursor-pointer sm:left-8"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Video tiếp theo"
            onClick={showNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#1F1E1C]/60 text-[#FCFBFA] transition-colors hover:border-[#DFC07C] hover:text-[#DFC07C] cursor-pointer sm:right-8"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Centered Vertical Cinema Player */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] flex-col items-center"
          >
            <video
              ref={modalVideoRef}
              key={BEAUTY_FILMS[activeFilm].id}
              src={BEAUTY_FILMS[activeFilm].src}
              autoPlay
              loop
              controls
              playsInline
              muted={muted}
              className="max-h-[76vh] w-auto rounded-[28px] border border-white/15 bg-black shadow-2xl"
            />
            <div className="mt-4 text-center text-[#FCFBFA]">
              <p className="text-[10px] tracking-[0.26em] text-[#DFC07C] uppercase">
                {BEAUTY_FILMS[activeFilm].number} • {BEAUTY_FILMS[activeFilm].tag}
              </p>
              <h3 className="mt-1 font-editorial text-2xl font-light">
                {BEAUTY_FILMS[activeFilm].title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
