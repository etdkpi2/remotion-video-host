// Scene 6 (animasi kartun): coba lihat situasi ini; satu anggota tim mendadak sakit.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {C, FONT_JUDUL} from '../theme';
import {Teks} from '../components/Teks';
import {Kamera} from '../components/Kamera';
import {LatarKantor} from '../components/LatarKantor';
import {KarakterVektor} from '../components/KarakterVektor';
import {TandaKepala} from '../components/Tanda';
import {useT} from '../sceneTime';
import {ramp} from '../anim';
import {KartuBab, LedakanKomik, TeksKomik} from '../components/Tlfe';

/** Wajah pucat kehijauan untuk anggota yang sakit (mulai detik 4). */
const SakitWrap: React.FC<{children: React.ReactNode}> = ({children}) => {
  const {t} = useT();
  const k = ramp(t, 4.0, 4.6);
  return <AbsoluteFill style={{filter: k > 0 ? `sepia(${0.35 * k}) hue-rotate(${45 * k}deg) saturate(${1 - 0.3 * k})` : undefined}}>{children}</AbsoluteFill>;
};

const Content: React.FC = () => (
  <AbsoluteFill>
    <Kamera kunci={[{at: 0, x: 960, y: 560, skala: 1.0}, {at: 3.4, x: 960, y: 560, skala: 1.03}, {at: 4.2, x: 860, y: 560, skala: 1.5}]}>
      <AbsoluteFill style={{filter: 'blur(5px)', transform: 'scale(1.06)'}}>
        <LatarKantor varian="kubikel" />
      </AbsoluteFill>
      <KarakterVektor name="Leader" x={300} y={930} tinggi={720} rambut="cepol" seragam="blazer" bicara={false} seed="l" hadap="kanan" pose={[{at: 0, pose: 'menunjuk'}, {at: 2.4, pose: 'turun'}]} />
      <SakitWrap>
        <KarakterVektor name="Anggota sweater oranye" x={860} y={930} tinggi={600} rambut="pendek" seragam="sweater" warna={{baju: '#C9612B', rambut: '#2B1E1A'}} bicara={false} seed="o" pose={[{at: 0, pose: 'turun'}, {at: 4.0, pose: 'berpikir'}]} />
      </SakitWrap>
      <TandaKepala x={895} y={505} jenis="sakit" masuk={4.0} ukuran={90} />
      <KarakterVektor name="Andi" x={1240} y={930} tinggi={600} rambut="pendek" seragam="sweater" bicara={false} seed="an" />
      <KarakterVektor name="Anggota wanita" x={1600} y={930} tinggi={600} rambut="panjang" seragam="biasa" warna={{baju: '#12A39A', rambut: '#4A2C1E'}} bicara={false} seed="u" hadap="kiri" />
      <TandaKepala x={300} y={200} jenis="!" masuk={4.6} />
    </Kamera>
    <TeksKomik name="Bayangkan besok" teks="BAYANGKAN KALAU BESOK..." x={90} y={90} ukuran={72} warna={C.white} garis={C.biruTua} lebar={1100} masuk={2.2} keluar={6.9} />
    <LedakanKomik name="Ledakan sakit" x={1060} y={260} lebar={700} tinggi={330} warna={C.merah} masuk={4.1} />
    <TeksKomik name="Mendadak sakit" teks={'MENDADAK\nSAKIT!'} x={1110} y={300} ukuran={104} warna={C.kuning} lebar={600} rata="center" putar={-5} masuk={4.15} />
    {/* sobekan Bab 2 keluar */}
    <KartuBab masuk={-3} keluar={-0.45} seed="bab2" />
    <Teks name="Label bab 2" teks="BAB 2" x={850} y={330} ukuran={48} tebal={700} font={FONT_JUDUL} warna={C.biruTua} latar={C.kuning} radius={40} padding={30} masuk={-3} keluar={-0.6} animasi="pudar" />
    <TeksKomik name="Judul bab 2" teks={'COBA LIHAT\nSITUASI INI'} x={260} y={450} ukuran={124} font={FONT_JUDUL} warna={C.biru} garis={C.white} lebar={1400} rata="center" putar={0} masuk={-3} keluar={-0.6} />
  </AbsoluteFill>
);

export const Scene6 = defineScene(5, Content);
