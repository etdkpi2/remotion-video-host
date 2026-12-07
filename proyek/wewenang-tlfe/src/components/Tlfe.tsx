// Komponen gaya "TLFE" (video training: terang, kartun 2D, teks komik):
// TeksKomik (teks komik bergaris tebal, muncul per kata), LedakanKomik (bentuk ledakan di belakang teks),
// KartuBab (penanda bab dengan sobekan kertas), SapuanCahaya (transisi garis cahaya diagonal),
// FotoBeku (adegan dibekukan menjadi foto miring berbingkai putih di atas latar hitam putih),
// PitaNama (lower-third pengenalan karakter), Kalender (kalender kecil dengan cap), TumpukanKerja (kardus tugas).
import React, {forwardRef} from 'react';
import {AbsoluteFill, Freeze, Interactive, random} from 'remotion';
import {useT} from '../sceneTime';
import {clamp01, lerp, pop, ramp, rampOut} from '../anim';
import {C, FONT_JUDUL, FONT_KOMIK, FPS} from '../theme';
import {KotakEdit, angka, tulisan} from './KotakEdit';

/* ------------------------------------------------------------------ */
/* TEKS KOMIK: kata demi kata muncul pop, isi warna + garis tebal gelap */
/* ------------------------------------------------------------------ */
export type TeksKomikProps = {
  teks: string;
  x: number;
  y: number;
  ukuran?: number;
  warna?: string;
  garis?: string;
  /** Lebar maksimum sebelum turun baris. */
  lebar?: number;
  putar?: number;
  rata?: 'left' | 'center';
  /** Font (bawaan: font komik). */
  font?: string;
  /** Selang antar kata (detik). */
  selang?: number;
  masuk?: number;
  keluar?: number | null;
};

const TeksKomikGambar: React.FC<TeksKomikProps> = ({teks, x, y, ukuran = 72, warna = C.kuning, garis = C.garis, lebar = 760, putar = -4, rata = 'left', font, selang = 0.07, masuk = 0, keluar}) => {
  const {t} = useT();
  const outK = keluar != null ? ramp(t, keluar, keluar + 0.35) : 0;
  if (t < masuk || outK >= 0.999) return null;
  const baris = teks.split('\n');
  let idx = 0;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: lebar,
        transform: `rotate(${putar}deg) scale(${1 - outK * 0.15})`,
        transformOrigin: rata === 'center' ? '50% 50%' : '0% 50%',
        opacity: 1 - outK,
        fontFamily: font ?? FONT_KOMIK,
        fontWeight: font ? 700 : 400,
        fontSize: ukuran,
        lineHeight: 1.02,
        letterSpacing: 1,
        textAlign: rata,
      }}
    >
      {baris.map((b, bi) => (
        <div key={bi}>
          {b.split(' ').map((kata, ki) => {
            const at = masuk + idx++ * selang;
            const k = Math.min(1.1, pop(t, at, 18));
            return (
              <span
                key={ki}
                style={{
                  display: 'inline-block',
                  marginRight: ukuran * 0.22,
                  color: warna,
                  WebkitTextStroke: `${Math.max(6, ukuran * 0.14)}px ${garis}`,
                  paintOrder: 'stroke fill',
                  textShadow: `0 ${ukuran * 0.07}px 0 ${garis}`,
                  transform: `scale(${t >= at ? 0.4 + 0.6 * k : 0}) rotate(${(1 - Math.min(1, k)) * -12}deg)`,
                  opacity: t >= at ? 1 : 0,
                }}
              >
                {kata}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

const TeksKomikInner = forwardRef<HTMLDivElement, TeksKomikProps & {style?: React.CSSProperties}>(({style, ...p}, ref) => {
  const u = p.ukuran ?? 72;
  const n = p.teks.split('\n').length;
  return (
    <KotakEdit ref={ref} kotak={{left: p.x, top: p.y, width: p.lebar ?? 760, height: n * u * 1.05}} style={style}>
      <TeksKomikGambar {...p} />
    </KotakEdit>
  );
});
TeksKomikInner.displayName = 'TeksKomik';

export const TeksKomik = Interactive.create({
  Component: TeksKomikInner,
  componentName: 'TeksKomik',
  schema: {
    teks: tulisan('TEKS', 'Teks (\\n = baris baru)'),
    x: angka(100, 'Kiri (x)'),
    y: angka(300, 'Atas (y)'),
    ukuran: angka(72, 'Ukuran huruf', 1, 20, 220),
    lebar: angka(760, 'Lebar maksimum', 1, 100, 1800),
    putar: angka(-4, 'Putar (derajat)', 0.5, -20, 20),
    masuk: angka(0, 'Detik muncul', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});

/* ------------------------------------------------------------------ */
/* LEDAKAN KOMIK: bentuk bintang bergerigi di belakang teks penting     */
/* ------------------------------------------------------------------ */
export type LedakanKomikProps = {x: number; y: number; lebar?: number; tinggi?: number; warna?: string; masuk?: number; keluar?: number | null};

const LedakanGambar: React.FC<LedakanKomikProps> = ({x, y, lebar = 700, tinggi = 340, warna = C.merah, masuk = 0, keluar}) => {
  const {t} = useT();
  const inK = Math.min(1.08, pop(t, masuk, 16));
  const outK = keluar != null ? ramp(t, keluar, keluar + 0.3) : 0;
  if (t < masuk || outK >= 0.999) return null;
  const n = 18;
  const pts: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2;
    const r = i % 2 === 0 ? 1 : 0.72 + random(`ld${i}`) * 0.1;
    pts.push(`${(Math.cos(a) * r * lebar) / 2},${(Math.sin(a) * r * tinggi) / 2}`);
  }
  const goyang = Math.sin(t * 2 * Math.PI * 0.6) * 1.5;
  return (
    <svg width={lebar + 40} height={tinggi + 40} style={{position: 'absolute', left: x - 20, top: y - 20, overflow: 'visible', opacity: 1 - outK}}>
      <g transform={`translate(${lebar / 2 + 20}, ${tinggi / 2 + 20}) scale(${inK * (1 - outK * 0.3)}) rotate(${goyang})`}>
        <polygon points={pts.join(' ')} fill={C.garis} transform="translate(8, 10)" />
        <polygon points={pts.join(' ')} fill={warna} stroke={C.garis} strokeWidth={8} strokeLinejoin="round" />
      </g>
    </svg>
  );
};

const LedakanInner = forwardRef<HTMLDivElement, LedakanKomikProps & {style?: React.CSSProperties}>(({style, ...p}, ref) => (
  <KotakEdit ref={ref} kotak={{left: p.x, top: p.y, width: p.lebar ?? 700, height: p.tinggi ?? 340}} style={style}>
    <LedakanGambar {...p} />
  </KotakEdit>
));
LedakanInner.displayName = 'LedakanKomik';

export const LedakanKomik = Interactive.create({
  Component: LedakanInner,
  componentName: 'LedakanKomik',
  schema: {
    x: angka(100, 'Kiri (x)'),
    y: angka(300, 'Atas (y)'),
    lebar: angka(700, 'Lebar', 1, 100, 1800),
    tinggi: angka(340, 'Tinggi', 1, 60, 1000),
    masuk: angka(0, 'Detik muncul', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});

/* ------------------------------------------------------------------ */
/* KARTU BAB: layar biru muda yang masuk lewat sobekan kertas           */
/* ------------------------------------------------------------------ */
const tepiSobek = (seed: string, n = 26): number[] => Array.from({length: n + 1}, (_, i) => (random(`${seed}${i}`) - 0.5) * 70);

/** Layar penanda bab. Sobekan menyapu dari kanan ke kiri saat masuk, dan dari kiri ke kanan saat keluar.
 *  Isi teks (nomor dan judul bab) ditulis dengan <Teks> terpisah dengan masuk/keluar yang sama. */
export const KartuBab: React.FC<{masuk: number; keluar: number; warna?: string; seed?: string}> = ({masuk, keluar, warna = C.bg, seed = 'bab'}) => {
  const {t} = useT();
  const inK = rampOut(t, masuk, masuk + 0.55);
  const outK = ramp(t, keluar, keluar + 0.5);
  if (inK <= 0 || outK >= 1) return null;
  const tepi = tepiSobek(seed);
  // garis sobekan miring: posisi x tepi (0..1 dari lebar) bergerak
  const posMasuk = lerp(1.15, -0.15, inK); // tepi kiri layar biru saat masuk
  const posKeluar = lerp(-0.15, 1.15, outK); // tepi kiri layar biru saat keluar (sisi kiri terbuka)
  const kiri = outK > 0 ? posKeluar : posMasuk;
  const titik = tepi.map((d, i) => {
    const yy = (i / (tepi.length - 1)) * 1080;
    const xx = kiri * 1920 + (yy - 540) * 0.35 + d;
    return [xx, yy];
  });
  const poly = [...titik.map(([a, b]) => `${a},${b}`), `${2400},1080`, `${2400},0`].join(' ');
  const kertas = titik.map(([a, b]) => `${a},${b}`).join(' ');
  const geser = (Math.max(0, t - masuk) * 6) % 120;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <defs>
          <clipPath id={`bab-${seed}`}>
            <polygon points={poly} />
          </clipPath>
        </defs>
        {/* bayangan sobekan */}
        <polyline points={kertas} transform="translate(-14, 0)" fill="none" stroke="#000" strokeOpacity={0.18} strokeWidth={26} />
        <g clipPath={`url(#bab-${seed})`}>
          <rect width={1920} height={1080} fill={warna} />
          {/* pola lingkaran halus */}
          {Array.from({length: 9}, (_, i) =>
            Array.from({length: 6}, (_, j) => (
              <circle key={`${i}-${j}`} cx={i * 240 - geser + 60} cy={j * 220 + 40} r={10} fill="#fff" opacity={0.35} />
            )),
          )}
          <path d="M0 860 Q480 760 960 860 T1920 840 L1920 1080 L0 1080 Z" fill={C.biru} opacity={0.18} />
          <path d="M0 920 Q520 840 1040 930 T1920 900 L1920 1080 L0 1080 Z" fill={C.kuning} opacity={0.5} />
        </g>
        {/* tepi kertas putih */}
        <polyline points={kertas} fill="none" stroke="#fff" strokeWidth={22} strokeLinejoin="round" />
      </svg>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* SAPUAN CAHAYA: pita cahaya diagonal untuk transisi di dalam scene    */
/* ------------------------------------------------------------------ */
export const SapuanCahaya: React.FC<{di: number; lama?: number; warna?: string}> = ({di, lama = 0.7, warna = C.kuning}) => {
  const {t} = useT();
  const k = (t - (di - lama / 2)) / lama;
  if (k <= 0 || k >= 1) return null;
  const x = lerp(-900, 2400, k);
  const putih = Math.sin(k * Math.PI);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: x - 500, top: -400, width: 1000, height: 1900, transform: 'rotate(18deg)', background: `linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,${0.9 * putih}) 35%, #fff 50%, rgba(255,255,255,${0.9 * putih}) 65%, rgba(255,255,255,0) 100%)`}} />
      <div style={{position: 'absolute', left: x + 280, top: -400, width: 26, height: 1900, transform: 'rotate(18deg)', background: warna, opacity: putih}} />
      <div style={{position: 'absolute', left: x - 330, top: -400, width: 14, height: 1900, transform: 'rotate(18deg)', background: warna, opacity: putih * 0.8}} />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* FOTO BEKU: isi dibekukan pada detik `di`, mengecil jadi foto miring  */
/* ------------------------------------------------------------------ */
export const FotoBeku: React.FC<{di: number; sampai?: number | null; putar?: number; skala?: number; geserX?: number; children: React.ReactNode}> = ({di, sampai = null, putar = -5, skala = 0.66, geserX = 220, children}) => {
  const {t, slot} = useT();
  const beku = t >= di && (sampai == null || t < sampai);
  if (!beku) return <AbsoluteFill>{children}</AbsoluteFill>;
  const k = rampOut(t, di, di + 0.5);
  const frameBeku = Math.round(slot.lead + di * FPS);
  const isi = <Freeze frame={frameBeku}>{children}</Freeze>;
  return (
    <AbsoluteFill>
      {/* latar: adegan yang sama, hitam putih dan kabur */}
      <AbsoluteFill style={{filter: `grayscale(${k}) blur(${k * 5}px) brightness(${1 - k * 0.15})`, transform: `scale(${1 + k * 0.06})`}}>{isi}</AbsoluteFill>
      {/* foto */}
      <AbsoluteFill style={{transform: `translateX(${geserX * k}px) scale(${lerp(1, skala, k)}) rotate(${putar * k}deg)`}}>
        <AbsoluteFill style={{boxShadow: `0 0 0 ${26 * k}px #fff, 0 30px 60px rgba(0,0,0,${0.45 * k})`, overflow: 'hidden'}}>{isi}</AbsoluteFill>
      </AbsoluteFill>
      {/* kilat putih saat membeku */}
      <AbsoluteFill style={{backgroundColor: '#fff', opacity: 1 - rampOut(t, di, di + 0.25)}} />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* PITA NAMA: lower-third pengenalan karakter (teks lewat <Teks>)       */
/* ------------------------------------------------------------------ */
export type PitaNamaProps = {x: number; y: number; lebar?: number; masuk?: number; keluar?: number | null};

const PitaNamaGambar: React.FC<PitaNamaProps> = ({x, y, lebar = 560, masuk = 0, keluar}) => {
  const {t} = useT();
  const inK = rampOut(t, masuk, masuk + 0.35);
  const outK = keluar != null ? ramp(t, keluar, keluar + 0.3) : 0;
  if (inK <= 0 || outK >= 1) return null;
  const dx = (1 - inK) * -700 + outK * -700;
  const blur = (1 - inK) * 18 + outK * 18;
  return (
    <div style={{position: 'absolute', left: x + dx, top: y, width: lebar + 200, height: 150, filter: blur > 0.5 ? `blur(${blur}px)` : undefined}}>
      <svg width={lebar + 200} height={150}>
        {/* bilah biru bergradasi dengan ujung miring */}
        <defs>
          <linearGradient id="pitaBiru" x1="0" x2="1">
            <stop offset="0" stopColor={C.biruTua} />
            <stop offset="1" stopColor="#2E8BE0" />
          </linearGradient>
        </defs>
        <polygon points={`120,62 ${lebar + 150},62 ${lebar + 110},134 120,134`} fill="url(#pitaBiru)" />
        {/* label kuning */}
        <polygon points={`130,22 ${130 + lebar * 0.5},22 ${118 + lebar * 0.5},58 130,58`} fill={C.kuning} />
        {/* kartu ikon */}
        <rect x={8} y={18} width={120} height={118} rx={18} fill="#fff" stroke={C.biruTua} strokeWidth={4} />
        <circle cx={68} cy={62} r={22} fill={C.biru} />
        <path d="M30 120 Q68 70 106 120 Z" fill={C.biru} />
      </svg>
    </div>
  );
};

const PitaNamaInner = forwardRef<HTMLDivElement, PitaNamaProps & {style?: React.CSSProperties}>(({style, ...p}, ref) => (
  <KotakEdit ref={ref} kotak={{left: p.x, top: p.y, width: (p.lebar ?? 560) + 160, height: 150}} style={style}>
    <PitaNamaGambar {...p} />
  </KotakEdit>
));
PitaNamaInner.displayName = 'PitaNama';

export const PitaNama = Interactive.create({
  Component: PitaNamaInner,
  componentName: 'PitaNama',
  schema: {
    x: angka(60, 'Kiri (x)'),
    y: angka(760, 'Atas (y)'),
    lebar: angka(560, 'Lebar bilah', 1, 200, 1200),
    masuk: angka(0, 'Detik muncul', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});

/* ------------------------------------------------------------------ */
/* KALENDER: kalender meja dengan satu tanggal dicap                   */
/* ------------------------------------------------------------------ */
export type KalenderProps = {x: number; y: number; ukuran?: number; masuk?: number; capDi?: number | null; keluar?: number | null};

const KalenderGambar: React.FC<KalenderProps> = ({x, y, ukuran = 300, masuk = 0, capDi = null, keluar}) => {
  const {t} = useT();
  const inK = Math.min(1.06, pop(t, masuk, 14));
  const outK = keluar != null ? ramp(t, keluar, keluar + 0.3) : 0;
  if (t < masuk || outK >= 1) return null;
  const k = ukuran / 300;
  const cap = capDi != null ? Math.min(1.15, pop(t, capDi, 20)) : 0;
  const ay = Math.sin((2 * Math.PI * (t - masuk)) / 4.5) * 4;
  return (
    <div style={{position: 'absolute', left: x, top: y + ay, width: ukuran, height: ukuran * 1.05, opacity: 1 - outK, transform: `scale(${inK}) rotate(4deg)`}}>
      <svg width={ukuran} height={ukuran * 1.05} viewBox="0 0 300 315">
        <rect x={10} y={30} width={280} height={270} rx={22} fill="#fff" stroke={C.garis} strokeWidth={7} />
        <path d="M10 52 Q10 30 32 30 L268 30 Q290 30 290 52 L290 92 L10 92 Z" fill={C.merah} stroke={C.garis} strokeWidth={7} />
        {[70, 150, 230].map((cx) => (
          <rect key={cx} x={cx - 8} y={12} width={16} height={40} rx={8} fill={C.garis} />
        ))}
        {Array.from({length: 4}, (_, r) =>
          Array.from({length: 5}, (_, c) => (
            <rect key={`${r}${c}`} x={34 + c * 48} y={112 + r * 44} width={36} height={30} rx={6} fill={r === 2 && c === 2 ? C.kuning : '#E4EDF5'} />
          )),
        )}
        {cap > 0 && (
          <g transform={`translate(150 205) rotate(-14) scale(${cap})`}>
            <rect x={-98} y={-36} width={196} height={72} rx={10} fill="none" stroke={C.merah} strokeWidth={9} />
            <text x={0} y={22} textAnchor="middle" fontFamily={FONT_JUDUL} fontWeight={700} fontSize={56} fill={C.merah}>
              CUTI
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};

const KalenderInner = forwardRef<HTMLDivElement, KalenderProps & {style?: React.CSSProperties}>(({style, ...p}, ref) => {
  const u = p.ukuran ?? 300;
  return (
    <KotakEdit ref={ref} kotak={{left: p.x, top: p.y, width: u, height: u * 1.05}} style={style}>
      <KalenderGambar {...p} />
    </KotakEdit>
  );
});
KalenderInner.displayName = 'Kalender';

export const Kalender = Interactive.create({
  Component: KalenderInner,
  componentName: 'Kalender',
  schema: {
    x: angka(1300, 'Kiri (x)'),
    y: angka(300, 'Atas (y)'),
    ukuran: angka(300, 'Ukuran (px)', 1, 80, 800),
    masuk: angka(0, 'Detik muncul', 0.05),
    capDi: angka(null, 'Detik cap CUTI', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});

/* ------------------------------------------------------------------ */
/* TUMPUKAN KERJA: kardus tugas yang terus bertambah                    */
/* ------------------------------------------------------------------ */
export type TumpukanKerjaProps = {x: number; y: number; masuk?: number; selang?: number; jumlah?: number; keluar?: number | null};

const TumpukanGambar: React.FC<TumpukanKerjaProps> = ({x, y, masuk = 0, selang = 0.45, jumlah = 6, keluar}) => {
  const {t} = useT();
  const outK = keluar != null ? ramp(t, keluar, keluar + 0.3) : 0;
  if (t < masuk || outK >= 1) return null;
  const posisi = [
    [0, 0],
    [130, 0],
    [260, 0],
    [65, -100],
    [195, -100],
    [130, -200],
  ];
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: 1 - outK}}>
      {posisi.slice(0, jumlah).map(([px, py], i) => {
        const at = masuk + i * selang;
        if (t < at) return null;
        const jatuh = clamp01((t - at) / 0.35);
        const pant = jatuh >= 1 ? Math.max(0, 1 - (t - at - 0.35) / 0.25) : 0;
        return (
          <svg key={i} width={124} height={104} style={{position: 'absolute', left: px, top: py - (1 - jatuh * jatuh) * 300, transform: `scaleY(${1 - pant * 0.12})`, transformOrigin: '50% 100%'}}>
            <rect x={4} y={14} width={116} height={86} rx={6} fill="#D9A066" stroke={C.garis} strokeWidth={5} />
            <rect x={4} y={4} width={116} height={22} rx={5} fill="#E8B57E" stroke={C.garis} strokeWidth={5} />
            <rect x={52} y={4} width={20} height={50} fill="#F4E3C1" stroke={C.garis} strokeWidth={3} />
          </svg>
        );
      })}
    </div>
  );
};

const TumpukanInner = forwardRef<HTMLDivElement, TumpukanKerjaProps & {style?: React.CSSProperties}>(({style, ...p}, ref) => (
  <KotakEdit ref={ref} kotak={{left: p.x, top: p.y - 200, width: 390, height: 300}} style={style}>
    <TumpukanGambar {...p} />
  </KotakEdit>
));
TumpukanInner.displayName = 'TumpukanKerja';

export const TumpukanKerja = Interactive.create({
  Component: TumpukanInner,
  componentName: 'TumpukanKerja',
  schema: {
    x: angka(1300, 'Kiri (x)'),
    y: angka(700, 'Dasar (y)'),
    masuk: angka(0, 'Detik mulai', 0.05),
    selang: angka(0.45, 'Selang antar kardus', 0.05, 0.1, 2),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});

/* ------------------------------------------------------------------ */
/* AWAN TEKS: awan putih untuk teks di dunia animasi (teks lewat Teks)  */
/* ------------------------------------------------------------------ */
export const Awan: React.FC<{x: number; y: number; lebar?: number; masuk?: number; keluar?: number | null}> = ({x, y, lebar = 520, masuk = 0, keluar = null}) => {
  const {t} = useT();
  const inK = Math.min(1.05, pop(t, masuk, 14));
  const outK = keluar != null ? ramp(t, keluar, keluar + 0.3) : 0;
  if (t < masuk || outK >= 1) return null;
  const h = lebar * 0.48;
  const ay = Math.sin((2 * Math.PI * (t - masuk)) / 5) * 5;
  return (
    <svg width={lebar} height={h} viewBox="0 0 500 240" style={{position: 'absolute', left: x, top: y + ay, transform: `scale(${inK * (1 - outK * 0.2)})`, opacity: 1 - outK}}>
      <path d="M90 200 Q20 200 30 145 Q10 85 80 80 Q95 20 170 35 Q220 -5 290 30 Q370 5 405 70 Q490 75 470 140 Q495 200 420 205 Z" fill="#fff" stroke="#BFD6EA" strokeWidth={6} />
    </svg>
  );
};
