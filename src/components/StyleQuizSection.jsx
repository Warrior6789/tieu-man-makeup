import { useState } from 'react'
import { ArrowLeft, ArrowUpRight, RotateCcw, Sparkles } from 'lucide-react'
import { Reveal } from './ArtisticMotion'

const CLOUD_CARDS = [
  {
    id: 'c1',
    image: '/images/hero-douyin-bridal.png',
    label: 'Nền sứ trong trẻo',
    tags: ['trong-treo', 'co-dau', 'cang-bong'],
    pos: 'top-4 left-[4%] -rotate-6',
  },
  {
    id: 'c2',
    image: '/images/style-princess-corset.png',
    label: 'Công chúa ngọt ngào',
    tags: ['ngot-ngao', 'co-dau', 'cang-bong'],
    pos: 'top-6 right-[5%] rotate-6',
  },
  {
    id: 'c3',
    image: '/images/style-vintage-sweet.png',
    label: 'Cổ điển & kiêu sa',
    tags: ['kieu-sa', 'co-dien'],
    pos: 'top-1/2 left-[1%] -translate-y-1/2 rotate-3',
  },
  {
    id: 'c4',
    image: '/images/style-cotrang.png',
    label: 'Hồng nhan cổ trang',
    tags: ['co-trang', 'sac-sao', 'kieu-sa'],
    pos: 'top-1/2 right-[2%] -translate-y-1/2 -rotate-5',
  },
  {
    id: 'c5',
    image: '/images/style-bridal-collage.png',
    label: 'Cô dâu voan ngọc trai',
    tags: ['trong-treo', 'ngot-ngao', 'co-dau'],
    pos: 'bottom-4 left-[9%] rotate-4',
  },
  {
    id: 'c6',
    image: '/images/style-cosmetics.png',
    label: 'Mỹ phẩm tuyển chọn',
    tags: ['co-dien', 'sac-sao'],
    pos: 'bottom-5 right-[9%] -rotate-4',
  },
]

const POLARITY_LINES = [
  {
    left: { id: 'trong-treo', text: 'Trong trẻo' },
    right: { id: 'kieu-sa', text: 'Kiêu sa' },
  },
  {
    left: { id: 'ngot-ngao', text: 'Ngọt ngào' },
    right: { id: 'co-dien', text: 'Cổ điển' },
  },
  {
    left: { id: 'co-dau', text: 'Cô dâu' },
    right: { id: 'co-trang', text: 'Cổ trang' },
  },
  {
    left: { id: 'cang-bong', text: 'Căng bóng' },
    right: { id: 'sac-sao', text: 'Sắc sảo' },
  },
]

const QUIZ_PAIRS = [
  {
    step: 1,
    left: {
      id: 'q1-a',
      title: 'Nền Sứ Trong Trẻo',
      subtitle: 'Voan trắng • Má hồng dâu nhẹ nhàng',
      image: '/images/hero-douyin-bridal.png',
      persona: 'bridal',
    },
    right: {
      id: 'q1-b',
      title: 'Công Chúa Corset Ren',
      subtitle: 'Mi búp bê • Môi hồng berry ngọt ngào',
      image: '/images/style-princess-corset.png',
      persona: 'bridal',
    },
  },
  {
    step: 2,
    left: {
      id: 'q2-a',
      title: 'Cổ Điển & Kiêu Sa',
      subtitle: 'Tóc sóng lơi cài hoa • Khuyên ngọc trai',
      image: '/images/style-vintage-sweet.png',
      persona: 'vintage',
    },
    right: {
      id: 'q2-b',
      title: 'Hồng Nhan Cổ Trang',
      subtitle: 'Tóc bới trâm ngọc • Eyeliner sắc mảnh',
      image: '/images/style-cotrang.png',
      persona: 'concept',
    },
  },
  {
    step: 3,
    left: {
      id: 'q3-a',
      title: 'Cô Dâu Ngọt Ngào',
      subtitle: 'Thanh khiết & rạng rỡ mọi góc máy',
      image: '/images/style-bridal-collage.png',
      persona: 'bridal',
    },
    right: {
      id: 'q3-b',
      title: 'Tinh Tế & Sang Trọng',
      subtitle: 'Tối giản hiện đại • Mỹ phẩm cao cấp',
      image: '/images/style-cosmetics.png',
      persona: 'vintage',
    },
  },
]

const PERSONA_RESULTS = {
  bridal: {
    badge: 'Gu hợp với bạn nhất',
    title: 'Nàng Thơ Trong Trẻo & Ngọt Ngào',
    desc: 'Bạn yêu thích lớp nền sứ căng bóng tự nhiên, má ửng hồng nhẹ nhàng kết hợp voan cưới và ngọc trai thanh khiết.',
    suggestion: 'Gợi ý phù hợp: Cô Dâu lễ cưới, lễ gia tiên (1.500.000đ – 1.800.000đ)',
  },
  vintage: {
    badge: 'Gu hợp với bạn nhất',
    title: 'Quý Cô Cổ Điển & Kiêu Sa',
    desc: 'Bạn hợp với vẻ đẹp lãng mạn, tóc sóng lơi cài hoa trắng, đôi mắt long lanh sắc nét cùng sắc môi berry quyến rũ.',
    suggestion: 'Gợi ý phù hợp: Cô Dâu chụp hình / Dự tiệc & Dạm ngõ (Từ 500.000đ)',
  },
  concept: {
    badge: 'Gu hợp với bạn nhất',
    title: 'Hồng Nhan Cổ Trang & Nghệ Thuật',
    desc: 'Bạn nổi bật nhất với những đường nét sắc sảo, eyeliner mảnh thanh thoát, kiểu tóc bới trâm cài cầu kỳ và khí chất riêng.',
    suggestion: 'Gợi ý phù hợp: Chụp hình Concept Cổ Trang / Kimono (Báo giá riêng)',
  },
}

export default function StyleQuizSection() {
  const [mode, setMode] = useState('intro') // 'intro' | 'quiz' | 'result'
  const [hoveredWord, setHoveredWord] = useState(null)
  const [pairIndex, setPairIndex] = useState(0)
  const [hoveredSide, setHoveredSide] = useState(null) // 'left' | 'right' | null
  const [picks, setPicks] = useState([])
  const [hoveredSwatch, setHoveredSwatch] = useState(null)

  const startQuiz = () => {
    setMode('quiz')
    setHoveredWord(null)
  }

  const resetQuiz = () => {
    setPicks([])
    setPairIndex(0)
    setHoveredSide(null)
    setMode('quiz')
  }

  const handlePick = (choice) => {
    const nextPicks = [...picks.slice(0, pairIndex), choice]
    setPicks(nextPicks)
    setHoveredSide(null)

    if (pairIndex + 1 < QUIZ_PAIRS.length) {
      setPairIndex(pairIndex + 1)
    } else {
      setMode('result')
    }
  }

  const handleBack = () => {
    setHoveredSide(null)
    if (mode === 'result') {
      setMode('quiz')
      setPairIndex(QUIZ_PAIRS.length - 1)
    } else if (pairIndex > 0) {
      setPairIndex(pairIndex - 1)
    } else {
      setMode('intro')
    }
  }

  // Compute dominant persona
  const getResultPersona = () => {
    const counts = { bridal: 0, vintage: 0, concept: 0 }
    picks.forEach((p) => {
      if (counts[p.persona] !== undefined) counts[p.persona] += 1
    })
    if (counts.concept >= 1 && counts.concept >= counts.vintage) return PERSONA_RESULTS.concept
    if (counts.vintage > counts.bridal) return PERSONA_RESULTS.vintage
    return PERSONA_RESULTS.bridal
  }

  const currentPair = QUIZ_PAIRS[pairIndex]
  const resultData = getResultPersona()

  return (
    <section id="style-quiz" className="bg-[#FDF9FA] py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal>
          <div className="relative min-h-[580px] overflow-hidden rounded-[36px] border border-[#E8D4DA] bg-[#FBF6F7] shadow-[0_24px_64px_rgba(33,26,29,0.06)] sm:min-h-[620px]">
            {/* ================= STATE 1: INTRO (PREFER FLOATING CLOUD) ================= */}
            {mode === 'intro' && (
              <div className="relative flex min-h-[580px] flex-col items-center justify-center px-6 py-16 sm:min-h-[620px]">
                {/* Top minimal label */}
                <p className="absolute top-7 left-1/2 -translate-x-1/2 text-[10px] font-medium tracking-[0.3em] text-[#B9838E] uppercase whitespace-nowrap">
                  Khám phá phong cách • Rê chuột vào từ khóa
                </p>

                {/* Scattered Floating Photo Cloud (Desktop & Tablet) */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
                  {CLOUD_CARDS.map((card) => {
                    const isHighlighted = hoveredWord && card.tags.includes(hoveredWord)
                    return (
                      <div
                        key={card.id}
                        className={`absolute w-28 lg:w-36 overflow-hidden rounded-2xl bg-[#EDDDE2] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${card.pos} ${
                          isHighlighted
                            ? 'z-20 scale-115 opacity-100 blur-0 ring-2 ring-[#B9838E]/60 shadow-[0_24px_50px_rgba(33,26,29,0.22)]'
                            : hoveredWord
                              ? 'z-0 scale-95 opacity-12 blur-[2px]'
                              : 'z-0 scale-100 opacity-30 blur-[1px]'
                        }`}
                      >
                        <img
                          src={card.image}
                          alt={card.label}
                          className="aspect-[4/5] w-full object-cover"
                        />
                      </div>
                    )
                  })}
                </div>

                {/* Centered Polarity Prompts */}
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="space-y-1.5 sm:space-y-2">
                    {POLARITY_LINES.map((line) => {
                      const leftActive = hoveredWord === line.left.id
                      const rightActive = hoveredWord === line.right.id
                      const anyHover = hoveredWord !== null

                      return (
                        <p
                          key={line.left.id}
                          className="font-editorial text-3xl leading-tight font-light tracking-[-0.01em] sm:text-5xl lg:text-[54px]"
                        >
                          <button
                            type="button"
                            onMouseEnter={() => setHoveredWord(line.left.id)}
                            onMouseLeave={() => setHoveredWord(null)}
                            onClick={startQuiz}
                            className={`cursor-pointer transition-all duration-300 ${
                              leftActive
                                ? 'text-[#211A1D] italic scale-105'
                                : anyHover
                                  ? 'text-[#231C1E]/22'
                                  : 'text-[#231C1E] hover:text-[#A46B76]'
                            }`}
                          >
                            {line.left.text}
                          </button>

                          <span
                            className={`mx-2.5 text-2xl italic transition-opacity duration-300 sm:mx-3.5 sm:text-3xl ${
                              anyHover ? 'text-[#B9838E]/25' : 'text-[#B9838E]/75'
                            }`}
                          >
                            hay
                          </span>

                          <button
                            type="button"
                            onMouseEnter={() => setHoveredWord(line.right.id)}
                            onMouseLeave={() => setHoveredWord(null)}
                            onClick={startQuiz}
                            className={`cursor-pointer transition-all duration-300 ${
                              rightActive
                                ? 'text-[#211A1D] italic scale-105'
                                : anyHover
                                  ? 'text-[#231C1E]/22'
                                  : 'text-[#231C1E] hover:text-[#A46B76]'
                            }`}
                          >
                            {line.right.text}?
                          </button>
                        </p>
                      )
                    })}
                  </div>

                  {/* Pill CTA Buttons */}
                  <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={startQuiz}
                      className="inline-flex items-center gap-2.5 rounded-full bg-[#211A1D] px-8 py-3.5 text-xs font-medium tracking-[0.18em] text-[#FDF9FA] uppercase shadow-[0_12px_30px_rgba(33,26,29,0.18)] transition-all duration-300 hover:bg-[#B9838E] cursor-pointer"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>
                        {picks.length > 0 && picks.length < QUIZ_PAIRS.length
                          ? `Tiếp tục (${picks.length + 1} / ${QUIZ_PAIRS.length})`
                          : `Tìm gu của bạn (${QUIZ_PAIRS.length} cặp ảnh)`}
                      </span>
                    </button>

                    {picks.length === QUIZ_PAIRS.length && (
                      <button
                        type="button"
                        onClick={() => setMode('result')}
                        className="rounded-full border border-[#D8BEC6] bg-[#FDF9FA] px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#231C1E] uppercase transition-colors hover:border-[#B9838E] hover:text-[#A46B76] cursor-pointer"
                      >
                        Xem kết quả
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* ================= STATE 2: SIDE-BY-SIDE QUIZ STAGE ================= */}
            {mode === 'quiz' && currentPair && (
              <div className="flex min-h-[580px] flex-col justify-between p-6 sm:min-h-[620px] sm:p-9">
                {/* Minimal Top Bar */}
                <div className="flex items-center justify-between text-xs">
                  <button
                    type="button"
                    onClick={() => setMode('intro')}
                    className="font-editorial text-lg tracking-[0.16em] text-[#231C1E] transition-colors hover:text-[#A46B76] cursor-pointer"
                  >
                    TIỂU MẪN
                  </button>

                  <p className="text-[11px] font-medium tracking-[0.2em] text-[#736469] uppercase">
                    Bạn thích mẫu nào hơn?
                  </p>

                  <span className="font-editorial text-base text-[#A46B76]">
                    {pairIndex + 1} / {QUIZ_PAIRS.length}
                  </span>
                </div>

                {/* Side-by-Side Comparison Cards with Hover Focus Isolation */}
                <div className="mx-auto my-8 grid w-full max-w-3xl grid-cols-2 gap-4 sm:gap-8">
                  {[
                    { side: 'left', data: currentPair.left },
                    { side: 'right', data: currentPair.right },
                  ].map(({ side, data }) => {
                    const isHovered = hoveredSide === side
                    const isOtherHovered = hoveredSide !== null && hoveredSide !== side

                    return (
                      <button
                        key={data.id}
                        type="button"
                        onMouseEnter={() => setHoveredSide(side)}
                        onMouseLeave={() => setHoveredSide(null)}
                        onClick={() => handlePick(data)}
                        className={`group relative flex flex-col overflow-hidden rounded-[26px] bg-[#FDF9FA] text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus:outline-none ${
                          isHovered
                            ? 'scale-[1.025] shadow-[0_28px_64px_rgba(33,26,29,0.18)] ring-2 ring-[#B9838E]/50'
                            : isOtherHovered
                              ? 'scale-[0.96] opacity-20 saturate-50'
                              : 'shadow-[0_14px_36px_rgba(33,26,29,0.08)]'
                        }`}
                      >
                        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EDDDE2]">
                          <img
                            src={data.image}
                            alt={data.title}
                            className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#211A1D]/78 via-transparent to-transparent" />

                          <div className="absolute inset-x-0 bottom-0 p-4 text-[#FDF9FA] sm:p-5">
                            <h3 className="font-editorial text-xl font-light sm:text-2xl">
                              {data.title}
                            </h3>
                            <p className="mt-0.5 text-[11px] font-light text-white/75 hidden sm:block">
                              {data.subtitle}
                            </p>
                          </div>
                        </div>
                      </button>
                    )
                  })}
                </div>

                {/* Bottom Bar: Back Button + Fanned Moodboard Swatch Dock */}
                <div className="relative flex items-center justify-between">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E5CFD6] bg-[#FDF9FA] px-4 py-2 text-xs text-[#736469] transition-colors hover:border-[#B9838E] hover:text-[#231C1E] cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Quay lại</span>
                  </button>

                  {/* Fanned Physical Stack of Chosen Looks */}
                  <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center">
                    {picks.map((pick, i) => {
                      const angle = (i - (picks.length - 1) / 2) * 8
                      return (
                        <div
                          key={`${pick.id}-${i}`}
                          onMouseEnter={() => setHoveredSwatch(i)}
                          onMouseLeave={() => setHoveredSwatch(null)}
                          style={{
                            transform: `rotate(${angle}deg)`,
                            marginLeft: i === 0 ? 0 : -14,
                          }}
                          className="relative h-12 w-10 overflow-visible transition-transform duration-300 hover:-translate-y-2 hover:z-20"
                        >
                          {hoveredSwatch === i && (
                            <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#211A1D] px-2.5 py-1 text-[10px] text-[#FDF9FA] shadow-md">
                              {pick.title}
                            </span>
                          )}
                          <img
                            src={pick.image}
                            alt={pick.title}
                            className="h-full w-full rounded-lg border-2 border-[#FDF9FA] object-cover shadow-md"
                          />
                        </div>
                      )
                    })}
                  </div>

                  <div className="w-20" />
                </div>
              </div>
            )}

            {/* ================= STATE 3: PERSONALIZED RESULT ================= */}
            {mode === 'result' && (
              <div className="flex min-h-[580px] flex-col items-center justify-center px-6 py-12 text-center sm:min-h-[620px] sm:px-12">
                <p className="text-[10px] font-medium tracking-[0.3em] text-[#B9838E] uppercase">
                  {resultData.badge}
                </p>
                <h3 className="mt-3 font-editorial text-4xl font-light text-[#231C1E] sm:text-5xl">
                  {resultData.title}
                </h3>

                {/* Fanned Moodboard Preview of All 3 Picks */}
                <div className="mt-8 flex items-center justify-center py-2">
                  {picks.map((pick, i) => {
                    const angles = [-10, 0, 10]
                    const yOffsets = [8, -6, 8]
                    return (
                      <div
                        key={pick.id}
                        style={{
                          transform: `rotate(${angles[i] || 0}deg) translateY(${yOffsets[i] || 0}px)`,
                          marginLeft: i === 0 ? 0 : -18,
                          zIndex: i === 1 ? 20 : 10,
                        }}
                        className="h-36 w-28 overflow-hidden rounded-2xl border-2 border-[#FDF9FA] bg-[#EDDDE2] shadow-[0_18px_38px_rgba(33,26,29,0.16)] transition-transform duration-300 hover:scale-105 hover:z-30 sm:h-44 sm:w-36"
                      >
                        <img
                          src={pick.image}
                          alt={pick.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )
                  })}
                </div>

                <p className="mt-7 max-w-lg text-sm leading-7 font-light text-[#736469]">
                  {resultData.desc}
                </p>

                <p className="mt-3 rounded-full border border-[#E5CFD6] bg-[#FDF9FA] px-5 py-2 text-xs font-medium text-[#A46B76]">
                  {resultData.suggestion}
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href="#pricing"
                    className="group inline-flex items-center gap-2 rounded-full bg-[#211A1D] px-7 py-3.5 text-xs font-medium tracking-[0.18em] text-[#FDF9FA] uppercase transition-colors hover:bg-[#B9838E]"
                  >
                    <span>Xem bảng giá phù hợp</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>

                  <button
                    type="button"
                    onClick={resetQuiz}
                    className="inline-flex items-center gap-2 rounded-full border border-[#D8BEC6] bg-[#FDF9FA] px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#231C1E] uppercase transition-colors hover:border-[#B9838E] hover:text-[#A46B76] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Chọn lại</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
