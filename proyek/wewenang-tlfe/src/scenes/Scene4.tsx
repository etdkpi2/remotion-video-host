// Scene 4: host (bukan berarti bisa semaunya, punch-in), lalu sapuan cahaya ke animasi: keputusan leader berdampak ke tim.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene, useT} from '../sceneTime';
import {C} from '../theme';
import {Host} from '../components/Host';
import {Kamera} from '../components/Kamera';
import {LatarKantor} from '../components/LatarKantor';
import {KarakterVektor} from '../components/KarakterVektor';
import {TandaKepala} from '../components/Tanda';
import {LedakanKomik, SapuanCahaya, TeksKomik} from '../components/Tlfe';
import {clamp01} from '../anim';

const GANTI = 5.1;

/** Riak dari leader ke anggota tim (dekorasi). */
const Riak: React.FC<{x: number; y: number; di: number}> = ({x, y, di}) => {
  const {t} = useT();
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {[0, 1, 2].map((i) => {
        const r = clamp01((t - di - i * 0.4) / 1.4);
        if (r <= 0 || r >= 1) return null;
        return <ellipse key={i} cx={x} cy={y} rx={120 + r * 820} ry={60 + r * 300} fill="none" stroke={C.kuning} strokeWidth={10} opacity={(1 - r) * 0.9} />;
      })}
    </svg>
  );
};

const Animasi: React.FC = () => {
  const {t} = useT();
  if (t < GANTI) return null;
  return (
    <AbsoluteFill>
      <Kamera kunci={[{at: GANTI, x: 960, y: 520, skala: 1.12}, {at: 7.2, x: 960, y: 560, skala: 1.0}]}>
        <AbsoluteFill style={{filter: 'blur(5px)', transform: 'scale(1.06)'}}>
          <LatarKantor varian="ruang-rapat" />
        </AbsoluteFill>
        <Riak x={960} y={900} di={7.35} />
        <KarakterVektor name="Anggota wanita" x={330} y={930} tinggi={560} rambut="panjang" seragam="biasa" warna={{baju: '#12A39A', rambut: '#4A2C1E'}} bicara={false} seed="u" hadap="kanan" masuk={GANTI} pose={[{at: 0, pose: 'turun'}, {at: 7.6, pose: 'berpikir'}]} />
        <KarakterVektor name="Anggota sweater oranye" x={600} y={930} tinggi={560} rambut="pendek" seragam="sweater" warna={{baju: '#C9612B', rambut: '#2B1E1A'}} bicara={false} seed="o" hadap="kanan" masuk={GANTI} />
        <KarakterVektor name="Andi" x={1320} y={930} tinggi={560} rambut="pendek" seragam="sweater" bicara={false} seed="an" hadap="kiri" masuk={GANTI} pose={[{at: 0, pose: 'turun'}, {at: 7.7, pose: 'berpikir'}]} />
        <KarakterVektor name="Anggota kemeja kuning" x={1590} y={930} tinggi={560} rambut="pendek" seragam="biasa" warna={{baju: '#E0A100', kulit: '#D9A57E'}} bicara={false} seed="h" hadap="kiri" masuk={GANTI} />
        <KarakterVektor name="Leader" x={960} y={940} tinggi={700} rambut="cepol" seragam="blazer" bicara={false} seed="l" hadap="kanan" masuk={GANTI} pose={[{at: 0, pose: 'turun'}, {at: 5.5, pose: 'menjelaskan'}, {at: 8.6, pose: 'turun'}]} />
        <TandaKepala x={330} y={350} jenis="!" masuk={7.6} />
        <TandaKepala x={600} y={350} jenis="!" masuk={7.72} />
        <TandaKepala x={1320} y={350} jenis="?" masuk={7.84} />
        <TandaKepala x={1590} y={350} jenis="!" masuk={7.96} />
      </Kamera>
      <TeksKomik name="Berdampak" teks="BERDAMPAK KE ORANG LAIN!" x={260} y={50} ukuran={92} warna={C.kuning} lebar={1400} rata="center" putar={-2} masuk={5.75} />
    </AbsoluteFill>
  );
};

const Content: React.FC = () => (
  <AbsoluteFill>
    <Host bingkai={[{at: 0, x: -260}, {at: 2.0, x: -110, skala: 1.45, lama: 0.4}, {at: 4.4, x: -260, skala: 1, lama: 0.65}]} />
    <TeksKomik name="Punya wewenang" teks="PUNYA WEWENANG..." x={1090} y={260} ukuran={80} warna={C.white} garis={C.biruTua} lebar={800} masuk={0.1} keluar={2.0} />
    <LedakanKomik name="Ledakan semaunya" x={1030} y={250} lebar={820} tinggi={420} warna={C.biru} masuk={2.1} keluar={4.8} />
    <TeksKomik name="Bukan berarti semaunya" teks={'BUKAN BERARTI\nBISA SEMAUNYA!'} x={1080} y={330} ukuran={96} warna={C.kuning} lebar={760} rata="center" putar={-4} masuk={2.15} keluar={4.85} />
    <Animasi />
    <SapuanCahaya di={GANTI} />
  </AbsoluteFill>
);

export const Scene4 = defineScene(3, Content);
