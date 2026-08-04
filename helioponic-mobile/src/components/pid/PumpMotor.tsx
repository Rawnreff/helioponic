import React, { useId } from 'react';
import {
  G,
  Rect,
  Circle,
  Line,
  Path,
  Text as SvgText,
  Defs,
  LinearGradient,
  Stop,
  Polygon,
} from 'react-native-svg';

interface PumpMotorProps {
  x?: number;
  y?: number;
  size?: number;
  on?: boolean;
}

const PumpMotor: React.FC<PumpMotorProps> = ({
  x = 0,
  y = 0,
  size = 100,
  on = false,
}) => {
  const uid = useId();
  const s = (v: number) => (v / 100) * size;

  const gPipe = `pipe_${uid}`;
  const gFlange = `flange_${uid}`;
  const gHub = `hub_${uid}`;

  return (
    <G transform={`translate(${x}, ${y})`}>
      <Defs>
        {/* Gradasi Body Pipa */}
        <LinearGradient
          id={gPipe}
          x1="0"
          y1="0"
          x2="1"
          y2="0"
          gradientUnits="objectBoundingBox"
        >
          <Stop offset="0%" stopColor="#5a5b5c" />
          <Stop offset="2%" stopColor="#5a5b5c" />
          <Stop offset="15%" stopColor="#909090" />
          <Stop offset="48%" stopColor="#e8e8e8" />
          <Stop offset="82%" stopColor="#b0b0b0" />
          <Stop offset="100%" stopColor="#6a6a6a" />
        </LinearGradient>

        {/* Gradasi Flange */}
        <LinearGradient
          id={gFlange}
          x1="0"
          y1="0"
          x2="0"
          y2="1"
          gradientUnits="objectBoundingBox"
        >
          <Stop offset="0%" stopColor="#4a4b4c" />
          <Stop offset="15%" stopColor="#787878" />
          <Stop offset="50%" stopColor="#c8c8c8" />
          <Stop offset="82%" stopColor="#909090" />
          <Stop offset="100%" stopColor="#505050" />
        </LinearGradient>

        {/* Gradasi Hub Motor */}
        <LinearGradient
          id={gHub}
          x1="0"
          y1="0"
          x2="1"
          y2="0"
          gradientUnits="objectBoundingBox"
        >
          <Stop offset="0%" stopColor="#4a4b4c" />
          <Stop offset="18%" stopColor="#888888" />
          <Stop offset="50%" stopColor="#dedede" />
          <Stop offset="82%" stopColor="#a0a0a0" />
          <Stop offset="100%" stopColor="#505050" />
        </LinearGradient>
      </Defs>

      {/* ─── BASE BOTTOM ──────────────────────────────────────────────────────── */}
      <Path
        d={`M${s(25)},${s(85)} L${s(35)},${s(95)} L${s(65)},${s(95)} L${s(75)},${s(85)} Z`}
        fill={`url(#${gFlange})`}
      />
      <Path
        d={`M${s(25)},${s(85)} L${s(35)},${s(95)} L${s(65)},${s(95)} L${s(75)},${s(85)} Z`}
        fill="none"
        stroke="#3a3b3c"
        strokeWidth={s(2)}
        opacity={0.5}
      />

      {/* ─── BODY UTAMA ────────────────────────────────────────────────────────── */}
      <Rect
        x={s(25)}
        y={s(30)}
        width={s(50)}
        height={s(55)}
        fill={`url(#${gPipe})`}
      />
      <Rect
        x={s(25)}
        y={s(30)}
        width={s(50)}
        height={s(55)}
        fill="none"
        stroke="#3a3b3c"
        strokeWidth={s(2)}
      />

      {/* ─── SIRIP PENDINGIN ──────────────────────────────────────────────────── */}
      {[27, 29, 31, 33, 35].map((xPos) => (
        <Rect
          key={`l-${xPos}`}
          x={s(xPos)}
          y={s(32)}
          width={s(1.5)}
          height={s(51)}
          fill="#3a3b3c"
        />
      ))}
      {[65, 67, 69, 71, 73].map((xPos) => (
        <Rect
          key={`r-${xPos}`}
          x={s(xPos)}
          y={s(32)}
          width={s(1.5)}
          height={s(51)}
          fill="#3a3b3c"
        />
      ))}

      {/* ─── FLANGE ATAS ────────────────────────────────────────────────────── */}
      <Rect
        x={s(22)}
        y={s(26)}
        width={s(56)}
        height={s(5)}
        fill={`url(#${gFlange})`}
        rx={s(1)}
      />
      <Rect
        x={s(22)}
        y={s(26)}
        width={s(56)}
        height={s(2.5)}
        fill="#ffffff"
        opacity={0.15}
        rx={s(1)}
      />
      <Rect
        x={s(22)}
        y={s(26)}
        width={s(56)}
        height={s(5)}
        fill="none"
        stroke="#3a3b3c"
        strokeWidth={s(2)}
        rx={s(1)}
      />

      {/* ─── PIPES INPUT & OUTPUT (BERSISIAN) ────────────────────────────────── */}

      {/* Pipe Input (kiri) */}
      <G>
        <Rect
          x={s(33)}
          y={s(10)}
          width={s(14)}
          height={s(16)}
          fill={`url(#${gPipe})`}
          rx={s(1)}
        />
        <Rect
          x={s(33)}
          y={s(10)}
          width={s(14)}
          height={s(8)}
          fill="#ffffff"
          opacity={0.1}
          rx={s(1)}
        />
        <Line
          x1={s(33)}
          y1={s(18)}
          x2={s(47)}
          y2={s(18)}
          stroke="#3a3b3c"
          strokeWidth={s(0.5)}
        />
        <Rect
          x={s(33)}
          y={s(10)}
          width={s(14)}
          height={s(16)}
          fill="none"
          stroke="#3a3b3c"
          strokeWidth={s(1)}
          rx={s(1)}
        />

        {/* Label IN */}
        <SvgText
          x={s(40)}
          y={s(6)}
          fontSize={s(6)}
          fill="#ffffff"
          textAnchor="middle"
          fontWeight="bold"
        >
          IN
        </SvgText>
        {/* Panah masukan (turun) */}
        <Polygon
          points={`${s(40)},${s(8)} ${s(37)},${s(14)} ${s(43)},${s(14)}`}
          fill="#00ff00"
        />
      </G>

      {/* Pipe Output (kanan) */}
      <G>
        <Rect
          x={s(53)}
          y={s(10)}
          width={s(14)}
          height={s(16)}
          fill={`url(#${gPipe})`}
          rx={s(1)}
        />
        <Rect
          x={s(53)}
          y={s(10)}
          width={s(14)}
          height={s(8)}
          fill="#ffffff"
          opacity={0.1}
          rx={s(1)}
        />
        <Line
          x1={s(53)}
          y1={s(18)}
          x2={s(67)}
          y2={s(18)}
          stroke="#3a3b3c"
          strokeWidth={s(0.5)}
        />
        <Rect
          x={s(53)}
          y={s(10)}
          width={s(14)}
          height={s(16)}
          fill="none"
          stroke="#3a3b3c"
          strokeWidth={s(1)}
          rx={s(1)}
        />

        {/* Label OUT */}
        <SvgText
          x={s(60)}
          y={s(6)}
          fontSize={s(6)}
          fill="#ffffff"
          textAnchor="middle"
          fontWeight="bold"
        >
          OUT
        </SvgText>
        {/* Panah keluaran (naik) */}
        <Polygon
          points={`${s(60)},${s(20)} ${s(57)},${s(14)} ${s(63)},${s(14)}`}
          fill="#ff0000"
        />
      </G>

      {/* ─── MOTOR DI TENGAH ──────────────────────────────────────────────────── */}
      <G>
        {/* Cincin luar */}
        <Circle cx={s(50)} cy={s(57)} r={s(18)} fill={`url(#${gHub})`} />

        {/* Baut */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <Circle
            key={deg}
            cx={s(50 + 16 * Math.cos((deg * Math.PI) / 180))}
            cy={s(57 + 16 * Math.sin((deg * Math.PI) / 180))}
            r={s(1.5)}
            fill="#1f2937"
          />
        ))}

        {/* Cincin dalam */}
        <Circle cx={s(50)} cy={s(57)} r={s(10)} fill="#1f2937" />

        {/* Sirip rotor */}
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
          <Rect
            key={deg}
            x={s(50 + 8 * Math.cos((deg * Math.PI) / 180) - 1)}
            y={s(57 + 8 * Math.sin((deg * Math.PI) / 180) - 4)}
            width={s(2)}
            height={s(8)}
            fill="#a0a0a0"
            transform={`rotate(${deg + 90}, ${s(50 + 8 * Math.cos((deg * Math.PI) / 180))}, ${s(57 + 8 * Math.sin((deg * Math.PI) / 180))})`}
          />
        ))}

        {/* Hub tengah */}
        <Circle cx={s(50)} cy={s(57)} r={s(4)} fill="#c8c8c8" />
        <Circle cx={s(50)} cy={s(57)} r={s(2)} fill="#3a3b3c" />
      </G>

      {/* ─── HIGHLIGHT & SHADOW ──────────────────────────────────────────────── */}
      <Rect
        x={s(36)}
        y={s(32)}
        width={s(6)}
        height={s(51)}
        fill="#ffffff"
        opacity={0.08}
      />
      <Path
        d={`M${s(25)},${s(85)} L${s(27)},${s(88)} L${s(73)},${s(88)} L${s(75)},${s(85)} Z`}
        fill="#0a0a0a"
        opacity={0.45}
      />
    </G>
  );
};

export default PumpMotor;