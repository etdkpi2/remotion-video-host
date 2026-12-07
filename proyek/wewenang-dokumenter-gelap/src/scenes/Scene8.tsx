// Scene 8 (host): apa yang bakal teman-teman lakuin? Papan mini sebagai pengingat, lalu jeda berpikir: KEPUTUSANMU?
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {C, FONT_KETIK, FONT_SERIF} from '../theme';
import {Teks} from '../components/Teks';
import {Host, KartuAnggota, KartuKertas} from '../components/Dokumenter';

const Content: React.FC = () => (
  <AbsoluteFill>
    <Host geser={-360} zoom={[1.0, 1.1]} abu={5.6} />
    <KartuAnggota name="Pengingat anggota sakit" x={1130} y={190} lebar={130} masuk={0.2} keluar={5.6} />
    <KartuAnggota name="Pengingat Andi" x={1290} y={190} lebar={130} masuk={0.32} keluar={5.6} />
    <Teks name="Pengingat label sakit" teks="SAKIT" x={1145} y={310} lebar={200} ukuran={22} tebal={800} latar={C.red} radius={0} padding={12} masuk={0.45} keluar={5.6} animasi="pop" />
    <Teks name="Pengingat label cuti" teks="CUTI" x={1312} y={310} lebar={200} ukuran={22} tebal={800} warna={C.ink} latar={C.yellow} radius={0} padding={12} masuk={0.55} keluar={5.6} animasi="pop" />

    <Teks name="Pengantar posisi leader" teks="kalau kita di posisi *leader* ini," x={1120} y={420} lebar={760} ukuran={50} tebal={500} font={FONT_SERIF} miring warna={C.cream} masuk={0} keluar={6.5} animasi="pudar" />
    <Teks name="Apa yang bakal" teks="APA YANG BAKAL" x={1120} y={510} lebar={740} ukuran={66} tebal={800} masuk={2.6} keluar={6.5} />
    <Teks name="Teman-teman lakuin" teks="TEMAN-TEMAN LAKUIN?" x={1110} y={600} lebar={790} ukuran={54} tebal={800} latar={C.red} radius={0} padding={20} masuk={2.9} keluar={6.5} />

    <Teks name="Pengantar coba pikirin" teks="coba pikirin..." x={1130} y={330} lebar={740} ukuran={56} tebal={500} font={FONT_SERIF} miring warna={C.cream} masuk={5.75} animasi="pudar" />
    <KartuKertas name="Kartu keputusanmu" x={1120} y={440} lebar={700} tinggi={300} putar={-2} masuk={6.7} />
    <Teks name="Tulisan keputusanmu" teks="KEPUTUSANMU?" x={1190} y={520} lebar={620} ukuran={70} tebal={400} font={FONT_KETIK} warna="#1B1B1B" putar={-2} masuk={7.1} animasi="ketik" />
  </AbsoluteFill>
);

export const Scene8 = defineScene(7, Content);
