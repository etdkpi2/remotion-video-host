// Font dimuat dari Google Fonts lewat paket @remotion/google-fonts.
// FONT_SUB (Poppins SemiBold, normal + miring) dipakai subtitle dan TIDAK diganti.
// Gaya TLFE: Fredoka (judul bulat tebal), Bangers (teks komik).
import {loadFont as loadFredoka} from '@remotion/google-fonts/Fredoka';
import {loadFont as loadPoppins} from '@remotion/google-fonts/Poppins';
import {loadFont as loadBangers} from '@remotion/google-fonts/Bangers';

const fr = loadFredoka('normal', {weights: ['600', '700'], subsets: ['latin']});
const p = loadPoppins('normal', {weights: ['600', '800'], subsets: ['latin']});
loadPoppins('italic', {weights: ['600'], subsets: ['latin']});
const b = loadBangers('normal', {weights: ['400'], subsets: ['latin']});

export const FONT_JUDUL = fr.fontFamily;
export const FONT_SUB = p.fontFamily;
export const FONT_KOMIK = b.fontFamily;
