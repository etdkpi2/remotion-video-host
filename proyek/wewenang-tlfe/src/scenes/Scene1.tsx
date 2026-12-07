// Scene 1 (host, teks di kanan): boleh marah, tapi emosi berlebihan bikin keputusan berantakan. Punch-in di "emosi".
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {C} from '../theme';
import {Teks} from '../components/Teks';
import {Host} from '../components/Host';
import {LedakanKomik, TeksKomik} from '../components/Tlfe';

const Content: React.FC = () => (
  <AbsoluteFill>
    <Host bingkai={[{at: 0, x: -260}, {at: 3.95, x: -120, skala: 1.45, lama: 0.4}, {at: 5.3, x: -260, skala: 1, lama: 0.7}]} />
    <Teks name="Badge judul" teks="KETIKA KITA PUNYA WEWENANG ATAS ORANG LAIN" x={60} y={60} ukuran={22} tebal={700} warna={C.white} latar={C.biruTua} garisKiri={C.kuning} radius={8} padding={18} masuk={0.15} keluar={5.2} animasi="geser" />
    <TeksKomik name="Kita boleh marah" teks="KITA BOLEH MARAH," x={1080} y={250} ukuran={88} warna={C.kuning} lebar={800} masuk={0.85} keluar={3.95} />
    <TeksKomik name="Tapi jangan sampai" teks="TAPI JANGAN SAMPAI..." x={1090} y={370} ukuran={76} warna={C.white} lebar={800} masuk={2.25} keluar={3.95} />
    <LedakanKomik name="Ledakan emosi" x={1020} y={250} lebar={820} tinggi={380} masuk={4.05} keluar={7.9} />
    <TeksKomik name="Emosi berlebihan" teks={'EMOSI\nBERLEBIHAN!'} x={1090} y={300} ukuran={110} warna={C.kuning} lebar={760} rata="center" putar={-5} masuk={4.1} keluar={7.9} />
    <TeksKomik name="Keputusan berantakan" teks="KEPUTUSAN JADI BERANTAKAN" x={1060} y={690} ukuran={62} warna={C.white} garis={C.biruTua} lebar={820} putar={-3} masuk={5.0} keluar={7.95} />
  </AbsoluteFill>
);

export const Scene1 = defineScene(0, Content);
