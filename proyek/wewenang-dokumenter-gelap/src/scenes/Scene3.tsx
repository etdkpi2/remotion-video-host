// Scene 3 (host): sebagai leader punya wewenang = bagian dari tanggung jawab.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {C, FONT_SERIF} from '../theme';
import {Teks} from '../components/Teks';
import {Host} from '../components/Dokumenter';

const Content: React.FC = () => (
  <AbsoluteFill>
    <Host geser={-360} zoom={[1.02, 1.08]} />
    <Teks name="Badge judul (bagian wewenang)" teks="KETIKA KITA PUNYA WEWENANG ATAS ORANG LAIN" x={60} y={60} lebar={900} ukuran={22} tebal={800} latar="rgba(14,14,14,0.88)" garisKiri={C.red} radius={0} padding={18} masuk={0.2} keluar={6.9} animasi="geser" />
    <Teks name="Pengantar sebagai leader" teks="sebagai *leader*," x={1120} y={280} lebar={740} ukuran={60} tebal={500} font={FONT_SERIF} miring warna={C.cream} masuk={0} animasi="pudar" />
    <Teks name="Punya wewenang" teks="PUNYA WEWENANG" x={1120} y={370} lebar={790} ukuran={64} tebal={800} masuk={1.9} />
    <Teks name="Ambil keputusan" teks="buat ambil keputusan" x={1124} y={462} lebar={740} ukuran={38} tebal={700} warna={C.cream} masuk={2.7} animasi="pudar" />
    <Teks name="Bagian dari" teks="= BAGIAN DARI" x={1120} y={560} lebar={740} ukuran={54} tebal={800} masuk={3.9} />
    <Teks name="Tanggung jawab" teks="TANGGUNG JAWAB KITA" x={1110} y={640} lebar={790} ukuran={54} tebal={800} warna={C.ink} latar={C.yellow} radius={0} padding={22} masuk={4.15} />
  </AbsoluteFill>
);

export const Scene3 = defineScene(2, Content);
