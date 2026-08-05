import React, { useId } from 'react';
import {
  G,
  Path,
  Defs,
  LinearGradient,
  RadialGradient,
  Stop,
} from 'react-native-svg';

interface CurlyLettuceProps {
  x?: number;
  y?: number;
  size?: number;
}

const CurlyLettuce: React.FC<CurlyLettuceProps> = ({
  x = 0,
  y = 0,
  size = 200,
}) => {
  const uid = useId();
  const s = (v: number) => (v / 200) * size;

  // Gradient IDs
  const gDarkGreen = `darkGreen_${uid}`;
  const gMidGreen = `midGreen_${uid}`;
  const gBrightGreen = `brightGreen_${uid}`;
  const gStemGreen = `stemGreen_${uid}`;
  const gRootBrown = `rootBrown_${uid}`;
  const gRadialLeaf = `radialLeaf_${uid}`;

  return (
    <G transform={`translate(${x}, ${y})`}>
      <Defs>
        <LinearGradient
          id={gDarkGreen}
          x1="0"
          y1="0"
          x2="1"
          y2="1"
          gradientUnits="objectBoundingBox"
        >
          <Stop offset="0%" stopColor="#558B2F" />
          <Stop offset="100%" stopColor="#33691E" />
        </LinearGradient>
        <LinearGradient
          id={gMidGreen}
          x1="0"
          y1="0"
          x2="1"
          y2="1"
          gradientUnits="objectBoundingBox"
        >
          <Stop offset="0%" stopColor="#7CB342" />
          <Stop offset="100%" stopColor="#558B2F" />
        </LinearGradient>
        <LinearGradient
          id={gBrightGreen}
          x1="0"
          y1="0"
          x2="1"
          y2="1"
          gradientUnits="objectBoundingBox"
        >
          <Stop offset="0%" stopColor="#AED581" />
          <Stop offset="50%" stopColor="#8BC34A" />
          <Stop offset="100%" stopColor="#689F38" />
        </LinearGradient>
        <LinearGradient
          id={gStemGreen}
          x1="0"
          y1="0"
          x2="0"
          y2="1"
          gradientUnits="objectBoundingBox"
        >
          <Stop offset="0%" stopColor="#F1F8E9" />
          <Stop offset="30%" stopColor="#DCEDC8" />
          <Stop offset="100%" stopColor="#A5D6A7" />
        </LinearGradient>
        <LinearGradient
          id={gRootBrown}
          x1="0"
          y1="0"
          x2="1"
          y2="1"
          gradientUnits="objectBoundingBox"
        >
          <Stop offset="0%" stopColor="#8D6E63" />
          <Stop offset="100%" stopColor="#3E2723" />
        </LinearGradient>
        <RadialGradient
          id={gRadialLeaf}
          cx="50%"
          cy="50%"
          r="50%"
          gradientUnits="objectBoundingBox"
        >
          <Stop offset="0%" stopColor="#DCEDC8" stopOpacity="0.4" />
          <Stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </RadialGradient>
      </Defs>

      {/* ─── AKAR SERABUT LEBAT (GARIS-GARIS TIPIS SAJA) ─────────────────────── */}
      <G fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* Akar utama (sedikit lebih tebal sebagai pangkal, tetapi tetap garis) */}
        <Path d={`M${s(95)},${s(145)} Q${s(85)},${s(165)} ${s(78)},${s(185)}`} stroke="#5D4037" strokeWidth={s(3)} />
        <Path d={`M${s(100)},${s(145)} Q${s(100)},${s(170)} ${s(95)},${s(195)}`} stroke="#4E342E" strokeWidth={s(3)} />
        <Path d={`M${s(105)},${s(145)} Q${s(115)},${s(165)} ${s(122)},${s(185)}`} stroke="#5D4037" strokeWidth={s(3)} />

        {/* Akar cabang menyebar ke kiri (sangat lebat) */}
        <Path d={`M${s(95)},${s(148)} Q${s(80)},${s(155)} ${s(65)},${s(162)}`} stroke="#8D6E63" strokeWidth={s(2)} />
        <Path d={`M${s(92)},${s(152)} Q${s(75)},${s(160)} ${s(55)},${s(170)}`} stroke="#795548" strokeWidth={s(2)} />
        <Path d={`M${s(90)},${s(158)} Q${s(70)},${s(165)} ${s(50)},${s(175)}`} stroke="#5D4037" strokeWidth={s(1.5)} />
        <Path d={`M${s(88)},${s(162)} Q${s(65)},${s(172)} ${s(45)},${s(180)}`} stroke="#4E342E" strokeWidth={s(1.5)} />
        <Path d={`M${s(86)},${s(168)} Q${s(60)},${s(178)} ${s(40)},${s(188)}`} stroke="#3E2723" strokeWidth={s(1)} />
        <Path d={`M${s(93)},${s(170)} Q${s(75)},${s(180)} ${s(60)},${s(190)}`} stroke="#8D6E63" strokeWidth={s(1.5)} />
        
        {/* Akar cabang menyebar ke kanan (sangat lebat) */}
        <Path d={`M${s(105)},${s(148)} Q${s(120)},${s(155)} ${s(135)},${s(162)}`} stroke="#8D6E63" strokeWidth={s(2)} />
        <Path d={`M${s(108)},${s(152)} Q${s(125)},${s(160)} ${s(145)},${s(170)}`} stroke="#795548" strokeWidth={s(2)} />
        <Path d={`M${s(110)},${s(158)} Q${s(130)},${s(165)} ${s(150)},${s(175)}`} stroke="#5D4037" strokeWidth={s(1.5)} />
        <Path d={`M${s(112)},${s(162)} Q${s(135)},${s(172)} ${s(155)},${s(180)}`} stroke="#4E342E" strokeWidth={s(1.5)} />
        <Path d={`M${s(114)},${s(168)} Q${s(140)},${s(178)} ${s(160)},${s(188)}`} stroke="#3E2723" strokeWidth={s(1)} />
        <Path d={`M${s(107)},${s(170)} Q${s(125)},${s(180)} ${s(140)},${s(190)}`} stroke="#8D6E63" strokeWidth={s(1.5)} />

        {/* Akar serabut halus (rambut akar) - sangat lebat di bagian bawah */}
        <Path d={`M${s(98)},${s(180)} Q${s(85)},${s(190)} ${s(75)},${s(200)}`} stroke="#8D6E63" strokeWidth={s(1)} />
        <Path d={`M${s(102)},${s(180)} Q${s(115)},${s(190)} ${s(125)},${s(200)}`} stroke="#8D6E63" strokeWidth={s(1)} />
        <Path d={`M${s(95)},${s(185)} Q${s(80)},${s(195)} ${s(70)},${s(205)}`} stroke="#795548" strokeWidth={s(1)} />
        <Path d={`M${s(105)},${s(185)} Q${s(120)},${s(195)} ${s(130)},${s(205)}`} stroke="#795548" strokeWidth={s(1)} />
        <Path d={`M${s(100)},${s(190)} Q${s(90)},${s(200)} ${s(85)},${s(210)}`} stroke="#5D4037" strokeWidth={s(1)} />
        <Path d={`M${s(100)},${s(190)} Q${s(110)},${s(200)} ${s(115)},${s(210)}`} stroke="#5D4037" strokeWidth={s(1)} />
        
        {/* Serabut memanjang ke bawah */}
        <Path d={`M${s(97)},${s(175)} Q${s(92)},${s(195)} ${s(88)},${s(215)}`} stroke="#4E342E" strokeWidth={s(1)} />
        <Path d={`M${s(103)},${s(175)} Q${s(108)},${s(195)} ${s(112)},${s(215)}`} stroke="#4E342E" strokeWidth={s(1)} />
        <Path d={`M${s(100)},${s(178)} Q${s(100)},${s(200)} ${s(100)},${s(218)}`} stroke="#3E2723" strokeWidth={s(1)} />
        <Path d={`M${s(94)},${s(190)} Q${s(88)},${s(205)} ${s(82)},${s(220)}`} stroke="#5D4037" strokeWidth={s(1)} />
        <Path d={`M${s(106)},${s(190)} Q${s(112)},${s(205)} ${s(118)},${s(220)}`} stroke="#5D4037" strokeWidth={s(1)} />

        {/* Cabang kecil tambahan agar makin lebat */}
        <Path d={`M${s(65)},${s(162)} Q${s(58)},${s(170)} ${s(50)},${s(168)}`} stroke="#3E2723" strokeWidth={s(1)} />
        <Path d={`M${s(55)},${s(170)} Q${s(45)},${s(175)} ${s(38)},${s(172)}`} stroke="#5D4037" strokeWidth={s(1)} />
        <Path d={`M${s(135)},${s(162)} Q${s(142)},${s(170)} ${s(150)},${s(168)}`} stroke="#3E2723" strokeWidth={s(1)} />
        <Path d={`M${s(145)},${s(170)} Q${s(155)},${s(175)} ${s(162)},${s(172)}`} stroke="#5D4037" strokeWidth={s(1)} />
      </G>

      {/* ─── BATANG / PANGKAL DAUN (PUTIH KEHIJAUAN) ─────────────────────────── */}
      <Path
        d={`M${s(85)},${s(145)} C${s(80)},${s(125)} ${s(75)},${s(115)} ${s(100)},${s(105)} C${s(120)},${s(95)} ${s(125)},${s(115)} ${s(115)},${s(145)} Z`}
        fill={`url(#${gStemGreen})`}
      />

      {/* ─── DAUN BELAKANG (LAYER PALING BELAKANG) ───────────────────────────── */}
      <Path
        d={`M${s(90)},${s(120)} C${s(60)},${s(115)} ${s(30)},${s(80)} ${s(15)},${s(70)} C${s(5)},${s(60)} ${s(10)},${s(45)} ${s(25)},${s(55)} C${s(40)},${s(65)} ${s(50)},${s(60)} ${s(65)},${s(60)} C${s(80)},${s(50)} ${s(95)},${s(60)} ${s(100)},${s(85)} C${s(95)},${s(110)} ${s(90)},${s(115)} ${s(90)},${s(120)} Z`}
        fill={`url(#${gDarkGreen})`}
      />
      <Path
        d={`M${s(110)},${s(120)} C${s(140)},${s(115)} ${s(170)},${s(80)} ${s(185)},${s(70)} C${s(195)},${s(60)} ${s(190)},${s(45)} ${s(175)},${s(55)} C${s(160)},${s(65)} ${s(150)},${s(60)} ${s(135)},${s(60)} C${s(120)},${s(50)} ${s(105)},${s(60)} ${s(100)},${s(85)} C${s(105)},${s(110)} ${s(110)},${s(115)} ${s(110)},${s(120)} Z`}
        fill={`url(#${gDarkGreen})`}
      />
      <Path
        d={`M${s(90)},${s(110)} C${s(80)},${s(90)} ${s(80)},${s(60)} ${s(75)},${s(40)} C${s(70)},${s(20)} ${s(85)},${s(15)} ${s(95)},${s(30)} C${s(100)},${s(15)} ${s(115)},${s(25)} ${s(120)},${s(40)} C${s(130)},${s(60)} ${s(120)},${s(90)} ${s(110)},${s(110)} Z`}
        fill={`url(#${gDarkGreen})`}
      />

      {/* ─── DAUN TENGAH (LAYER KEDUA) ────────────────────────────────────────── */}
      <Path
        d={`M${s(90)},${s(125)} C${s(70)},${s(120)} ${s(45)},${s(90)} ${s(35)},${s(75)} C${s(25)},${s(60)} ${s(30)},${s(45)} ${s(45)},${s(50)} C${s(55)},${s(55)} ${s(65)},${s(45)} ${s(75)},${s(45)} C${s(85)},${s(35)} ${s(100)},${s(60)} ${s(95)},${s(90)} Z`}
        fill={`url(#${gMidGreen})`}
      />
      <Path
        d={`M${s(110)},${s(125)} C${s(130)},${s(120)} ${s(155)},${s(90)} ${s(165)},${s(75)} C${s(175)},${s(60)} ${s(170)},${s(45)} ${s(155)},${s(50)} C${s(145)},${s(55)} ${s(135)},${s(45)} ${s(125)},${s(45)} C${s(115)},${s(35)} ${s(100)},${s(60)} ${s(105)},${s(90)} Z`}
        fill={`url(#${gMidGreen})`}
      />
      <Path
        d={`M${s(105)},${s(130)} C${s(130)},${s(135)} ${s(150)},${s(130)} ${s(175)},${s(120)} C${s(190)},${s(115)} ${s(195)},${s(100)} ${s(180)},${s(95)} C${s(165)},${s(90)} ${s(150)},${s(95)} ${s(140)},${s(80)} C${s(120)},${s(75)} ${s(115)},${s(100)} ${s(105)},${s(130)} Z`}
        fill={`url(#${gMidGreen})`}
      />
      <Path
        d={`M${s(95)},${s(130)} C${s(70)},${s(135)} ${s(50)},${s(130)} ${s(25)},${s(120)} C${s(10)},${s(115)} ${s(5)},${s(100)} ${s(20)},${s(95)} C${s(35)},${s(90)} ${s(50)},${s(95)} ${s(60)},${s(80)} C${s(80)},${s(75)} ${s(85)},${s(100)} ${s(95)},${s(130)} Z`}
        fill={`url(#${gMidGreen})`}
      />

      {/* ─── DAUN DEPAN (LAYER PALING DEPAN, CERAH & KERITING) ────────────────── */}
      <Path
        d={`M${s(90)},${s(130)} C${s(60)},${s(125)} ${s(40)},${s(100)} ${s(30)},${s(90)} C${s(20)},${s(80)} ${s(15)},${s(70)} ${s(35)},${s(70)} C${s(45)},${s(70)} ${s(55)},${s(65)} ${s(65)},${s(65)} C${s(75)},${s(65)} ${s(85)},${s(55)} ${s(95)},${s(85)} C${s(100)},${s(100)} ${s(95)},${s(120)} ${s(90)},${s(130)} Z`}
        fill={`url(#${gBrightGreen})`}
      />
      <Path
        d={`M${s(110)},${s(130)} C${s(140)},${s(125)} ${s(160)},${s(100)} ${s(170)},${s(90)} C${s(180)},${s(80)} ${s(185)},${s(70)} ${s(165)},${s(70)} C${s(155)},${s(70)} ${s(145)},${s(65)} ${s(135)},${s(65)} C${s(125)},${s(65)} ${s(115)},${s(55)} ${s(105)},${s(85)} C${s(100)},${s(100)} ${s(105)},${s(120)} ${s(110)},${s(130)} Z`}
        fill={`url(#${gBrightGreen})`}
      />
      <Path
        d={`M${s(95)},${s(130)} C${s(90)},${s(110)} ${s(85)},${s(90)} ${s(88)},${s(70)} C${s(90)},${s(50)} ${s(95)},${s(30)} ${s(100)},${s(35)} C${s(105)},${s(30)} ${s(110)},${s(50)} ${s(112)},${s(70)} C${s(115)},${s(90)} ${s(110)},${s(110)} ${s(105)},${s(130)} Z`}
        fill={`url(#${gBrightGreen})`}
      />
      <Path
        d={`M${s(92)},${s(140)} C${s(75)},${s(145)} ${s(55)},${s(150)} ${s(45)},${s(135)} C${s(35)},${s(120)} ${s(40)},${s(115)} ${s(50)},${s(115)} C${s(60)},${s(110)} ${s(70)},${s(125)} ${s(85)},${s(125)} Z`}
        fill={`url(#${gBrightGreen})`}
      />
      <Path
        d={`M${s(108)},${s(140)} C${s(125)},${s(145)} ${s(145)},${s(150)} ${s(155)},${s(135)} C${s(165)},${s(120)} ${s(160)},${s(115)} ${s(150)},${s(115)} C${s(140)},${s(110)} ${s(130)},${s(125)} ${s(115)},${s(125)} Z`}
        fill={`url(#${gBrightGreen})`}
      />

      {/* ─── TULANG DAUN / VEINS (GARIS KUNING-HIJAU) ─────────────────────────── */}
      <G fill="none" stroke="#F1F8E9" strokeWidth={s(1.5)} strokeOpacity={0.6}>
        <Path d={`M${s(95)},${s(130)} Q${s(85)},${s(110)} ${s(65)},${s(90)}`} />
        <Path d={`M${s(80)},${s(110)} Q${s(70)},${s(100)} ${s(60)},${s(100)}`} />
        <Path d={`M${s(90)},${s(120)} Q${s(80)},${s(115)} ${s(70)},${s(125)}`} />
        <Path d={`M${s(105)},${s(130)} Q${s(115)},${s(110)} ${s(135)},${s(90)}`} />
        <Path d={`M${s(120)},${s(110)} Q${s(130)},${s(100)} ${s(140)},${s(100)}`} />
        <Path d={`M${s(110)},${s(120)} Q${s(120)},${s(115)} ${s(130)},${s(125)}`} />
        <Path d={`M${s(100)},${s(130)} Q${s(100)},${s(100)} ${s(100)},${s(60)}`} />
        <Path d={`M${s(100)},${s(95)} Q${s(92)},${s(85)} ${s(85)},${s(85)}`} />
        <Path d={`M${s(100)},${s(90)} Q${s(108)},${s(80)} ${s(115)},${s(85)}`} />
      </G>

      {/* ─── HIGHLIGHT & VOLUME ────────────────────────────────────────────────── */}
      <Path
        d={`M${s(90)},${s(140)} C${s(88)},${s(120)} ${s(95)},${s(105)} ${s(100)},${s(105)} C${s(105)},${s(105)} ${s(112)},${s(120)} ${s(110)},${s(140)} Z`}
        fill="#FFFFFF"
        opacity={0.3}
      />
    </G>
  );
};

export default CurlyLettuce;