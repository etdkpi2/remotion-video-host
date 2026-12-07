// Scene 4: host (bukan berarti bisa semaunya), lalu panel gelap: keputusan berdampak ke orang lain.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {C, FONT_SERIF} from '../theme';
import {Teks} from '../components/Teks';
import {Host, KartuKertas, PanelGelap, RiakDampak} from '../components/Dokumenter';

const Content: React.FC = () => (
  <AbsoluteFill>
    <Host geser={-360} zoom={[1.03, 1.1]} />
    <Teks name="Pengantar punya wewenang" teks="punya wewenang..." x={1120} y={330} lebar={740} ukuran={60} tebal={500} font={FONT_SERIF} miring warna={C.cream} masuk={0} animasi="pudar" />
    <Teks name="Bukan berarti" teks="BUKAN BERARTI" x={1120} y={430} lebar={740} ukuran={68} tebal={800} masuk={2.1} />
    <Teks name="Bisa semaunya" teks="BISA SEMAUNYA" x={1110} y={525} lebar={760} ukuran={68} tebal={800} latar={C.red} radius={0} padding={22} masuk={3.5} />
    <PanelGelap masuk={5.1} tulisanSamar="DAMPAK KEPUTUSAN">
      <RiakDampak name="Riak dampak ke orang lain" x={960} y={470} jarak={300} masuk={5.4} riakDi={7.3} />
      <KartuKertas name="Kartu keputusan kita" x={790} y={395} lebar={340} tinggi={150} putar={-2} masuk={5.5} penjepit={false} />
      <Teks name="Tulisan keputusan kita" teks={'KEPUTUSAN\nKITA'} x={850} y={418} lebar={260} ukuran={40} tebal={900} warna="#1B1B1B" rata="center" putar={-2} masuk={5.7} animasi="pop" />
      <Teks name="Berdampak ke orang lain" teks="BERDAMPAK KE ORANG LAIN" x={560} y={850} lebar={800} ukuran={48} tebal={800} latar={C.red} radius={0} padding={20} masuk={5.75} animasi="pop" />
    </PanelGelap>
  </AbsoluteFill>
);

export const Scene4 = defineScene(3, Content);
