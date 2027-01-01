export const LUXURY_BRANDS = [
  'CHANEL BEAUTY',
  'DIOR BACKSTAGE',
  'CHARLOTTE TILBURY',
  'GIORGIO ARMANI',
  'LA MER',
  'HOURGLASS',
  'NARS COSMETICS',
  'YSL BEAUTY',
  'CLE DE PEAU',
  'TOM FORD BEAUTY',
]

export const SERVICES = [
  {
    id: 'bridal',
    number: '01',
    subtitle: 'BRIDAL COUTURE',
    title: 'Trang Điểm Cô Dâu',
    priceFrom: 'Từ 4.500.000đ',
    duration: '2.5 – 3 giờ',
    image: '/images/service-bridal.jpg',
    tagline: 'Lớp nền mỏng nhẹ bền màu 14 giờ, kèm thiết kế tóc & phụ kiện.',
  },
  {
    id: 'event',
    number: '02',
    subtitle: 'EVENT & GALA',
    title: 'Dự Tiệc & Sự Kiện',
    priceFrom: 'Từ 1.200.000đ',
    duration: '90 phút',
    image: '/images/service-event.jpg',
    tagline: 'Soft Glam thanh lịch, bắt sáng hoàn hảo dưới mọi ánh đèn tiệc.',
  },
  {
    id: 'editorial',
    number: '03',
    subtitle: 'EDITORIAL & SHOOT',
    title: 'Chụp Ảnh & Cá Nhân',
    priceFrom: 'Từ 1.800.000đ',
    duration: 'Theo buổi',
    image: '/images/lookbook-editorial.jpg',
    tagline: 'Tạo khối chuẩn ống kính cho Pre-wedding, Lookbook & Profile.',
  },
]

export const PORTFOLIO_ITEMS = [
  {
    id: 'p1',
    title: 'Luminous Ivory Bride',
    category: 'Cô dâu',
    look: 'Glass Skin • Nhũ champagne • Búi thấp cổ điển',
    image: '/images/service-bridal.jpg',
    year: '2026',
  },
  {
    id: 'p2',
    title: 'Velvet Noir Gala',
    category: 'Dự tiệc',
    look: 'Soft Smokey ánh đồng • Môi gỗ hồng',
    image: '/images/service-event.jpg',
    year: '2026',
  },
  {
    id: 'p3',
    title: 'Gilded Muse',
    category: 'Editorial',
    look: 'Lá vàng hốc mắt • Nền trong suốt • Môi bóng nude',
    image: '/images/lookbook-editorial.jpg',
    year: '2026',
  },
  {
    id: 'p4',
    title: 'Golden Hour Romance',
    category: 'Cô dâu',
    look: 'Cam đào champagne • Sóng lơi tự nhiên',
    image: '/images/lookbook-prewedding.jpg',
    year: '2026',
  },
  {
    id: 'p5',
    title: 'Timeless Silk',
    category: 'Editorial',
    look: 'Tối giản hiện đại • Nền satin • Tông đất',
    image: '/images/hero-editorial.jpg',
    year: '2026',
  },
  {
    id: 'p6',
    title: 'The Atelier Signature',
    category: 'Dự tiệc',
    look: 'Clean Girl Luxury • Trang điểm tại Studio',
    image: '/images/artist-portrait.jpg',
    year: '2026',
  },
]

export const PRICING_PACKAGES = [
  {
    id: 'party',
    name: 'Signature Event',
    label: 'Dự tiệc & Chụp ảnh',
    price: '1.200.000',
    unit: 'VNĐ / Lượt',
    featured: false,
    features: [
      '100% mỹ phẩm High-End chính hãng',
      'Tạo kiểu tóc thanh lịch theo trang phục',
      'Cấp ẩm chuẩn bị da & mi giả siêu mảnh',
      'Thực hiện tại Atelier hoặc tận nơi',
    ],
  },
  {
    id: 'bridal-classic',
    name: 'Bridal Couture',
    label: 'Cô dâu Tiêu chuẩn',
    badge: 'Phổ biến nhất',
    price: '4.500.000',
    unit: 'VNĐ / Lễ',
    featured: true,
    features: [
      'Tư vấn 1:1 layout theo gương mặt & váy cưới',
      'Nền mỏng nhẹ, bền đẹp suốt 14 giờ',
      'Làm tóc cô dâu & phụ kiện cài tóc cao cấp',
      'Tặng bộ kit dặm môi • Giảm 15% người thân',
      'Hỗ trợ tận nơi nội thành TP.HCM',
    ],
  },
  {
    id: 'bridal-vip',
    name: 'Bridal Atelier VIP',
    label: 'Cô dâu Trọn ngày',
    price: '8.900.000',
    unit: 'VNĐ / Ngày',
    featured: false,
    features: [
      '01 buổi Makeup thử (Bridal Trial) trước cưới',
      '02 layout trang điểm & tóc (Lễ sáng & Tiệc tối)',
      'Theo sát dặm nền, chỉnh tóc suốt tiệc',
      'Tặng makeup nhẹ cho chú rể • Giữ lịch độc quyền',
    ],
  },
]

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Tư vấn 1:1',
    desc: 'Phân tích đường nét, tông da và trang phục.',
  },
  {
    step: '02',
    title: 'Thử layout',
    desc: 'Lên moodboard & makeup thử trước ngày cưới.',
  },
  {
    step: '03',
    title: 'Trang điểm',
    desc: 'Dưỡng da chuyên sâu & đánh nền mỏng tựa lụa.',
  },
  {
    step: '04',
    title: 'Hoàn thiện',
    desc: 'Tạo kiểu tóc, cân sáng & tặng bộ kit dặm phấn.',
  },
]

export const TESTIMONIALS = [
  {
    id: 't1',
    quote:
      'Lớp nền siêu mỏng nhẹ như làn da thật nhưng lên ảnh lại căng bóng sang trọng. Suốt 12 tiếng tiệc cưới vẫn bền đẹp hoàn hảo.',
    author: 'Nguyễn Khánh Linh',
    role: 'Cô dâu • Park Hyatt Saigon',
    service: 'Bridal VIP',
  },
  {
    id: 't2',
    quote:
      'Tiểu Mẫn giữ trọn nét tự nhiên của mình. Kiểu tóc búi thấp tối giản và tông mắt champagne khiến cả gia đình đều trầm trồ.',
    author: 'Trần Thảo Vy',
    role: 'Cô dâu • Gem Center',
    service: 'Bridal Couture',
  },
  {
    id: 't3',
    quote:
      'Chuyên nghiệp, đúng giờ và tinh tế. Từ cọ sạch sẽ đến mỹ phẩm high-end đều khiến mình hoàn toàn yên tâm.',
    author: 'Lê Hoàng Minh Thư',
    role: 'Giám đốc Sáng tạo',
    service: 'Signature Event',
  },
]
