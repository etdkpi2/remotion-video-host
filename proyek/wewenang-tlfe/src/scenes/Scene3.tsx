// Scene 3 (host, teks di kiri): sebagai leader punya wewenang = bagian dari tanggung jawab. Dibuka sobekan bab.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {C, FONT_JUDUL} from '../theme';
import {Teks} from '../components/Teks';
import {Host} from '../components/Host';
import {KartuBab, TeksKomik} from '../components/Tlfe';

const Content: React.FC = () => (
  <AbsoluteFill>
    <Host bingkai={[{at: 0, x: 300}]} hanyut={0.04} />
    <TeksKomik name="Sebagai leader" teks="SEBAGAI LEADER," x={110} y={230} ukuran={84} warna={C.kuning} lebar={800} masuk={0.0} keluar={7.4} />
    <TeksKomik name="Punya wewenang" teks="PUNYA WEWENANG" x={110} y={340} ukuran={104} warna={C.hijau} garis={C.white} lebar={860} putar={-3} masuk={1.6} keluar={7.4} />
    <Teks name="Ambil keputusan" teks="buat ambil keputusan" x={130} y={470} ukuran={40} tebal={800} warna={C.white} latar="rgba(15,76,138,0.85)" radius={30} padding={26} masuk={2.4} keluar={7.4} animasi="pop" />
    <TeksKomik name="Tanggung jawab" teks={'= BAGIAN DARI\nTANGGUNG JAWAB KITA'} x={110} y={590} ukuran={76} warna={C.white} garis={C.biruTua} lebar={900} putar={-3} masuk={3.9} keluar={7.4} />
    {/* sobekan Bab 1 keluar */}
    <KartuBab masuk={-3} keluar={-0.45} seed="bab1" />
    <Teks name="Label bab 1" teks="BAB 1" x={850} y={330} ukuran={48} tebal={700} font={FONT_JUDUL} warna={C.biruTua} latar={C.kuning} radius={40} padding={30} masuk={-3} keluar={-0.6} animasi="pudar" />
    <TeksKomik name="Judul bab 1" teks={'WEWENANG\nSEORANG LEADER'} x={260} y={450} ukuran={118} font={FONT_JUDUL} warna={C.biru} garis={C.white} lebar={1400} rata="center" putar={0} masuk={-3} keluar={-0.6} />
  </AbsoluteFill>
);

export const Scene3 = defineScene(2, Content);
