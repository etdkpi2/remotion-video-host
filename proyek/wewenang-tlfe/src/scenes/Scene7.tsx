// Scene 7 (animasi kartun): tim kurang orang, kerjaan tetap jalan, lalu pengenalan Andi yang cuti besok.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene, useT} from '../sceneTime';
import {C, FONT_JUDUL} from '../theme';
import {Teks} from '../components/Teks';
import {Kamera, type TitikKamera} from '../components/Kamera';
import {LatarKantor} from '../components/LatarKantor';
import {KarakterVektor} from '../components/KarakterVektor';
import {SiluetKosong, TandaKepala} from '../components/Tanda';
import {Kalender, PitaNama, TeksKomik, TumpukanKerja} from '../components/Tlfe';
import {ramp} from '../anim';

const KAMERA: TitikKamera[] = [
  {at: 0, x: 960, y: 560, skala: 1.0},
  {at: 2.0, x: 960, y: 560, skala: 1.02},
  {at: 2.6, x: 640, y: 560, skala: 1.12},
  {at: 4.6, x: 700, y: 560, skala: 1.12},
  {at: 5.4, x: 1240, y: 600, skala: 1.4},
];

/** Garis tepi putih ala stiker untuk pengenalan karakter. */
const StikerWrap: React.FC<{children: React.ReactNode}> = ({children}) => {
  const {t} = useT();
  const o = 8 * ramp(t, 5.6, 5.85) * (1 - ramp(t, 8.6, 8.9));
  return <AbsoluteFill style={{filter: o > 0.2 ? `drop-shadow(${o}px 0 0 #fff) drop-shadow(${-o}px 0 0 #fff) drop-shadow(0 ${o}px 0 #fff) drop-shadow(0 ${-o}px 0 #fff)` : undefined}}>{children}</AbsoluteFill>;
};

const Abu: React.FC<{children: React.ReactNode}> = ({children}) => {
  const {t} = useT();
  const g = ramp(t, 5.55, 5.85) * (1 - ramp(t, 8.6, 8.9));
  return <AbsoluteFill style={{filter: g > 0 ? `grayscale(${g}) brightness(${1 - g * 0.12})` : undefined}}>{children}</AbsoluteFill>;
};

const Content: React.FC = () => (
  <AbsoluteFill>
    <Abu>
      <Kamera kunci={KAMERA}>
        <AbsoluteFill style={{filter: 'blur(5px)', transform: 'scale(1.06)'}}>
          <LatarKantor varian="kubikel" />
        </AbsoluteFill>
        <KarakterVektor name="Leader" x={300} y={930} tinggi={720} rambut="cepol" seragam="blazer" bicara={false} seed="l" hadap="kanan" pose={[{at: 0, pose: 'turun'}, {at: 2.6, pose: 'berpikir'}, {at: 4.8, pose: 'menjelaskan'}]} />
        <TandaKepala x={300} y={200} jenis="?" masuk={2.6} keluar={5.0} />
        <SiluetKosong x={860} y={930} tinggi={600} />
        <KarakterVektor name="Anggota wanita" x={1700} y={930} tinggi={600} rambut="panjang" seragam="biasa" warna={{baju: '#12A39A', rambut: '#4A2C1E'}} bicara={false} seed="u" hadap="kiri" />
        <TumpukanKerja name="Kardus kerjaan" x={420} y={830} masuk={2.2} selang={0.4} />
      </Kamera>
    </Abu>
    <Kamera kunci={KAMERA}>
      <StikerWrap>
        <KarakterVektor name="Andi" x={1240} y={930} tinggi={600} rambut="pendek" seragam="sweater" bicara={false} seed="an" hadap="kanan" pose={[{at: 0, pose: 'turun'}, {at: 5.7, pose: 'melambai'}, {at: 7.6, pose: 'setuju'}]} />
      </StikerWrap>
    </Kamera>
    <TeksKomik name="Tim kurang orang" teks="TIM JADI KURANG ORANG!" x={90} y={90} ukuran={80} warna={C.kuning} lebar={1200} masuk={0.0} keluar={2.3} />
    <TeksKomik name="Kerjaan tetap jalan" teks={'KERJAAN TETAP\nHARUS JALAN'} x={900} y={150} ukuran={84} warna={C.white} garis={C.biruTua} lebar={900} putar={-3} masuk={2.3} keluar={5.2} />
    {/* pengenalan karakter Andi */}
    <PitaNama name="Pita nama Andi" x={60} y={770} lebar={520} masuk={5.65} keluar={8.6} />
    <Teks name="Label peran Andi" teks="ANGGOTA TIM" x={198} y={796} ukuran={26} tebal={700} font={FONT_JUDUL} warna={C.biruTua} masuk={5.7} keluar={8.6} animasi="pudar" />
    <Teks name="Nama Andi" teks="Andi" x={200} y={836} ukuran={56} tebal={700} font={FONT_JUDUL} warna={C.white} masuk={5.75} keluar={8.6} animasi="pudar" />
    <Kalender name="Kalender cuti" x={330} y={150} ukuran={320} masuk={6.5} capDi={7.3} />
  </AbsoluteFill>
);

export const Scene7 = defineScene(6, Content);
