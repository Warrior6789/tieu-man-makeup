export const LUXURY_BRANDS = [
  'DIOR BACKSTAGE',
  'CHANEL BEAUTY',
  'YSL BEAUTY',
  'CHARLOTTE TILBURY',
  'NARS COSMETICS',
  'HOURGLASS',
  'GIORGIO ARMANI',
  'CLE DE PEAU',
  'FLOWER KNOWS',
  'JILL STUART',
]

export const SERVICES = [
  {
    id: 'bridal',
    number: '01',
    subtitle: 'BRIDAL MAKEUP',
    title: 'Cô Dâu Lễ Cưới & Gia Tiên',
    priceFrom: 'Từ 1.500.000đ',
    duration: '2.5 – 3 giờ',
    image: '/images/hero-douyin-bridal.png',
    tagline:
      'Nền sứ căng bóng, má ửng hồng dâu ngọt ngào kết hợp voan cưới & phụ kiện ngọc trai.',
  },
  {
    id: 'vintage',
    number: '02',
    subtitle: 'VINTAGE & PARTY',
    title: 'Dạm Ngõ & Cô Sui',
    priceFrom: 'Từ 500.000đ',
    duration: '90 phút',
    image: '/images/style-vintage-sweet.png',
    tagline:
      'Tóc sóng lơi cài hoa trắng, mi tách sợi búp bê và sắc môi berry trong trẻo, thanh lịch.',
  },
  {
    id: 'concept',
    number: '03',
    subtitle: 'CONCEPT & CHỤP HÌNH',
    title: 'Chụp Hình & Cổ Trang',
    priceFrom: 'Từ 1.000.000đ',
    duration: '2 giờ / Concept',
    image: '/images/style-cotrang.png',
    tagline:
      'Cô dâu chụp hình ngoại cảnh, concept Cổ Trang với kiểu tóc bới công phu & mắt kẻ sắc nét.',
  },
]

export const PORTFOLIO_ITEMS = [
  {
    id: 'p1',
    title: 'Nhẹ Nhàng Nhưng Không Tầm Thường',
    category: 'Cô dâu',
    look: 'Nền sứ căng bóng • Má hồng dâu ngang mũi • Voan & ngọc trai',
    image: '/images/hero-douyin-bridal.png',
    tiktokUrl: 'https://www.tiktok.com/@tieuman1011/video/7688589354075245845',
    year: '2026',
  },
  {
    id: 'p2',
    title: 'Nàng Công Chúa Corset Ren',
    category: 'Cô dâu',
    look: 'Tone công chúa ngọt ngào • Mi búp bê • Môi hồng berry căng mọng',
    image: '/images/style-princess-corset.png',
    tiktokUrl: 'https://www.tiktok.com/@tieuman1011/video/7697565194075131157',
    year: '2026',
  },
  {
    id: 'p3',
    title: 'Một Chút Cổ Điển, Một Chút Kiêu Sa',
    category: 'Cổ điển & Tiệc',
    look: 'Tóc sóng lơi cài hoa trắng • Má ửng dưới mắt • Ngọc trai cổ điển',
    image: '/images/style-vintage-sweet.png',
    tiktokUrl: 'https://www.tiktok.com/@tieuman1011/photo/7681911912480689428',
    year: '2026',
  },
  {
    id: 'p4',
    title: 'Hồng Nhan Cổ Trang',
    category: 'Cổ trang & Concept',
    look: 'Tóc bới cài trâm ngọc • Eyeliner sắc mảnh • Môi đỏ đào ngọt',
    image: '/images/style-cotrang.png',
    tiktokUrl: 'https://www.tiktok.com/@tieuman1011/video/7712821429804207381',
    year: '2026',
  },
  {
    id: 'p5',
    title: 'Cô Dâu Ngọt Ngào',
    category: 'Cô dâu',
    look: 'Bộ ảnh 4 góc • Voan cưới trắng & ngọc trai thanh khiết',
    image: '/images/style-bridal-collage.png',
    tiktokUrl: 'https://www.tiktok.com/@tieuman1011/photo/7692267946445491476',
    year: '2026',
  },
  {
    id: 'p6',
    title: 'Góc Mỹ Phẩm High-End',
    category: 'Cổ điển & Tiệc',
    look: '100% mỹ phẩm Dior, Chanel & bảng màu tuyển chọn của Tiểu Mẫn',
    image: '/images/style-cosmetics.png',
    tiktokUrl: 'https://www.tiktok.com/@tieuman1011',
    year: '2026',
  },
]

export const WEDDING_PRICING_MAIN = [
  {
    name: 'Cô Dâu lễ cưới, lễ gia tiên',
    inStudio: '1.500.000đ',
    atHome: '1.800.000đ',
    highlight: true,
  },
  {
    name: 'Cô Dâu lễ Nhà Thờ',
    inStudio: '1.200.000đ',
    atHome: '1.400.000đ',
    highlight: false,
  },
  {
    name: 'Cô Dâu chụp hình',
    inStudio: '1.000.000đ',
    atHome: '1.200.000đ',
    highlight: false,
  },
  {
    name: 'Cô Dâu dạm ngõ',
    inStudio: '500.000đ',
    atHome: '550.000đ',
    highlight: false,
  },
]

export const WEDDING_PRICING_TAKECARE = {
  name: 'Takecare Cô dâu',
  price: '1.000.000đ',
  desc: 'Theo sát dặm nền, chỉnh tóc & giữ lớp trang điểm hoàn hảo suốt buổi tiệc',
}

export const WEDDING_PRICING_ADDONS = [
  {
    name: 'Make-up thử cho cô dâu',
    inStudio: '500.000đ',
    atHome: '500.000đ',
  },
  {
    name: 'Makeup cô sui',
    inStudio: '500.000đ',
    atHome: '500.000đ',
  },
]

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Chọn Tone',
    desc: 'Trao đổi concept: ngọt ngào trong trẻo, cổ điển hay cổ trang.',
  },
  {
    step: '02',
    title: 'Dưỡng Nền',
    desc: 'Cấp ẩm sâu để lớp nền sứ luôn căng bóng, không mốc.',
  },
  {
    step: '03',
    title: 'Chấm Phá',
    desc: 'Đánh má hồng dâu, gắn mi tách sợi & nhũ bọng mắt tinh tế.',
  },
  {
    step: '04',
    title: 'Hoàn Thiện',
    desc: 'Làm tóc, cài voan / ngọc trai / trâm cài chuẩn khung hình.',
  },
]

export const TESTIMONIALS = [
  {
    id: 't1',
    quote:
      'Đúng chuẩn nhẹ nhàng nhưng không tầm thường! Lớp nền trắng mịn, má ửng hồng dâu cực kỳ xinh mà nhìn ngoài đời vẫn tự nhiên.',
    author: 'Ngọc Hân',
    role: 'Cô dâu • Tone Trong Trẻo',
    service: 'Princess Bridal',
  },
  {
    id: 't2',
    quote:
      'Mê nhất kiểu tóc sóng lơi cài hoa trắng với đôi mắt lấp lánh Tiểu Mẫn làm cho mình. Chụp góc nào cũng thấy ngọt ngào và kiêu sa.',
    author: 'Bảo Trân',
    role: 'Chụp ảnh Vintage',
    service: 'Sweet Party',
  },
  {
    id: 't3',
    quote:
      'Bới tóc cổ trang và makeup Kimono siêu có tâm, đồ makeup toàn Dior với hãng xịn nên lên da mướt lắm luôn.',
    author: 'Khánh Vy',
    role: 'Concept Cổ Trang & Kimono',
    service: 'Concept Couture',
  },
]
