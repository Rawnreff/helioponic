import React, { useId } from 'react';
import {
  G,
  Rect,
  Circle,
  Ellipse,
  Line,
  Path,
  Defs,
  LinearGradient,
  RadialGradient,
  Stop,
} from 'react-native-svg';

interface SubmersiblePumpProps {
  x?: number;
  y?: number;
  size?: number;
}

const SubmersiblePump: React.FC<SubmersiblePumpProps> = ({
  x = 0,
  y = 0,
  size = 200,
}) => {
  const uid = useId();
  const s = (v: number) => (v / 200) * size;

  const gBlueBody = `blueBody_${uid}`;
  const gBlueCap = `blueCap_${uid}`;
  const gBlackPlastic = `blackPlastic_${uid}`;
  const gShadow = `shadow_${uid}`;

  return (
    <G transform={`translate(${x}, ${y})`}>
      <Defs>
        {/* Gradasi Tubuh Biru */}
        <LinearGradient
          id={gBlueBody}
          x1="0"
          y1="0"
          x2="1"
          y2="0"
          gradientUnits="objectBoundingBox"
        >
          <Stop offset="0%" stopColor="#0b3d73" />
          <Stop offset="15%" stopColor="#1a5ea8" />
          <Stop offset="40%" stopColor="#3a8fd9" />
          <Stop offset="65%" stopColor="#7ac1f2" />
          <Stop offset="85%" stopColor="#2a76c0" />
          <Stop offset="100%" stopColor="#0a335c" />
        </LinearGradient>

        {/* Gradasi Tutup Atas */}
        <LinearGradient
          id={gBlueCap}
          x1="0"
          y1="0"
          x2="1"
          y2="0"
          gradientUnits="objectBoundingBox"
        >
          <Stop offset="0%" stopColor="#0a2f5c" />
          <Stop offset="40%" stopColor="#1c5498" />
          <Stop offset="100%" stopColor="#08274c" />
        </LinearGradient>

        {/* Gradasi Plastik Hitam */}
        <LinearGradient
          id={gBlackPlastic}
          x1="0"
          y1="0"
          x2="1"
          y2="0"
          gradientUnits="objectBoundingBox"
        >
          <Stop offset="0%" stopColor="#2a2a2a" />
          <Stop offset="30%" stopColor="#555555" />
          <Stop offset="50%" stopColor="#aaaaaa" />
          <Stop offset="80%" stopColor="#333333" />
          <Stop offset="100%" stopColor="#111111" />
        </LinearGradient>

        {/* Gradasi Bayangan */}
        <RadialGradient
          id={gShadow}
          cx="50%"
          cy="50%"
          rx="50%"
          ry="50%"
          gradientUnits="objectBoundingBox"
        >
          <Stop offset="0%" stopColor="#000000" stopOpacity="0.5" />
          <Stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </RadialGradient>
      </Defs>

      {/* ─── BAYANGAN DASAR ────────────────────────────────────────────────────── */}
      <Ellipse
        cx={s(100)}
        cy={s(178)}
        rx={s(75)}
        ry={s(12)}
        fill={`url(#${gShadow})`}
      />
      <Ellipse
        cx={s(100)}
        cy={s(175)}
        rx={s(55)}
        ry={s(6)}
        fill="#000"
        opacity={0.3}
      />

      {/* ─── ALAS / KAKI POMPA (DIPENDEKKAN) ───────────────────────────────────── */}
      <Rect
        x={s(50)}
        y={s(145)}
        width={s(100)}
        height={s(28)}
        rx={s(4)}
        fill={`url(#${gBlackPlastic})`}
      />
      <Rect
        x={s(50)}
        y={s(145)}
        width={s(100)}
        height={s(28)}
        rx={s(4)}
        fill="none"
        stroke="#000"
        strokeWidth={s(1.5)}
      />

      {/* Sirip Kisi-kisi (Ventilasi) */}
      {Array.from({ length: 24 }).map((_, i) => {
        const pos = s(52 + i * 4);
        return (
          <Rect
            key={`fin-${i}`}
            x={pos}
            y={s(148)}
            width={s(2)}
            height={s(22)}
            fill="#000000"
          />
        );
      })}

      {/* Kaki penyangga */}
      <Rect
        x={s(58)}
        y={s(173)}
        width={s(8)}
        height={s(6)}
        rx={s(1)}
        fill="#1a1a1a"
      />
      <Rect
        x={s(134)}
        y={s(173)}
        width={s(8)}
        height={s(6)}
        rx={s(1)}
        fill="#1a1a1a"
      />

      {/* ─── BADAN BAWAH (MELEBAR, DIPENDEKKAN) ────────────────────────────────── */}
      <Path
        d={`M${s(65)},${s(70)} C${s(65)},${s(100)} ${s(50)},${s(115)} ${s(50)},${s(145)} L${s(150)},${s(145)} C${s(150)},${s(115)} ${s(135)},${s(100)} ${s(135)},${s(70)} Z`}
        fill={`url(#${gBlueBody})`}
      />
      <Path
        d={`M${s(65)},${s(70)} C${s(65)},${s(100)} ${s(50)},${s(115)} ${s(50)},${s(145)} L${s(150)},${s(145)} C${s(150)},${s(115)} ${s(135)},${s(100)} ${s(135)},${s(70)}`}
        fill="none"
        stroke="#082c52"
        strokeWidth={s(1.5)}
      />

      {/* ─── BADAN ATAS (SILINDER, DIPENDEKKAN) ────────────────────────────────── */}
      <Rect
        x={s(65)}
        y={s(35)}
        width={s(70)}
        height={s(35)}
        fill={`url(#${gBlueBody})`}
      />
      <Rect
        x={s(65)}
        y={s(35)}
        width={s(70)}
        height={s(35)}
        fill="none"
        stroke="#082c52"
        strokeWidth={s(1.5)}
      />

      {/* ─── TUTUP ATAS (DIPENDEKKAN) ───────────────────────────────────────────── */}
      <Path
        d={`M${s(65)},${s(35)} C${s(65)},${s(28)} ${s(135)},${s(28)} ${s(135)},${s(35)} Z`}
        fill={`url(#${gBlueCap})`}
      />
      <Path
        d={`M${s(65)},${s(35)} C${s(65)},${s(28)} ${s(135)},${s(28)} ${s(135)},${s(35)}`}
        fill="none"
        stroke="#061c36"
        strokeWidth={s(1.5)}
      />

      {/* Tombol/Saklar */}
      <Ellipse cx={s(110)} cy={s(30)} rx={s(6)} ry={s(2)} fill="#222" />
      <Ellipse cx={s(110)} cy={s(30)} rx={s(4)} ry={s(1)} fill="#444" />

      {/* ─── PEGANGAN (DIPENDEKKAN & DIPOSISIKAN ULANG) ────────────────────────── */}
      <Path
        d={`M${s(72)},${s(32)} C${s(70)},${s(5)} ${s(115)},${s(-2)} ${s(135)},${s(15)} C${s(145)},${s(22)} ${s(150)},${s(45)} ${s(145)},${s(75)} C${s(142)},${s(88)} ${s(138)},${s(95)} ${s(135)},${s(98)} L${s(128)},${s(95)} C${s(135)},${s(80)} ${s(135)},${s(40)} ${s(125)},${s(25)} C${s(110)},${s(10)} ${s(85)},${s(12)} ${s(82)},${s(32)} Z`}
        fill={`url(#${gBlueBody})`}
      />
      <Path
        d={`M${s(72)},${s(32)} C${s(70)},${s(5)} ${s(115)},${s(-2)} ${s(135)},${s(15)} C${s(145)},${s(22)} ${s(150)},${s(45)} ${s(145)},${s(75)} C${s(142)},${s(88)} ${s(138)},${s(95)} ${s(135)},${s(98)}`}
        fill="none"
        stroke="#0b3d73"
        strokeWidth={s(2)}
      />

      {/* ─── OUTPUT / PIPA AIR ────────────────────────────────────────────────── */}
      <Rect
        x={s(42)}
        y={s(35)}
        width={s(22)}
        height={s(16)}
        rx={s(2)}
        fill={`url(#${gBlackPlastic})`}
      />
      <Rect
        x={s(42)}
        y={s(35)}
        width={s(22)}
        height={s(16)}
        rx={s(2)}
        fill="none"
        stroke="#111"
        strokeWidth={s(1.5)}
      />
      
      <Line x1={s(42)} y1={s(40)} x2={s(64)} y2={s(40)} stroke="#111" strokeWidth={s(1.5)} />
      <Line x1={s(42)} y1={s(45)} x2={s(64)} y2={s(45)} stroke="#111" strokeWidth={s(1.5)} />

      <Rect
        x={s(48)}
        y={s(51)}
        width={s(10)}
        height={s(8)}
        fill={`url(#${gBlackPlastic})`}
      />
      <Rect
        x={s(48)}
        y={s(51)}
        width={s(10)}
        height={s(8)}
        fill="none"
        stroke="#000"
        strokeWidth={s(1)}
      />

      {/* Adaptor Selang */}
      <Path
        d={`M${s(46)},${s(35)} L${s(44)},${s(15)} L${s(62)},${s(15)} L${s(60)},${s(35)} Z`}
        fill={`url(#${gBlackPlastic})`}
      />
      <Path
        d={`M${s(46)},${s(35)} L${s(44)},${s(15)} L${s(62)},${s(15)} L${s(60)},${s(35)} Z`}
        fill="none"
        stroke="#000"
        strokeWidth={s(1.5)}
      />

      {/* ─── HIGHLIGHT & CAHAYA (GLOSSY) ──────────────────────────────────────── */}
      <Rect
        x={s(72)}
        y={s(36)}
        width={s(6)}
        height={s(108)}
        fill="#ffffff"
        opacity={0.15}
      />
      <Path
        d={`M${s(75)},${s(105)} C${s(75)},${s(125)} ${s(65)},${s(135)} ${s(65)},${s(140)} L${s(70)},${s(140)} C${s(70)},${s(132)} ${s(80)},${s(120)} ${s(80)},${s(105)} Z`}
        fill="#ffffff"
        opacity={0.2}
      />
      <Path
        d={`M${s(65)},${s(80)} C${s(50)},${s(90)} ${s(50)},${s(100)} ${s(50)},${s(110)}`}
        fill="none"
        stroke="#ffffff"
        strokeWidth={s(2)}
        opacity={0.1}
      />
      <Path
        d={`M${s(135)},${s(80)} C${s(150)},${s(90)} ${s(150)},${s(100)} ${s(150)},${s(110)}`}
        fill="none"
        stroke="#000000"
        strokeWidth={s(2)}
        opacity={0.15}
      />

      {/* Highlight pada pegangan */}
      <Path
        d={`M${s(80)},${s(30)} C${s(80)},${s(12)} ${s(110)},${s(8)} ${s(120)},${s(20)}`}
        fill="none"
        stroke="#ffffff"
        strokeWidth={s(2)}
        opacity={0.15}
      />
    </G>
  );
};

export default SubmersiblePump;