// Kamera: membungkus isi scene supaya tidak pernah statis (standar umum).
// Titik kunci [{at, x, y, skala, putar, kabur}] dalam detik t; di antara titik kunci bergerak halus (ease in-out).
// x, y = titik kanvas yang dituju kamera (tengah layar = 960, 540). skala 1 = normal, 1.2 = mendekat.
// kabur = blur seluruh isi (px), untuk efek pindah fokus (rack focus): kabur 8 -> 0.
// Tanpa titik kunci: dorongan pelan otomatis 1 -> 1.04 sepanjang scene.
import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {useT} from '../sceneTime';
import {lerp} from '../anim';

export type TitikKamera = {at: number; x?: number; y?: number; skala?: number; putar?: number; kabur?: number};

const ease = Easing.inOut(Easing.cubic);

const nilaiDi = (t: number, kunci: TitikKamera[], ambil: (k: TitikKamera) => number | undefined, bawaan: number): number => {
  const ada = kunci.filter((k) => ambil(k) !== undefined);
  if (ada.length === 0) return bawaan;
  if (t <= ada[0].at) return ambil(ada[0]) as number;
  for (let i = 0; i < ada.length - 1; i++) {
    const a = ada[i];
    const b = ada[i + 1];
    if (t <= b.at) {
      const k = ease((t - a.at) / Math.max(0.001, b.at - a.at));
      return lerp(ambil(a) as number, ambil(b) as number, k);
    }
  }
  return ambil(ada[ada.length - 1]) as number;
};

export const Kamera: React.FC<{kunci?: TitikKamera[]; children: React.ReactNode}> = ({kunci, children}) => {
  const {t, u} = useT();
  let x = 960;
  let y = 540;
  let s: number;
  let r = 0;
  let blur = 0;
  if (!kunci || kunci.length === 0) {
    s = interpolate(u, [0, 1], [1, 1.04]);
  } else {
    x = nilaiDi(t, kunci, (k) => k.x, 960);
    y = nilaiDi(t, kunci, (k) => k.y, 540);
    s = nilaiDi(t, kunci, (k) => k.skala, 1);
    r = nilaiDi(t, kunci, (k) => k.putar, 0);
    blur = nilaiDi(t, kunci, (k) => k.kabur, 0);
  }
  // titik (x, y) dibawa ke tengah layar, lalu diperbesar dari tengah
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <AbsoluteFill
        style={{
          transformOrigin: '960px 540px',
          transform: `scale(${s}) rotate(${r}deg) translate(${960 - x}px, ${540 - y}px)`,
          filter: blur > 0.05 ? `blur(${blur}px)` : undefined,
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
