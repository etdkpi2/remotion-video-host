// Scene 6 (grafis penuh): studi kasus. Kartu kertas, lalu papan jadwal tim; satu anggota sakit.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {C, FONT_KETIK} from '../theme';
import {Teks} from '../components/Teks';
import {KartuAnggota, KartuKertas, LatarGelap} from '../components/Dokumenter';

const Content: React.FC = () => (
  <AbsoluteFill>
    <LatarGelap tulisanSamar="STUDI KASUS" />
    <KartuKertas name="Kartu kertas studi kasus" x={460} y={300} lebar={1000} tinggi={380} putar={-2} masuk={-0.25} keluar={3.7} />
    <Teks name="Label studi kasus" teks="STUDI KASUS" x={560} y={370} lebar={800} ukuran={32} tebal={400} font={FONT_KETIK} warna={C.red} putar={-2} masuk={-0.1} keluar={3.7} animasi="ketik" />
    <Teks name="Judul coba lihat situasi" teks={'COBA LIHAT\nSITUASI INI'} x={560} y={440} lebar={800} ukuran={70} tebal={400} font={FONT_KETIK} warna="#1B1B1B" putar={-2} masuk={0.05} keluar={3.7} animasi="ketik" />

    <Teks name="Judul papan jadwal" teks="JADWAL TIM · BESOK" x={720} y={200} lebar={800} ukuran={34} tebal={400} font={FONT_KETIK} warna={C.yellow} masuk={3.4} animasi="ketik" />
    <KartuAnggota name="Anggota 1" x={330} y={330} masuk={3.7} abuDi={5.2} />
    <KartuAnggota name="Anggota 2 (sakit)" x={610} y={330} masuk={3.8} sorotDi={5.2} warnaSorot={C.red} />
    <KartuAnggota name="Anggota 3" x={890} y={330} masuk={3.9} abuDi={5.2} />
    <KartuAnggota name="Andi" x={1170} y={330} masuk={4.0} kalender abuDi={5.2} />
    <KartuAnggota name="Anggota 5" x={1450} y={330} masuk={4.1} abuDi={5.2} />
    <Teks name="Nama Andi" teks="ANDI" x={1253} y={540} lebar={200} ukuran={32} tebal={800} warna={C.ink} masuk={4.2} animasi="pudar" />
    <Teks name="Label sakit" teks="SAKIT" x={665} y={545} lebar={200} ukuran={32} tebal={800} latar={C.red} radius={0} padding={18} masuk={5.2} animasi="pop" />
  </AbsoluteFill>
);

export const Scene6 = defineScene(5, Content);
