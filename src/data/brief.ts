export interface BriefSection {
  heading: string;
  items: string[];
}

export interface BriefDocument {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  formatLabel: string;
  summary: string;
  highlights: string[];
  sections: BriefSection[];
}

export const BRIEF_DOCUMENTS: BriefDocument[] = [
  {
    id: 'brief-poster',
    code: 'DOC-01',
    title: 'Brief Poster',
    subtitle: 'Panduan Perancangan Desain Poster Promosi & Event',
    formatLabel: 'Media Cetak A3+ / A2',
    summary:
      'Dokumen acuan untuk penyusunan desain poster acara, promosi produk, maupun informasi toko agar pesan utama terbaca jelas dari jarak pandang.',
    highlights: [
      'Ukuran A3+ (32 x 48 cm) atau A2 (42 x 59,4 cm)',
      'Profil warna CMYK & resolusi minimal 300 DPI',
      'Margin aman 5 mm serta bleed potong 3 mm',
    ],
    sections: [
      {
        heading: '1. Tujuan & Target Audiens',
        items: [
          'Menyampaikan informasi event, promo produk, atau pengumuman brand secara ringkas dan menarik perhatian dalam 3 detik pertama.',
          'Ditujukan untuk pengunjung toko, peserta acara kampus/komunitas, maupun pelanggan retail di area display.',
        ],
      },
      {
        heading: '2. Konten Wajib di Dalam Poster',
        items: [
          'Judul utama (Headline) singkat maksimal 5–7 kata dengan kontras tinggi.',
          'Subjudul / keterangan promo, tanggal, waktu, dan lokasi pelaksanaan.',
          'Logo brand resolusi tinggi, kontak resmi (WhatsApp / Instagram), serta QR Code bila diperlukan.',
        ],
      },
      {
        heading: '3. Spesifikasi Teknis Cetak',
        items: [
          'Ukuran bidang cetak: A4, A3+ (32 x 48 cm), atau Poster A2 (42 x 59,4 cm).',
          'Mode warna: CMYK 300 DPI dengan tambahan bleed 3 mm di setiap sisi dan teks wajib di-outline.',
          'Rekomendasi bahan: Art Paper 150 gsm atau Art Carton 260 gsm dengan laminasi Doff / Glossy.',
        ],
      },
    ],
  },
  {
    id: 'brief-iklan',
    code: 'DOC-02',
    title: 'Brief Iklan',
    subtitle: 'Dokumen Konsep Kampanye Iklan Promosi & Produk',
    formatLabel: 'Materi Promosi Multi-Media',
    summary:
      'Kerangka kerja pembuatan materi iklan produk atau layanan agar memiliki pesan penjualan yang kuat, konsisten secara visual, dan siap cetak maupun publikasi.',
    highlights: [
      'Fokus proposisi nilai utama & ajakan bertindak (CTA)',
      'Konsistensi palet warna & identitas brand',
      'Tersedia format vertikal (9:16) & banner cetak',
    ],
    sections: [
      {
        heading: '1. Tujuan Kampanye Iklan',
        items: [
          'Meningkatkan kesadaran produk unggulan serta mendorong calon pembeli menghubungi WhatsApp pemesanan secara langsung.',
          'Menonjolkan keunggulan produk: kualitas cetak presisi, bahan pilihan, dan konsultasi file siap cetak gratis.',
        ],
      },
      {
        heading: '2. Struktur Pesan & Call-to-Action',
        items: [
          'Hook pembuka: masalah atau kebutuhan pelanggan yang langsung terjawab oleh produk.',
          'Poin manfaat singkat (harga mulai, opsi custom, dan pilihan bahan).',
          'Ajakan bertindak (CTA) jelas menuju WhatsApp resmi atau katalog studio.',
        ],
      },
      {
        heading: '3. Ketentuan Visual & Format Pengiriman',
        items: [
          'Menggunakan foto produk asli studio dengan pencahayaan bersih dan komposisi fokus pada detail.',
          'Ukuran adaptif: Square 1:1 (1080x1080 px), Story/Reels 9:16 (1080x1920 px), serta versi cetak X-Banner/Flyer.',
          'Sertakan file master PDF/PNG beresolusi tinggi beserta font yang sudah dikonversi.',
        ],
      },
    ],
  },
  {
    id: 'brief-stiker',
    code: 'DOC-03',
    title: 'Brief Stiker',
    subtitle: 'Spesifikasi Desain Stiker Label Kemasan & Die-Cut',
    formatLabel: 'Vinyl / Chromo Cutting',
    summary:
      'Standar pembuatan desain stiker kemasan makanan, minuman, botol, maupun merchandise cutting agar potongan presisi dan daya rekat tahan lama.',
    highlights: [
      'Garis potong (cutline / die-cut) terpisah di layer khusus',
      'Pilihan bahan Vinyl tahan air atau Chromo ekonomis',
      'Jarak aman elemen desain 2–3 mm dari garis potong',
    ],
    sections: [
      {
        heading: '1. Kebutuhan & Penempatan Stiker',
        items: [
          'Digunakan sebagai segel dus kemasan, label botol/cup minuman, maupun stiker souvenir brand.',
          'Pastikan ukuran stiker sudah diukur sesuai bidang tempel kemasan (misal bulat 4 cm, 5 cm, atau custom bentuk).',
        ],
      },
      {
        heading: '2. Ketentuan Desain & Garis Cutting',
        items: [
          'Pisahkan layer desain dan layer garis potong (Kiss-Cut atau Die-Cut) menggunakan warna spot solid 0.5 pt.',
          'Hindari menempatkan teks kecil (< 6 pt) terlalu dekat dengan tepi potong; jaga safe margin minimal 2–3 mm.',
          'Tambahkan bleed warna latar minimal 2 mm melewati garis potong.',
        ],
      },
      {
        heading: '3. Pilihan Bahan & Laminasi',
        items: [
          'Stiker Chromo: cocok untuk kemasan dus kering dan label produk ekonomis.',
          'Stiker Vinyl Putih / Transparan: tahan air, tidak mudah robek, ideal untuk botol dingin dan penggunaan luar ruang.',
          'Opsi finishing: Laminasi Doff / Glossy agar tinta tahan gores dan warna tetap solid.',
        ],
      },
    ],
  },
];

export function formatBriefAsText(doc: BriefDocument): string {
  const lines: string[] = [
    `${doc.code} - ${doc.title.toUpperCase()}`,
    doc.subtitle,
    `Format: ${doc.formatLabel}`,
    '',
    doc.summary,
    '',
  ];

  for (const section of doc.sections) {
    lines.push(section.heading);
    for (const item of section.items) {
      lines.push(`- ${item}`);
    }
    lines.push('');
  }

  return lines.join('\n').trim();
}
