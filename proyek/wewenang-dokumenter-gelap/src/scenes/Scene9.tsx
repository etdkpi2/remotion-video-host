// Scene 9 (host berwarna lagi): untuk membantu teman-teman, yuk main game.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {C, FONT_SERIF} from '../theme';
import {Teks} from '../components/Teks';
import {Host, IkonGame} from '../components/Dokumenter';

const Content: React.FC = () => (
  <AbsoluteFill>
    <Host geser={-360} zoom={[1.08, 1.02]} terang={0.78} />
    <Teks name="Pengantar untuk membantu" teks="untuk membantu teman-teman," x={1120} y={330} lebar={760} ukuran={56} tebal={500} font={FONT_SERIF} miring warna={C.cream} masuk={0} animasi="pudar" />
    <IkonGame name="Ikon game" x={1330} y={440} ukuran={260} masuk={1.95} />
    <Teks name="Yuk main game" teks="YUK, MAIN GAME!" x={1110} y={650} lebar={760} ukuran={70} tebal={900} warna={C.ink} latar={C.yellow} radius={0} padding={24} putar={-2} masuk={2.0} animasi="pop" />
  </AbsoluteFill>
);

export const Scene9 = defineScene(8, Content);
