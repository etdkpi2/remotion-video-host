// Scene 8 (host, teks di kanan): apa yang bakal teman-teman lakuin? Punch-in, lalu leader kartun berpikir: keputusanmu?
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {C, FONT_JUDUL} from '../theme';
import {Teks} from '../components/Teks';
import {Host} from '../components/Host';
import {KarakterVektor} from '../components/KarakterVektor';
import {Awan, LedakanKomik, TeksKomik} from '../components/Tlfe';

const Content: React.FC = () => (
  <AbsoluteFill>
    <Host bingkai={[{at: 0, x: -260}, {at: 2.65, x: -110, skala: 1.45, lama: 0.4}, {at: 5.75, x: -300, skala: 1, lama: 0.7}]} />
    <TeksKomik name="Posisi leader" teks={'KALAU KITA ADA DI\nPOSISI LEADER INI,'} x={1080} y={230} ukuran={66} warna={C.white} garis={C.biruTua} lebar={820} masuk={0.1} keluar={2.7} />
    <LedakanKomik name="Ledakan pertanyaan" x={1010} y={240} lebar={860} tinggi={440} warna={C.biru} masuk={2.75} keluar={5.85} />
    <TeksKomik name="Apa yang bakal" teks={'APA YANG BAKAL\nTEMAN-TEMAN\nLAKUIN?'} x={1060} y={290} ukuran={92} warna={C.kuning} lebar={780} rata="center" putar={-4} masuk={2.8} keluar={5.9} />
    <KarakterVektor name="Leader berpikir" x={1700} y={930} tinggi={560} rambut="cepol" seragam="blazer" bicara={false} seed="l" hadap="kiri" masuk={6.0} pose={[{at: 6.0, pose: 'berpikir'}]} />
    <Awan x={1380} y={110} lebar={420} masuk={6.3} />
    <Teks name="Tanda tanya" teks="?" x={1560} y={140} ukuran={100} tebal={700} font={FONT_JUDUL} warna={C.biru} masuk={6.45} animasi="pop" melayang />
    <TeksKomik name="Keputusanmu" teks="KEPUTUSANMU?" x={940} y={560} ukuran={92} warna={C.kuning} lebar={800} putar={-4} masuk={7.4} />
  </AbsoluteFill>
);

export const Scene8 = defineScene(7, Content);
