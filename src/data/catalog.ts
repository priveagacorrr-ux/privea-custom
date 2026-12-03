import heroShowcaseImg from '../assets/images/privea_hero_showcase_1796181643006.jpg';
import pinGantunganImg from '../assets/images/privea_pin_gantungan_1796181643721.jpg';
import mugKeramikImg from '../assets/images/privea_mug_keramik_1796181646041.jpg';
import jasaDesainCetakImg from '../assets/images/regenerated_image_1796194028518.png';

export type ProductCategory = 'Merchandise & Souvenir' | 'Jasa Desain & Cetak';

export interface ProductItem {
  id: string;
  name: string;
  category: ProductCategory;
  minOrder?: string;
  leadTime?: string;
  startingPrice: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  materials: string[];
  sizes: string[];
  finishing: string[];
}

export interface ProductionStep {
  code: string;
  title: string;
  description: string;
  footerLabel: string;
}

export interface PrePressRule {
  number: string;
  title: string;
  description: string;
}

export const WHATSAPP_NUMBER_DISPLAY = '085199130645';
export const WHATSAPP_NUMBER_INTL = '6285199130645';
export const INSTAGRAM_HANDLE = '@priveacustom_';
export const CANVA_LINK_URL = 'https://canva.link/5ioz3ddkvck0ac3';
export const HERO_SHOWCASE_IMAGE = heroShowcaseImg;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER_INTL}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WHATSAPP_MESSAGE =
  'Halo percetakan-merchandise, saya ingin konsultasi pemesanan produk cetak & merchandise custom.';

export const PRODUCTS: ProductItem[] = [
  {
    id: 'pin-gantungan-kunci',
    name: 'Pin & Gantungan Kunci',
    category: 'Merchandise & Souvenir',
    minOrder: 'Min. 50 pcs',
    leadTime: '2 - 4 Hari Kerja',
    startingPrice: 'Mulai Rp 10.000 / pcs',
    summary:
      'Souvenir event, komunitas, dan kampanye brand dengan cetakan warna tajam, laminasi pelindung, dan potongan laser akrilik.',
    description:
      'Pilihan pin peniti standar industri hingga gantungan kunci multifungsi dan akrilik UV 3mm dengan potongan laser presisi untuk hasil tepi bening tanpa gerigi.',
    image: pinGantunganImg,
    imageAlt: 'Pin peniti matte dan glossy bersama gantungan kunci akrilik laser cut 3mm motif geometris teal dan kuning',
    materials: [
      'Pin Peniti Plastik ABS',
      'Gantungan Kunci Pembuka Botol',
      'Gantungan Kunci 2 Sisi Cermin',
      'Akrilik Custom Laser Cut 3mm',
    ],
    sizes: [
      'Bulat 44 mm',
      '58 mm',
      '75 mm',
      'Akrilik Shape Cut 5x5 cm',
    ],
    finishing: [
      'Laminasi Glossy',
      'Doff Halus',
      'Hologram Rainbow',
      'Glitter',
    ],
  },
  {
    id: 'mug-custom-keramik',
    name: 'Mug Custom Keramik',
    category: 'Merchandise & Souvenir',
    minOrder: 'Min. 24 pcs',
    leadTime: '3 - 5 Hari Kerja',
    startingPrice: 'Mulai Rp 50.000 / pcs',
    summary:
      'Mug keramik SNI dan enamel vintage dengan tinta sublimasi tahan cuci yang ideal untuk corporate gift dan merchandise.',
    description:
      'Setiap mug dilapisi coating premium sebelum proses transfer panas bertekanan konstan sehingga warna logo solid, rata, dan tahan lama untuk penggunaan harian.',
    image: mugKeramikImg,
    imageAlt: 'Mug keramik putih SNI, mug two-tone teal, mug enamel vintage, dan dus kraft window bertali',
    materials: [
      'Mug Keramik Putih Polos SNI 11oz',
      'Mug Two-Tone',
      'Mug Bunglon Magic (Heat Sensitive)',
      'Mug Enamel Seng Vintage 350ml',
    ],
    sizes: [
      'Standar 11 oz',
      'Mini Espresso 6 oz',
      'Enamel Vintage 350 ml',
    ],
    finishing: [
      'Dus Putih Satuan Free',
      'Dus Kraft Window + Tali',
      'Extra Bubble Wrap',
    ],
  },
  {
    id: 'jasa-desain-dan-cetak',
    name: 'Jasa Desain & Cetak',
    category: 'Jasa Desain & Cetak',
    startingPrice: 'Mulai Rp 10.000',
    summary:
      'Layanan pembuatan desain grafis promosi, poster, brosur, hingga cetak siap pakai dengan kalibrasi warna standar percetakan.',
    description:
      'Mencakup perancangan desain visual dari nol maupun layout ulang siap cetak (pre-press) untuk kebutuhan poster, banner, menu UMKM, label kemasan, hingga cetak art paper & art carton presisi.',
    image: jasaDesainCetakImg,
    imageAlt:
      'Meja studio desain grafis dan percetakan dengan proof art carton, katalog warna, dan poster promosi',
    materials: [
      'Desain Digital (File Siap Cetak PDF/AI/PNG)',
      'Art Paper 150 gsm',
      'Art Carton 260 gsm',
      'Stiker Vinyl / Chromo A3+',
    ],
    sizes: [
      'A4 (21 x 29.7 cm)',
      'A3+ (32 x 48 cm)',
      'Poster A2 (42 x 59.4 cm)',
      'Custom Ukuran Media',
    ],
    finishing: [
      'Revisi Desain 2-3x',
      'Laminasi Doff / Glossy',
      'Cutting Presisi / Die-Cut',
      'File Master High-Res 300 DPI',
    ],
  },
];

export const PRODUCTION_STEPS: ProductionStep[] = [
  {
    code: '01. TAHAP',
    title: 'Konsultasi & Penyerahan Desain',
    description:
      'Cek resolusi, proporsi, bleed gratis via PDF/AI/Canva sebelum file masuk ke antrean plat cetak.',
    footerLabel: 'Jaminan Standar percetakan-merchandise',
  },
  {
    code: '02. TAHAP',
    title: 'Digital Proofing & ACC Sampel',
    description:
      'Lembar proof resolusi tinggi / dummy fisik dikirimkan untuk verifikasi warna, tata letak, dan lipatan.',
    footerLabel: 'Jaminan Standar percetakan-merchandise',
  },
  {
    code: '03. TAHAP',
    title: 'Proses Cetak & Finishing Presisi',
    description:
      'Dikerjakan dengan mesin offset komersial 4 warna, UV printing sublimasi, die-cut, laminasi, hingga foil emas.',
    footerLabel: 'Jaminan Standar percetakan-merchandise',
  },
];

export const PRE_PRESS_RULES: PrePressRule[] = [
  {
    number: '01',
    title: 'Format Warna CMYK (Bukan RGB)',
    description:
      'Atur dokumen desain ke profil warna CMYK sejak awal agar hasil cetak mendekati tampilan proof dan terhindar dari pergeseran warna neon.',
  },
  {
    number: '02',
    title: 'Resolusi Minimal 300 DPI',
    description:
      'Pastikan seluruh foto, ilustrasi bitmap, dan tekstur memiliki kepadatan minimal 300 DPI pada skala cetak 1:1 agar hasil tetap tajam.',
  },
  {
    number: '03',
    title: 'Tambahkan Bleed Potong 2 - 3 mm',
    description:
      'Perpanjang warna latar atau grafis yang menyentuh tepi sejauh 2–3 mm melewati garis potong untuk mencegah celah putih saat pemotongan.',
  },
  {
    number: '04',
    title: 'Batas Aman Teks (Safe Margin 4-5 mm)',
    description:
      'Jaga jarak aman teks, logo, dan informasi penting minimal 4–5 mm ke bagian dalam dari garis trim atau garis lipatan.',
  },
  {
    number: '05',
    title: 'Semua Font Wajib di-Outline (Create Outlines)',
    description:
      'Konversikan seluruh elemen teks menjadi kurva vektor (Create Outlines / Convert to Curves) agar tipografi tidak berubah saat file dibuka.',
  },
];
