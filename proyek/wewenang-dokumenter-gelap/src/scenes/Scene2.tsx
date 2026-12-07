// Scene 2 (grafis penuh): kartu kertas pembuka bagian "hal lain saat memimpin tim". Menutup lompatan klip host.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene, useT} from '../sceneTime';
import {C, FONT_KETIK} from '../theme';
import {Teks} from '../components/Teks';
import {KartuKertas, LatarGelap} from '../components/Dokumenter';
import {lerp} from '../anim';

const Content: React.FC = () => {
  const {u} = useT();
  const z = lerp(1, 1.06, u); // kamera mendorong pelan
  return (
    <AbsoluteFill>
      <LatarGelap tulisanSamar="BERKAS LEADER" />
      <AbsoluteFill style={{transform: `scale(${z})`}}>
        <KartuKertas name="Kartu kertas bagian" x={400} y={250} lebar={1120} tinggi={470} putar={-2} masuk={-0.2} />
        <Teks name="Label kartu bagian" teks="HAL LAIN YANG PERLU DIPERHATIKAN" x={500} y={330} lebar={900} ukuran={30} tebal={400} font={FONT_KETIK} warna={C.red} putar={-2} masuk={0.3} animasi="ketik" />
        <Teks name="Judul kartu bagian" teks={'WAKTU KITA\nMEMIMPIN TIM'} x={500} y={420} lebar={900} ukuran={70} tebal={400} font={FONT_KETIK} warna="#1B1B1B" putar={-2} masuk={1.6} animasi="ketik" />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Scene2 = defineScene(1, Content);
