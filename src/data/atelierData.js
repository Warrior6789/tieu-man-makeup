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
    subtitle: 'DOUYIN BRIDAL',
    title: 'Cô Dâu Công Chúa',
    priceFrom: 'Từ 3.500.000đ',
    duration: '2.5 – 3 giờ',
    image: '/images/hero-douyin-bridal.jpg',
    tagline:
      'Nền sứ căng bóng, má ửng hồng dâu ngọt ngào kết hợp voan cưới & phụ kiện ngọc trai.',
  },
  {
    id: 'vintage',
    number: '02',
    subtitle: 'VINTAGE & PARTY',
    title: 'Cổ Điển & Kiêu Sa',
    priceFrom: 'Từ 900.000đ',
    duration: '90 phút',
    image: '/images/style-vintage-sweet.jpg',
    tagline:
      'Tóc sóng lơi cài hoa trắng, mi tách sợi búp bê và sắc môi berry trong trẻo cho mọi buổi tiệc.',
  },
  {
    id: 'concept',
    number: '03',
    subtitle: 'CONCEPT SHOOT',
    title: 'Cổ Trang & Kimono',
    priceFrom: 'Từ 1.200.000đ',
    duration: '2 giờ / Concept',
    image: '/images/style-cotrang.jpg',
    tagline:
      'Hóa thân trọn vẹn cho concept Cổ Trang, Kimono với kiểu tóc bới công phu & mắt kẻ sắc nét.',
  },
]

export const PORTFOLIO_ITEMS = [
  {
    id: 'p1',
    title: 'Nhẹ Nhàng Nhưng Không Tầm Thường',
    category: 'Cô dâu Douyin',
    look: 'Nền sứ căng bóng • Má hồng dâu ngang mũi • Voan & ngọc trai',
    image: '/images/hero-douyin-bridal.jpg',
    year: '2026',
  },
  {
    id: 'p2',
    title: 'Nàng Công Chúa Corset Ren',
    category: 'Cô dâu Douyin',
    look: 'Douyin Princess Glam • Mi búp bê • Môi hồng berry căng mọng',
    image: '/images/style-princess-corset.jpg',
    year: '2026',
  },
  {
    id: 'p3',
    title: 'Một Chút Cổ Điển, Một Chút Kiêu Sa',
    category: 'Cổ điển & Tiệc',
    look: 'Tóc sóng lơi cài hoa trắng • Má ửng dưới mắt • Ngọc trai cổ điển',
    image: '/images/style-vintage-sweet.jpg',
    year: '2026',
  },
  {
    id: 'p4',
    title: 'Hồng Nhan Cổ Trang',
    category: 'Cổ trang & Kimono',
    look: 'Tóc bới cài trâm ngọc • Eyeliner sắc mảnh • Môi đỏ đào ngọt',
    image: '/images/style-cotrang.jpg',
    year: '2026',
  },
  {
    id: 'p5',
    title: 'Sắc Hồng Kimono',
    category: 'Cổ trang & Kimono',
    look: 'Tone hồng phấn thanh khiết • Kanzashi hoa trắng • Nền mịn trong',
    image: '/images/style-kimono.jpg',
    year: '2026',
  },
  {
    id: 'p6',
    title: 'Góc Mỹ Phẩm High-End',
    category: 'Cổ điển & Tiệc',
    look: '100% mỹ phẩm Dior, Chanel & bảng màu tuyển chọn của Tiểu Mẫn',
    image: '/images/style-cosmetics.jpg',
    year: '2026',
  },
]

export const PRICING_PACKAGES = [
  {
    id: 'party',
    name: 'Sweet Party',
    label: 'Dự tiệc & Chụp ảnh',
    price: '900.000',
    unit: 'VNĐ / Lượt',
    featured: false,
    features: [
      'Trang điểm tone Douyin / Cổ điển trong trẻo',
      'Tạo kiểu tóc sóng lơi, búi ngọt hoặc cài hoa',
      'Mi tách sợi búp bê & nhũ bắt sáng mắt',
      '100% mỹ phẩm chính hãng an toàn cho da',
    ],
  },
  {
    id: 'bridal-classic',
    name: 'Princess Bridal',
    label: 'Cô dâu Công chúa',
    badge: 'Style đặc trưng',
    price: '3.500.000',
    unit: 'VNĐ / Lễ',
    featured: true,
    features: [
      'Nền sứ căng mịn bền đẹp suốt cả buổi lễ',
      'Tone má hồng dâu & môi căng mọng chuẩn Douyin',
      'Làm tóc cô dâu + cài voan, ngọc trai & kẹp hoa',
      'Chăm sóc cấp ẩm da kỹ lưỡng trước khi makeup',
      'Tặng son dặm & giấy thấm dầu mang theo tiệc',
    ],
  },
  {
    id: 'concept',
    name: 'Concept Couture',
    label: 'Cổ trang & Kimono',
    price: '1.200.000',
    unit: 'VNĐ / Concept',
    featured: false,
    features: [
      'Thiết kế layout riêng theo trang phục Cổ trang / Kimono',
      'Làm tóc bới công phu, cài trâm & phụ kiện đồng bộ',
      'Kẻ mắt phượng / má ửng đào chuẩn ảnh nghệ thuật',
      'Hỗ trợ chỉnh layout nhẹ xuyên suốt buổi chụp',
    ],
  },
]

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Chọn Tone',
    desc: 'Trao đổi concept: Douyin ngọt ngào, cổ điển hay cổ trang.',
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
    role: 'Cô dâu • Tone Douyin Princess',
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
