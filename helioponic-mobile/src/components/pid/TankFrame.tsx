import React from 'react';
import { G, Rect, Circle, Ellipse, Line, Polygon, Path, Text as SvgText, Defs, LinearGradient, Stop, Pattern, ClipPath, Use, Mask } from 'react-native-svg';
interface TankFrameProps {
    x: number;
    y: number;
    w: number;
    h: number;
    label?: string;
    strokeColor?: string;
    fillColor?: string;
    borderWidth?: number;
    strokeWidth?: number;
    rx?: number;
    borderRadius?: number;
    rounded?: boolean;
}

/**
 * Tank frame / bingkai tank dengan 3D shadow effect.
 * Hanya menampilkan frame, isi (level indicator) bisa diletakkan di dalamnya.
 */
export function TankFrame({
    x,
    y,
    w,
    h,
    label = "",
    strokeColor = "#888888",
    fillColor = "#ffffff",
    borderWidth,
    strokeWidth,
    rx,
    borderRadius,
    rounded = true,
}: TankFrameProps) {
    // Border / stroke width (bisa ditentukan lewat prop strokeWidth atau borderWidth)
    const bw = strokeWidth ?? borderWidth ?? Math.max(4, Math.min(12, w * 0.08));

    // Border radius untuk sudut rounded (set 0 atau rx={0} atau rounded={false} untuk sudut kotak)
    let br = Math.max(6, Math.min(20, w * 0.12));
    if (rx !== undefined) br = rx;
    else if (borderRadius !== undefined) br = borderRadius;
    else if (!rounded) br = 0;

    // Inner rect (isi tank) dengan sedikit padding
    const innerX = x + bw;
    const innerY = y + bw;
    const innerW = w - bw * 2;
    const innerH = h - bw * 2;
    const innerBr = Math.max(4, br - bw / 2);

    const filterId = `shadow-${Math.random().toString(36).substr(2, 9)}`;
    const cx = x + w / 2;
    const cy = y + h / 2;

    return (
        <G>
            {/* Outer frame (border) */}
            <Rect
                x={x}
                y={y}
                width={w}
                height={h}
                rx={br}
                ry={br}
                fill="none"
                stroke={strokeColor}
                strokeWidth={bw}
            />

            {/* Label (opsional, di bawah tank) */}
            {label && (
                <SvgText
                    x={cx}
                    y={y + h + 16}
                    textAnchor="middle"
                    fontFamily="sans-serif"
                    fontSize={Math.max(9, Math.min(14, w * 0.15))}
                    fill="#999999"
                >
                    {label}
                </SvgText>
            )}
        </G>
    );
}