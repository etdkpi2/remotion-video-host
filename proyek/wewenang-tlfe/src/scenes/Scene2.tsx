// Scene 2 (animasi kartun): hal lain saat memimpin tim. Leader menyapa, tim muncul. Diakhiri penanda Bab 1.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {C, FONT_JUDUL} from '../theme';
import {Teks} from '../components/Teks';
import {Kamera} from '../components/Kamera';
import {LatarKantor} from '../components/LatarKantor';
import {KarakterVektor} from '../components/KarakterVektor';
import {Awan, KartuBab, TeksKomik} from '../components/Tlfe';

const Content: React.FC = () => (
  <AbsoluteFill>
    <Kamera kunci={[{at: 0, x: 960, y: 560, skala: 1.0}, {at: 2.0, x: 900, y: 540, skala: 1.04}, {at: 5.6, x: 1010, y: 520, skala: 1.1}]}>
      <AbsoluteFill style={{filter: 'blur(5px)', transform: 'scale(1.06)'}}>
        <LatarKantor varian="ruang-kerja" />
      </AbsoluteFill>
      <KarakterVektor name="Anggota wanita" x={1200} y={930} tinggi={600} rambut="panjang" seragam="biasa" warna={{baju: '#12A39A', rambut: '#4A2C1E'}} bicara={false} seed="u" hadap="kiri" masuk={2.0} pose={[{at: 2.0, pose: 'melambai'}, {at: 3.8, pose: 'turun'}]} />
      <KarakterVektor name="Anggota sweater oranye" x={1460} y={930} tinggi={600} rambut="pendek" seragam="sweater" warna={{baju: '#C9612B', rambut: '#2B1E1A'}} bicara={false} seed="o" hadap="kiri" masuk={2.12} />
      <KarakterVektor name="Andi" x={1720} y={930} tinggi={600} rambut="pendek" seragam="sweater" bicara={false} seed="an" hadap="kiri" masuk={2.24} pose={[{at: 2.24, pose: 'setuju'}]} />
      <KarakterVektor name="Leader" x={470} y={930} tinggi={720} rambut="cepol" seragam="blazer" bicara={false} seed="l" hadap="kanan" masuk={-0.2} pose={[{at: 0, pose: 'melambai'}, {at: 2.0, pose: 'menunjuk'}, {at: 4.4, pose: 'menjelaskan'}]} />
    </Kamera>
    <TeksKomik name="Hal lain" teks="HAL LAIN YANG PERLU DIPERHATIKAN" x={70} y={40} ukuran={64} warna={C.kuning} lebar={1300} putar={-2} masuk={0.6} />
    <Awan x={1180} y={40} lebar={500} masuk={2.55} />
    <Teks name="Tulisan awan" teks={'WAKTU KITA\nMEMIMPIN TIM'} x={1305} y={95} lebar={400} ukuran={42} tebal={700} font={FONT_JUDUL} warna={C.biruTua} rata="center" masuk={2.7} animasi="pop" melayang />
    {/* Penanda Bab 1 (jeda bab) */}
    <KartuBab masuk={5.86} keluar={99} seed="bab1" />
    <Teks name="Label bab 1" teks="BAB 1" x={850} y={330} ukuran={48} tebal={700} font={FONT_JUDUL} warna={C.biruTua} latar={C.kuning} radius={40} padding={30} masuk={6.1} animasi="pop" />
    <TeksKomik name="Judul bab 1" teks={'WEWENANG\nSEORANG LEADER'} x={260} y={450} ukuran={118} font={FONT_JUDUL} warna={C.biru} garis={C.white} lebar={1400} rata="center" putar={0} selang={0.1} masuk={6.45} />
  </AbsoluteFill>
);

export const Scene2 = defineScene(1, Content);
