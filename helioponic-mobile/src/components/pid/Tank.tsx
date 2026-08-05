import React from 'react';
import { G, Rect, Circle, Ellipse, Line, Polygon, Path, Text as SvgText, Defs, LinearGradient, Stop, Pattern, ClipPath, Use, Mask } from 'react-native-svg';


interface IndustrialTankProps {
    x?: number;
    y?: number;
    size?: number;
    tankColor?: string;
}

const Tank: React.FC<IndustrialTankProps> = ({
    x = 0,
    y = 0,
    size = 1,
    tankColor = '#9ca3af',
}) => {
    return (
        <G transform={`translate(${x}, ${y}) scale(${size})`}>
            <Defs>

                {/* 2. Gradasi bayangan untuk memberikan efek 3D silinder */}
                <LinearGradient id="tankShading" x1="0%" y1="0%" x2="100%" y2="0%">
                    <Stop offset="0%" stopColor="#ffffff" stopOpacity="0.3" />
                    <Stop offset="15%" stopColor="#ffffff" stopOpacity="0.1" />
                    <Stop offset="50%" stopColor="#000000" stopOpacity="0" />
                    <Stop offset="85%" stopColor="#000000" stopOpacity="0.25" />
                    <Stop offset="100%" stopColor="#000000" stopOpacity="0.45" />
                </LinearGradient>

                {/* 3. Gradasi warna dasar badan tank */}
                <LinearGradient id="tankBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <Stop offset="0%" stopColor="#d1d5db" />
                    <Stop offset="50%" stopColor={tankColor} />
                    <Stop offset="100%" stopColor="#6b7280" />
                </LinearGradient>

                {/* 4. Bentuk dasar tank (Body + Dome) */}
                <ClipPath id="tankClip">
                    <Path d="M 20,30 L 20,80 L 80,80 L 80,30 C 80,15 70,10 50,10 C 30,10 20,15 20,30 Z" />
                </ClipPath>

                <Path id="tankShape" d="M 20,30 L 20,80 L 80,80 L 80,30 C 80,15 70,10 50,10 C 30,10 20,15 20,30 Z" />
            </Defs>

            <G>
                {/* Warna dasar */}
                <Use href="#tankShape" fill="url(#tankBodyGrad)" stroke="#4b5563" strokeWidth="2" />
            </G>

            {/* Bayangan/Lighting overlay agar terlihat 3D */}
            <Use href="#tankShape" fill="url(#tankShading)" />

            {/* === FLANGE / MANHOLE DI ATAS (Bagian Hitam/Pipa Besar) === */}
            <G>
                {/* Base flange (leher) */}
                <Ellipse cx="50" cy="14" rx="14" ry="5" fill="#374151" />
                <Rect x="36" y="5" width="28" height="9" fill="#374151" />
                <Ellipse cx="50" cy="5" rx="14" ry="5" fill="#1f2937" />

                {/* Mur/baut di flange atas */}
                <Circle cx="38" cy="7" r="2" fill="#111827" />
                <Circle cx="50" cy="3" r="2" fill="#111827" />
                <Circle cx="62" cy="7" r="2" fill="#111827" />

                {/* Pipa/Konektor kecil di atas flange (sesuai gambar) */}
                <Rect x="46" y="-2" width="8" height="7" fill="#4b5563" />
                <Ellipse cx="50" cy="-2" rx="4" ry="2" fill="#6b7280" />

                {/* Konektor kecil sebelah kiri atas */}
                <Rect x="30" y="6" width="6" height="6" fill="#6b7280" />
                <Rect x="31" y="3" width="4" height="3" fill="#9ca3af" />

                {/* Konektor kecil sebelah kanan atas (seperti pipa tegak) */}
                <Rect x="64" y="2" width="4" height="10" fill="#6b7280" />
                <Ellipse cx="66" cy="2" rx="2" ry="1.5" fill="#9ca3af" />
            </G>

            {/* === GARIS BAWAH (BEKAS PENGELASAN/FOOT) === */}
            <Path d="M 20,80 L 80,80" stroke="#374151" strokeWidth="2" opacity="0.5" />
        </G>
    );
};

export default Tank;