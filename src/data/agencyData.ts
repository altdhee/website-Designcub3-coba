export type ServiceCategory =
  | 'graphic-design'
  | 'website-development'
  | 'social-media';

export interface AgencyMetric {
  value: string;
  label: string;
}

export interface ServiceItem {
  id: ServiceCategory;
  title: string;
  description: string;
  disciplines: string;
  iconName: 'palette' | 'code' | 'campaign';
}

export interface PortfolioItem {
  id: string;
  category: ServiceCategory;
  categoryLabel: string;
  title: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  client: string;
  year: string;
  timeline: string;
  metricValue: string;
  metricLabel: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  storyId: string;
}

export interface SuccessStory {
  id: string;
  portfolioId: string;
  metricValue: string;
  metricLabel: string;
  title: string;
  quote: string;
  authorName: string;
  authorInitials: string;
  authorRole: string;
}

export const HERO_KEYVISUAL = {
  src: '/src/assets/images/hero_3d_cubes_team_1797578122419.jpg',
  alt: 'Keyvisual 3D Designcub3 menampilkan kubus Graphic Design, Website, dan Social Media bersama tim karakter kreatif',
};

export const SERVICES_KEYVISUAL = {
  src: '/src/assets/images/services_isometric_studio_1797578121165.jpg',
  alt: 'Ilustrasi isometrik 3D studio Designcub3 yang menampilkan divisi Graphic Design, Social Media, dan Website Development',
};

export const AGENCY_METRICS: AgencyMetric[] = [
  { value: '45+', label: 'Klien Aktif' },
  { value: '120+', label: 'Proyek Selesai' },
  { value: '98%', label: 'Retensi Klien' },
];

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    description:
      'Perancangan identitas visual, sistem merek, desain kemasan, hingga materi kampanye cetak dan digital yang ikonik.',
    disciplines: 'BRANDING · PACKAGING',
    iconName: 'palette',
  },
  {
    id: 'website-development',
    title: 'Website Development',
    description:
      'Pengembangan website profil perusahaan, landing page konversi tinggi, dan aplikasi web modern yang cepat serta responsif.',
    disciplines: 'UI/UX · FULL-STACK',
    iconName: 'code',
  },
  {
    id: 'social-media',
    title: 'Social Media Management',
    description:
      'Strategi konten editorial, produksi visual feed & reels, serta pengelolaan komunitas untuk pertumbuhan audiens organik.',
    disciplines: 'CONTENT · GROWTH',
    iconName: 'campaign',
  },
];

export const PORTFOLIO_FILTERS: Array<{
  id: 'all' | ServiceCategory;
  label: string;
}> = [
  { id: 'all', label: 'Semua Karya' },
  { id: 'graphic-design', label: 'Graphic Design' },
  { id: 'website-development', label: 'Website Development' },
  { id: 'social-media', label: 'Social Media Management' },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'aetheris-botanicals',
    category: 'graphic-design',
    categoryLabel: 'Graphic Design',
    title: 'Aetheris Botanicals Identity',
    summary:
      'Sistem identitas visual menyeluruh, tipografi editorial, dan desain kemasan ritel premium.',
    imageSrc: '/src/assets/images/portfolio_graphic_design_1797575601275.jpg',
    imageAlt:
      'Identitas merek dan desain kemasan minimalis Aetheris Botanicals bernuansa putih dan biru navy',
    client: 'Aetheris Botanicals',
    year: '2026',
    timeline: '8 Minggu',
    metricValue: '+148%',
    metricLabel: 'Penjualan Ritel Kuartal Pertama',
    challenge:
      'Aetheris Botanicals membutuhkan identitas merek baru yang mampu menonjol di rak ritel kecantikan modern tanpa kehilangan nuansa botani yang autentik dan terpercaya.',
    solution:
      'Designcub3 merancang sistem logo geometris, palet warna putih-gading dan biru navy khas, struktur kemasan taktil bertekstur matte, serta panduan merek komprehensif untuk ekspansi ritel.',
    deliverables: [
      'Brand Strategy & Positioning',
      'Logo & Visual System',
      'Retail Packaging Design (12 SKU)',
      'Brand Guidelines Book',
    ],
    storyId: 'story-aetheris',
  },
  {
    id: 'veloce-fintech',
    category: 'website-development',
    categoryLabel: 'Website Development',
    title: 'Veloce Fintech Web Platform',
    summary:
      'Arsitektur website korporat dan portal produk dengan performa tinggi serta alur konversi teruji.',
    imageSrc: '/src/assets/images/portfolio_web_dev_1797575602590.jpg',
    imageAlt:
      'Tampilan website dan portal aplikasi perusahaan Veloce Fintech pada layar laptop modern',
    client: 'Veloce Financial Technologies',
    year: '2026',
    timeline: '10 Minggu',
    metricValue: '+64%',
    metricLabel: 'Peningkatan Konversi Web',
    challenge:
      'Platform web lama Veloce memiliki waktu muat lambat dan struktur informasi produk yang membingungkan calon nasabah bisnis saat proses registrasi.',
    solution:
      'Kami membangun ulang arsitektur informasi, mendesain antarmuka kalkulator produk interaktif, dan mengimplementasikan frontend modern yang memangkas waktu muat hingga 2,4 kali lebih cepat.',
    deliverables: [
      'UX Research & Information Architecture',
      'Design System & UI Prototyping',
      'Full-Stack Web Implementation',
      'Conversion Analytics Integration',
    ],
    storyId: 'story-veloce',
  },
  {
    id: 'kala-roasters',
    category: 'social-media',
    categoryLabel: 'Social Media Management',
    title: 'Kala Roasters Digital Campaign',
    summary:
      'Produksi konten visual terkurasi, kalender editorial, dan aktivasi audiens Instagram harian.',
    imageSrc: '/src/assets/images/portfolio_social_media_1797575601686.jpg',
    imageAlt:
      'Kampanye konten media sosial Kala Coffee Roasters dengan estetika biru navy dan putih bersih',
    client: 'Kala Coffee Roasters',
    year: '2026',
    timeline: 'Program 90 Hari',
    metricValue: '+310%',
    metricLabel: 'Pertumbuhan Jangkauan Organik',
    challenge:
      'Kala Coffee Roasters memiliki kualitas biji kopi spesialti unggulan, namun belum memiliki narasi visual media sosial yang konsisten untuk menjangkau penikmat kopi urban.',
    solution:
      'Tim konten kami menyusun pilar editorial mingguan, sesi fotografi produk bergaya arsitektural, produksi reels edukasi seduh manual, serta manajemen interaksi komunitas harian.',
    deliverables: [
      '90-Day Editorial Content Strategy',
      'Studio Product Photography & Reels',
      'Instagram Feed Visual Direction',
      'Monthly Growth & Engagement Reporting',
    ],
    storyId: 'story-kala',
  },
];

export const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: 'story-aetheris',
    portfolioId: 'aetheris-botanicals',
    metricValue: '+148%',
    metricLabel: 'PENJUALAN RITEL',
    title: 'Rebranding Aetheris Botanicals',
    quote:
      '“Identitas visual dan kemasan baru dari Designcub3 langsung mengangkat posisi brand kami di gerai ritel modern dalam kuartal pertama.”',
    authorName: 'Nadia Kusuma',
    authorInitials: 'NK',
    authorRole: 'Brand Director, Aetheris',
  },
  {
    id: 'story-veloce',
    portfolioId: 'veloce-fintech',
    metricValue: '+64%',
    metricLabel: 'KONVERSI WEB',
    title: 'Transformasi Web Veloce Fintech',
    quote:
      '“Website baru kami kini 2,4 kali lebih cepat dengan alur onboarding yang jauh lebih jelas, mendorong lonjakan registrasi pengguna baru.”',
    authorName: 'Raka Pratama',
    authorInitials: 'RP',
    authorRole: 'VP of Product, Veloce',
  },
  {
    id: 'story-kala',
    portfolioId: 'kala-roasters',
    metricValue: '+310%',
    metricLabel: 'JANGKAUAN ORGANIK',
    title: 'Pertumbuhan Sosial Kala Roasters',
    quote:
      '“Dalam 90 hari, strategi konten dan manajemen Instagram dari Designcub3 mengubah akun kami menjadi kanal penjualan utama.”',
    authorName: 'Dimas Wijaya',
    authorInitials: 'DW',
    authorRole: 'Founder, Kala Coffee Roasters',
  },
];
