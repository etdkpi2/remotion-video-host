// Scene 7 (grafis penuh, lanjutan papan yang sama): tim kurang orang, kerjaan tetap jalan, Andi cuti (adegan khas).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {C, FONT_KETIK} from '../theme';
import {Teks} from '../components/Teks';
import {BilahKerja, KartuAnggota, LatarGelap} from '../components/Dokumenter';

const Content: React.FC = () => (
  <AbsoluteFill>
    <LatarGelap tulisanSamar="STUDI KASUS" />
    <Teks name="Judul papan jadwal" teks="JADWAL TIM · BESOK" x={720} y={200} lebar={800} ukuran={34} tebal={400} font={FONT_KETIK} warna={C.yellow} masuk={-1} animasi="pudar" />
    <KartuAnggota name="Anggota 1" x={330} y={330} masuk={-1} abuDi={-1} />
    <KartuAnggota name="Anggota 2 (sakit)" x={610} y={330} masuk={-1} />
    <KartuAnggota name="Anggota 3" x={890} y={330} masuk={-1} abuDi={-1} />
    <KartuAnggota name="Andi" x={1170} y={330} masuk={-1} kalender abuDi={-1} terangDi={6.3} balikDi={6.3} sorotDi={6.45} warnaSorot={C.yellow} />
    <KartuAnggota name="Anggota 5" x={1450} y={330} masuk={-1} abuDi={-1} />
    <Teks name="Nama Andi" teks="ANDI" x={1253} y={540} lebar={200} ukuran={32} tebal={800} warna={C.ink} masuk={-1} animasi="pudar" />
    <Teks name="Label sakit" teks="SAKIT" x={665} y={545} lebar={200} ukuran={32} tebal={800} latar={C.red} radius={0} padding={18} masuk={-1} animasi="pudar" />
    <Teks name="Label cuti" teks="CUTI" x={1240} y={590} lebar={200} ukuran={32} tebal={800} warna={C.ink} latar={C.yellow} radius={0} padding={18} masuk={6.45} animasi="pop" />

    <Teks name="Tim kurang orang" teks="TIM JADI KURANG ORANG" x={330} y={690} lebar={900} ukuran={44} tebal={800} latar={C.red} radius={0} padding={18} masuk={-0.05} />
    <Teks name="Label kerjaan tetap jalan" teks="KERJAAN TETAP HARUS JALAN" x={330} y={800} lebar={900} ukuran={28} tebal={700} warna={C.cream} masuk={2.2} />
    <BilahKerja name="Bilah kerjaan" x={330} y={850} lebar={1370} masuk={2.2} laju={0.07} awal={0.15} />
  </AbsoluteFill>
);

export const Scene7 = defineScene(6, Content);
