// Scene 5 (host, teks di kiri): sebelum ambil keputusan, apa yang perlu diperhatikan? Dibekukan jadi foto, lalu penanda Bab 2.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {C, FONT_JUDUL} from '../theme';
import {Teks} from '../components/Teks';
import {Host} from '../components/Host';
import {FotoBeku, KartuBab, TeksKomik} from '../components/Tlfe';

const Content: React.FC = () => (
  <AbsoluteFill>
    <FotoBeku di={4.95} putar={-5} skala={0.62} geserX={300}>
      <Host bingkai={[{at: 0, x: 300}]} hanyut={0.05} />
    </FotoBeku>
    <TeksKomik name="Sebelum ambil keputusan" teks={'JADI, SEBELUM\nAMBIL KEPUTUSAN,'} x={100} y={190} ukuran={72} warna={C.white} garis={C.biruTua} lebar={820} masuk={0.1} />
    <TeksKomik name="Apa yang perlu" teks={'APA YANG PERLU\nKITA PERHATIKAN?'} x={100} y={430} ukuran={104} warna={C.kuning} lebar={860} putar={-5} masuk={2.5} />
    {/* Penanda Bab 2 (jeda bab) */}
    <KartuBab masuk={5.74} keluar={99} seed="bab2" />
    <Teks name="Label bab 2" teks="BAB 2" x={850} y={330} ukuran={48} tebal={700} font={FONT_JUDUL} warna={C.biruTua} latar={C.kuning} radius={40} padding={30} masuk={6.1} animasi="pop" />
    <TeksKomik name="Judul bab 2" teks={'COBA LIHAT\nSITUASI INI'} x={260} y={450} ukuran={124} font={FONT_JUDUL} warna={C.biru} garis={C.white} lebar={1400} rata="center" putar={0} selang={0.1} masuk={6.3} />
  </AbsoluteFill>
);

export const Scene5 = defineScene(4, Content);
