import heroShowcaseImg from '../assets/images/privea_hero_showcase_1796181643006.jpg';
import pinGantunganImg from '../assets/images/privea_pin_gantungan_1796181643721.jpg';
import mugKeramikImg from '../assets/images/privea_mug_keramik_1796181646041.jpg';
import goodieToteImg from '../assets/images/regenerated_image_1796182611037.png';

export type ProductCategory = 'Merchandise & Souvenir';

export interface ProductItem {
  id: string;
  name: string;
  category: ProductCategory;
  minOrder: string;
  leadTime: string;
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
    startingPrice: 'Mulai Rp 2.800 / pcs',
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
    id: 'goodie-bag-tote-bag',
    name: 'Goodie Bag & Tote Bag',
    category: 'Merchandise & Souvenir',
    minOrder: 'Min. 50 pcs',
    leadTime: '4 - 7 Hari Kerja',
    startingPrice: 'Mulai Rp 6.500 / pcs',
    summary:
      'Tas promosi ramah lingkungan berbahan spunbond, blacu, hingga kanvas twill tebal dengan sablon presisi atau DTF full-color.',
    description:
      'Dijahit dengan standar beban harian dan teknik sablon maupun cetak digital tekstil berkekuatan tinggi agar logo brand tetap awet dipakai berulang kali.',
    image: goodieToteImg,
    imageAlt: 'Goodie bag spunbond teal, tote bag blacu katun natural, dan tote bag kanvas twill dengan sablon emblem',
    materials: [
      'Spunbond Eco 75 gsm',
      'Blacu Katun Natural',
      'Kanvas Twill Tebal Premium',
      'Spunbond Jahit Tali Box',
    ],
    sizes: [
      'Small (20x25x8 cm)',
      'Medium (25x35x10 cm)',
      'Large (30x40x10 cm)',
      'Tote Bag Flat Kanvas (35x40 cm)',
    ],
    finishing: [
      'Sablon Rubber 1 Warna',
      'Sablon 2-3 Warna',
      'Digital Print DTF Full Color',
      'Tambah Perekat Velcro/Resleting',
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
  {
    code: '04. TAHAP',
    title: 'Quality Control & Pengiriman',
    description:
      'Sortir QC manual per unit, shrink wrap kedap air, dan pengemasan master box bergaransi hingga tujuan.',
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
