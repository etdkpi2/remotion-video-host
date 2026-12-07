// Scene 1 (host): boleh marah, tapi emosi berlebihan bikin keputusan berantakan.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {C, FONT_SERIF} from '../theme';
import {Teks} from '../components/Teks';
import {Host, KertasBerserakan} from '../components/Dokumenter';

const Content: React.FC = () => (
  <AbsoluteFill>
    <Host geser={-360} zoom={[1.04, 1.1]} />
    <Teks name="Badge judul (pembuka)" teks="KETIKA KITA PUNYA WEWENANG ATAS ORANG LAIN" x={60} y={60} lebar={900} ukuran={22} tebal={800} latar="rgba(14,14,14,0.88)" garisKiri={C.red} radius={0} padding={18} masuk={0.1} keluar={6.6} animasi="geser" />
    <Teks name="Pengantar boleh marah" teks="kita boleh marah," x={1120} y={250} lebar={740} ukuran={60} tebal={500} font={FONT_SERIF} miring warna={C.cream} masuk={0.1} keluar={4.75} animasi="pudar" />
    <Teks name="Tapi jangan sampai" teks="TAPI JANGAN SAMPAI" x={1120} y={340} lebar={740} ukuran={62} tebal={800} masuk={1.45} keluar={4.75} />
    <Teks name="Emosi berlebihan" teks="EMOSI BERLEBIHAN" x={1110} y={430} lebar={760} ukuran={62} tebal={800} latar={C.red} radius={0} padding={22} masuk={3.1} />
    <Teks name="Keputusan berantakan" teks="KEPUTUSAN BERANTAKAN" x={1120} y={560} lebar={740} ukuran={44} tebal={800} warna={C.yellow} masuk={4.3} />
    <KertasBerserakan name="Kertas keputusan berserakan" x={1480} y={790} masuk={4.6} pecahDi={6.6} />
  </AbsoluteFill>
);

export const Scene1 = defineScene(0, Content);
