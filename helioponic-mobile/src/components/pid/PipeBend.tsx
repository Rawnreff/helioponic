import React, { useId } from 'react';
import { G, Rect, Circle, Ellipse, Line, Polygon, Path, Text as SvgText, Defs, LinearGradient, Stop, Pattern, ClipPath, Use, Mask } from 'react-native-svg';


interface PipeBendProps {
    x?: number;
    y?: number;
    size?: number;
    angle?: number;
}

const PipeBend: React.FC<PipeBendProps> = ({
    x = 0,
    y = 0,
    size = 150,
    angle = 0,
}) => {
    const uid = useId().replace(/:/g, "_");
    const s = (v: number) => (v / 51) * size;

    // ─── Gradient IDs ────────────────────────────────────────────────────────
    const gBody = `body_${uid}`;
    const gFlangeH = `flange_h_${uid}`;
    const gFlangeV = `flange_v_${uid}`;

    return (
        <G transform={`translate(${x}, ${y}) rotate(${angle}, ${size / 2}, ${size / 2})`}>
            <Defs>
                {/* Gradien Body Pipa (Sesuai -bv) */}
                <LinearGradient id={gBody} x1="0" y1="0" x2="1" y2="0" gradientUnits="objectBoundingBox">
                    <Stop offset="0%" stopColor="#5a5b5c" />
                    <Stop offset="2%" stopColor="#5a5b5c" />
                    <Stop offset="15%" stopColor="#909090" />
                    <Stop offset="48%" stopColor="#e8e8e8" />
                    <Stop offset="82%" stopColor="#b0b0b0" />
                    <Stop offset="100%" stopColor="#6a6a6a" />
                </LinearGradient>

                {/* Gradien Flange Horizontal (Sesuai -fl) */}
                <LinearGradient id={gFlangeH} x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
                    <Stop offset="0%" stopColor="#4a4b4c" />
                    <Stop offset="15%" stopColor="#787878" />
                    <Stop offset="50%" stopColor="#c8c8c8" />
                    <Stop offset="82%" stopColor="#909090" />
                    <Stop offset="100%" stopColor="#505050" />
                </LinearGradient>

                {/* Gradien Flange Vertikal (Sesuai -fl) */}
                <LinearGradient id={gFlangeV} x1="0" y1="0" x2="1" y2="0" gradientUnits="objectBoundingBox">
                    <Stop offset="0%" stopColor="#4a4b4c" />
                    <Stop offset="15%" stopColor="#787878" />
                    <Stop offset="50%" stopColor="#c8c8c8" />
                    <Stop offset="82%" stopColor="#909090" />
                    <Stop offset="100%" stopColor="#505050" />
                </LinearGradient>
            </Defs>

            {/* ─── FLANGE ATAS (horizontal) ─────────────────────────────────── */}
            <Rect x={s(0)} y={s(4.5)} width={s(22)} height={s(6)} fill={`url(#${gFlangeH})`} />
            <Rect x={s(0)} y={s(4.5)} width={s(22)} height={s(1.5)} fill="#FFFFFF" opacity={0.15} />

            {/* ─── FLANGE KANAN (vertikal) ────────────────────────────────── */}
            <Rect x={s(42)} y={s(27.5)} width={s(6)} height={s(22)} fill={`url(#${gFlangeV})`} />
            <Rect x={s(42)} y={s(27.5)} width={s(1.5)} height={s(22)} fill="#FFFFFF" opacity={0.15} />

            {/* ─── BODY UTAMA (L shape) ────────────────────────────────────── */}
            <G>
                <Path
                    d={`M${s(19)},${s(27.026)}V${s(10.5)}H${s(3)}v${s(22.432)}C${s(3)},${s(40.425)} ${s(9.075)},${s(46.5)} ${s(16.568)},${s(46.5)}H${s(42)}v-${s(16)}H${s(22.474)}C${s(20.555)},${s(30.5)} ${s(19)},${s(28.945)} ${s(19)},${s(27.026)}z`}
                    fill={`url(#${gBody})`}
                />
                <Rect x={s(3)} y={s(1.5)} width={s(16)} height={s(3)} fill={`url(#${gBody})`} />
                <Rect x={s(48)} y={s(30.5)} width={s(3)} height={s(16)} fill={`url(#${gBody})`} />
            </G>

            {/* ─── HIGHLIGHT (Sesuai Y-Strainer) ────────────────────────────── */}
            {/* Highlight badan pipa utama */}
            <Path
                d={`M${s(19)},${s(27.026)}V${s(10.5)}H${s(3)}v${s(22.432)}C${s(3)},${s(40.425)} ${s(9.075)},${s(46.5)} ${s(16.568)},${s(46.5)}H${s(42)}v-${s(16)}H${s(22.474)}C${s(20.555)},${s(30.5)} ${s(19)},${s(28.945)} ${s(19)},${s(27.026)}z`}
                fill="white"
                opacity="0.08"
            />
        </G>
    );
};

export default PipeBend;