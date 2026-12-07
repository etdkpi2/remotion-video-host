// Palet gaya "TLFE": terang, biru muda, biru tua, kuning, hijau; garis tepi gelap ala kartun.
export {WIDTH, HEIGHT, FPS} from './timing';
export {FONT_JUDUL, FONT_SUB, FONT_KOMIK} from './fonts';
export {ENABLE_LOGO, LOGO_FILE, ENABLE_VO, ENABLE_MUSIC, MUSIC_FILE, MUSIC_VOLUME} from './flags';

export const C = {
  bg: '#D6ECFA',
  bg2: '#BFE0F5',
  /** dipakai iris wipe */
  accent: '#FFC83D',
  white: '#FFFFFF',
  biru: '#1C6DB5',
  biruTua: '#0F4C8A',
  kuning: '#FFC83D',
  hijau: '#2E9E4F',
  merah: '#E5383B',
  garis: '#1E1E24',
  ink: '#1E1E24',
  krem: '#FFF6E5',
} as const;
