// Scene 5 (host, berubah hitam putih): sebelum ambil keputusan, apa yang perlu kita perhatikan? Jeda berpikir.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {C, FONT_SERIF} from '../theme';
import {Teks} from '../components/Teks';
import {Host} from '../components/Dokumenter';

const Content: React.FC = () => (
  <AbsoluteFill>
    <Host geser={-360} zoom={[1.0, 1.12]} abu={3.2} />
    <Teks name="Pengantar sebelum keputusan" teks="jadi, sebelum ambil keputusan," x={1120} y={340} lebar={740} ukuran={56} tebal={500} font={FONT_SERIF} miring warna={C.cream} masuk={0} animasi="pudar" />
    <Teks name="Apa yang perlu" teks="APA YANG PERLU" x={1120} y={500} lebar={740} ukuran={66} tebal={800} masuk={2.6} />
    <Teks name="Kita perhatikan" teks="KITA PERHATIKAN?" x={1110} y={595} lebar={760} ukuran={66} tebal={800} latar={C.red} radius={0} padding={22} masuk={2.8} />
  </AbsoluteFill>
);

export const Scene5 = defineScene(4, Content);
