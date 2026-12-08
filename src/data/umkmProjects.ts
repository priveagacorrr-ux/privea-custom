import umkmLogoImg from '../assets/images/regenerated_image_1796742058666.png';
import umkmKemasanImg from '../assets/images/regenerated_image_1796742059290.png';
import umkmStikerImg from '../assets/images/regenerated_image_1796742057039.png';

export interface UmkmProjectProofItem {
  id: string;
  orderNumber: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
}

export const UMKM_PROJECT_PROOFS: UmkmProjectProofItem[] = [
  {
    id: 'umkm-projek-logo',
    orderNumber: '01',
    title: '1. Logo',
    subtitle: 'Identitas Brand & Kartu Cetak UMKM',
    image: umkmLogoImg,
    imageAlt:
      'Hasil cetak logo brand UMKM kopi dan cemilan di atas kertas katun bertekstur bersama hangtag kraft dan palet warna',
  },
  {
    id: 'umkm-projek-kemasan',
    orderNumber: '02',
    title: '2. Kemasan',
    subtitle: 'Dus Kraft, Pouch & Sleeve Produk UMKM',
    image: umkmKemasanImg,
    imageAlt:
      'Rangkaian kemasan dus kraft dan pouch standing produk makanan serta minuman UMKM dengan sleeve cetak penuh warna',
  },
  {
    id: 'umkm-projek-stiker',
    orderNumber: '03',
    title: '3. Stiker',
    subtitle: 'Stiker Vinyl Die-Cut & Segel Label UMKM',
    image: umkmStikerImg,
    imageAlt:
      'Koleksi stiker die-cut vinyl dan label segel kraft bulat untuk produk kerajinan dan kuliner UMKM lokal',
  },
];
