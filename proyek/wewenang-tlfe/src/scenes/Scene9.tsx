// Scene 9 (host, teks di kanan): untuk membantu teman-teman, yuk main game. Leader kartun bersorak.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {C} from '../theme';
import {Host} from '../components/Host';
import {KarakterVektor} from '../components/KarakterVektor';
import {TandaKepala} from '../components/Tanda';
import {IkonGame} from '../components/Dokumenter';
import {LedakanKomik, TeksKomik} from '../components/Tlfe';

const Content: React.FC = () => (
  <AbsoluteFill>
    <Host bingkai={[{at: 0, x: -300}]} hanyut={0.03} />
    <TeksKomik name="Untuk membantu" teks={'UNTUK MEMBANTU\nTEMAN-TEMAN,'} x={1080} y={200} ukuran={70} warna={C.white} garis={C.biruTua} lebar={820} masuk={0.0} />
    <KarakterVektor name="Leader bersorak" x={1720} y={930} tinggi={560} rambut="cepol" seragam="blazer" bicara={false} seed="l" hadap="kiri" masuk={1.95} pose={[{at: 1.95, pose: 'melambai'}, {at: 3.4, pose: 'setuju'}]} />
    <TandaKepala x={1720} y={360} jenis="hati" masuk={2.3} ukuran={90} />
    <LedakanKomik name="Ledakan game" x={1000} y={380} lebar={640} tinggi={300} warna={C.biru} masuk={2.0} />
    <TeksKomik name="Yuk main game" teks={'YUK,\nMAIN GAME!'} x={1020} y={410} ukuran={104} warna={C.kuning} lebar={600} rata="center" putar={-5} masuk={2.05} />
    <IkonGame name="Ikon game" x={1180} y={680} ukuran={200} masuk={2.4} />
  </AbsoluteFill>
);

export const Scene9 = defineScene(8, Content);
