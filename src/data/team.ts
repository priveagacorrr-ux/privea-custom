import anggotaDesain from '../assets/images/anggota_kelompok_desain_1796266299034.jpg';
import anggotaProduksi from '../assets/images/anggota_kelompok_produksi_1796266300013.jpg';
import anggotaPrepress from '../assets/images/anggota_kelompok_prepress_1796266300110.jpg';
import anggotaQc from '../assets/images/anggota_kelompok_qc_1796266300526.jpg';

export interface TeamMemberPhoto {
  id: string;
  label: string;
  image: string;
  imageAlt: string;
}

export const TEAM_MEMBER_PHOTOS: TeamMemberPhoto[] = [
  {
    id: 'anggota-1',
    label: 'Anggota Kelompok 01',
    image: anggotaDesain,
    imageAlt: 'Foto anggota kelompok pertama di studio desain dengan palet warna',
  },
  {
    id: 'anggota-2',
    label: 'Anggota Kelompok 02',
    image: anggotaProduksi,
    imageAlt: 'Foto anggota kelompok kedua bersama sampel mug keramik dan lembar proof cetak',
  },
  {
    id: 'anggota-3',
    label: 'Anggota Kelompok 03',
    image: anggotaPrepress,
    imageAlt: 'Foto anggota kelompok ketiga di meja pre-press dengan tabung proof poster',
  },
  {
    id: 'anggota-4',
    label: 'Anggota Kelompok 04',
    image: anggotaQc,
    imageAlt: 'Foto anggota kelompok keempat memegang sampel tote bag kanvas di workshop',
  },
];
