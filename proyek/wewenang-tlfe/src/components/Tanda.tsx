// Tanda komik di atas kepala karakter bawaan (pengganti ekspresi wajah): "!" kaget, "?" bingung,
// "sakit" (termometer + tetes keringat), "hati" senang. Posisi x, y = titik di atas kepala.
import React from 'react';
import {useT} from '../sceneTime';
import {pop, ramp} from '../anim';
import {C, FONT_KOMIK} from '../theme';

export const TandaKepala: React.FC<{x: number; y: number; jenis: '!' | '?' | 'sakit' | 'hati'; masuk: number; keluar?: number | null; ukuran?: number}> = ({x, y, jenis, masuk, keluar = null, ukuran = 110}) => {
  const {t} = useT();
  if (t < masuk) return null;
  const k = Math.min(1.1, pop(t, masuk, 16));
  const out = keluar != null ? ramp(t, keluar, keluar + 0.3) : 0;
  if (out >= 1) return null;
  const goyang = Math.sin((t - masuk) * 2 * Math.PI * 0.8) * 6;
  const s = ukuran / 110;
  return (
    <div style={{position: 'absolute', left: x - 70 * s, top: y - 140 * s, width: 140 * s, height: 140 * s, transform: `scale(${k}) rotate(${goyang}deg)`, transformOrigin: '50% 100%', opacity: 1 - out}}>
      {jenis === 'sakit' ? (
        <svg width={140 * s} height={140 * s} viewBox="0 0 140 140">
          <g transform="translate(10 70) rotate(-28)">
            <rect x={0} y={-10} width={110} height={20} rx={10} fill="#F4F7FB" stroke={C.garis} strokeWidth={6} />
            <rect x={50} y={-4} width={55} height={8} rx={4} fill={C.merah} />
            <circle cx={110} cy={0} r={15} fill={C.merah} stroke={C.garis} strokeWidth={6} />
          </g>
          <path d="M112 18 q16 26 0 36 q-16 -10 0 -36 Z" fill="#8FD3FF" stroke={C.garis} strokeWidth={5} />
        </svg>
      ) : jenis === 'hati' ? (
        <svg width={140 * s} height={140 * s} viewBox="0 0 140 140">
          <path d="M70 120 C10 80 15 30 45 30 C60 30 70 45 70 52 C70 45 80 30 95 30 C125 30 130 80 70 120 Z" fill={C.merah} stroke={C.garis} strokeWidth={6} />
        </svg>
      ) : (
        <div style={{fontFamily: FONT_KOMIK, fontSize: ukuran, lineHeight: 1, textAlign: 'center', color: jenis === '!' ? C.kuning : C.white, WebkitTextStroke: `${10 * s}px ${C.garis}`, paintOrder: 'stroke fill'}}>{jenis}</div>
      )}
    </div>
  );
};

/** Siluet putus-putus satu badan penuh (anggota yang tidak masuk). x = tengah kaki, y = kaki, tinggi = tinggi badan. */
export const SiluetKosong: React.FC<{x: number; y: number; tinggi: number}> = ({x, y, tinggi}) => {
  const {t} = useT();
  const k = tinggi / 600;
  const o = 0.65 + Math.sin(t * 2 * Math.PI * 0.5) * 0.12;
  return (
    <svg width={300 * k} height={620 * k} viewBox="0 0 300 620" style={{position: 'absolute', left: x - 150 * k, top: y - 610 * k, opacity: o}}>
      <g fill="rgba(255,255,255,0.35)" stroke="#fff" strokeWidth={8} strokeDasharray="20 14">
        <circle cx={150} cy={85} r={70} />
        <path d="M60 380 L68 210 Q72 165 120 160 L180 160 Q228 165 232 210 L240 380 Z" />
        <path d="M90 380 L95 600 L140 600 L148 400 L152 400 L160 600 L205 600 L210 380 Z" />
      </g>
      <text x={150} y={118} textAnchor="middle" fontFamily={FONT_KOMIK} fontSize={96} fill="#fff">?</text>
    </svg>
  );
};
