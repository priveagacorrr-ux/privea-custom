import galeryMugSublimasi from '../assets/images/galery_mug_sublimasi_1796183997318.jpg';
import galeryToteSablon from '../assets/images/umkm_tote_sablon_vertical_1796185836506.jpg';
import galeryPinAkrilik from '../assets/images/umkm_pin_akrilik_vertical_1796185838163.jpg';
import galeryQcPacking from '../assets/images/galery_qc_packing_1796183999318.jpg';
import galerySampleKit from '../assets/images/galery_sample_kit_1796183998802.jpg';
import galeryPosterEditorial from '../assets/images/galery_poster_editorial_1796184567548.jpg';
import galeryPosterKopi from '../assets/images/galery_poster_kopi_1796184568565.jpg';
import galeryPosterEvent from '../assets/images/galery_poster_event_1796184569748.jpg';

export type GalleryCategory = 'Poster' | 'Produk UMKM';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  image: string;
  imageAlt: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = ['Poster', 'Produk UMKM'];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'galery-poster-editorial',
    title: 'Poster Art Paper A3 Matte',
    category: 'Poster',
    image: galeryPosterEditorial,
    imageAlt: 'Tiga lembar poster cetak art paper A3 dengan desain geometris di atas meja batu travertine',
  },
  {
    id: 'galery-poster-menu',
    title: 'Poster Menu & Promo Art Carton',
    category: 'Poster',
    image: galeryPosterKopi,
    imageAlt: 'Koleksi poster menu dan flyer promosi cetak art carton 260 gsm laminasi matte dan glossy',
  },
  {
    id: 'galery-poster-event',
    title: 'Poster Event A2 Laminasi Glossy',
    category: 'Poster',
    image: galeryPosterEvent,
    imageAlt: 'Tumpukan dan gulungan poster event A2 hasil cetak studio percetakan',
  },
  {
    id: 'galery-mug-sublimasi',
    title: 'Mug Keramik & Two-Tone Sublimasi',
    category: 'Produk UMKM',
    image: galeryMugSublimasi,
    imageAlt: 'Jajaran mug keramik 11oz dan mug two-tone teal dengan cetakan sublimasi geometris',
  },
  {
    id: 'galery-tote-sablon',
    title: 'Sablon Tote Bag Blacu & Kanvas',
    category: 'Produk UMKM',
    image: galeryToteSablon,
    imageAlt: 'Tumpukan tote bag kanvas dan blacu dengan sablon emblem minimalis berwarna teal dan charcoal',
  },
  {
    id: 'galery-pin-akrilik',
    title: 'Pin Matte & Gantungan Akrilik UV',
    category: 'Produk UMKM',
    image: galeryPinAkrilik,
    imageAlt: 'Detail gantungan kunci akrilik laser cut 3mm dan pin peniti matte motif geometris',
  },
  {
    id: 'galery-sample-kit',
    title: 'Paket Merchandise Kit UMKM',
    category: 'Produk UMKM',
    image: galerySampleKit,
    imageAlt: 'Set merchandise berisi mug keramik, tote bag kanvas, pin matte, dan gantungan akrilik',
  },
  {
    id: 'galery-qc-packing',
    title: 'Quality Control & Kemasan Produk UMKM',
    category: 'Produk UMKM',
    image: galeryQcPacking,
    imageAlt: 'Meja quality control dan pengemasan mug custom serta tote bag ke dalam dus kraft',
  },
];
