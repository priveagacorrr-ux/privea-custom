import buktiLogoImg from '../assets/images/bukti_logo_studio_1796740390740.jpg';
import buktiKemasanImg from '../assets/images/bukti_kemasan_studio_1796740390368.jpg';
import buktiStikerImg from '../assets/images/bukti_stiker_studio_1796740392351.jpg';
import type { ProofCategory } from '../utils/proofStorage';

export interface DefaultProofPhoto {
  id: string;
  category: ProofCategory;
  title: string;
  image: string;
  imageAlt: string;
  downloadName: string;
}

export const DEFAULT_PROOF_PHOTOS: Record<ProofCategory, DefaultProofPhoto> = {
  logo: {
    id: 'default-proof-logo',
    category: 'logo',
    title: 'Logo',
    image: buktiLogoImg,
    imageAlt: 'Contoh bukti cetak desain logo di atas kertas bertekstur bersama palet warna studio',
    downloadName: 'bukti-logo-studio.jpg',
  },
  kemasan: {
    id: 'default-proof-kemasan',
    category: 'kemasan',
    title: 'Kemasan',
    image: buktiKemasanImg,
    imageAlt: 'Contoh bukti cetak kemasan dus produk custom putih dan kraft dengan sleeve geometris',
    downloadName: 'bukti-kemasan-studio.jpg',
  },
  stiker: {
    id: 'default-proof-stiker',
    category: 'stiker',
    title: 'Stiker',
    image: buktiStikerImg,
    imageAlt: 'Contoh bukti cetak stiker vinyl die-cut bulat dan persegi dengan laminasi studio',
    downloadName: 'bukti-stiker-studio.jpg',
  },
};
