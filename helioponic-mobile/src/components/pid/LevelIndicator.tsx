import React from 'react';
import { G, Rect, Circle, Ellipse, Line, Polygon, Path, Text as SvgText, Defs, LinearGradient, Stop, Pattern, ClipPath, Use, Mask } from 'react-native-svg';
import { useEffect, useState } from "react";

interface LevelIndicatorProps {
    x: number;
    y: number;
    value: number; // 0-100
    w?: number;
    h?: number;
    minThreshold?: number;
    warningThreshold?: number;
    showThresholdLine?: boolean;
    type?: 'cold' | 'warm' | 'green-yellow' | 'dark-red';
    hasStroke?: boolean;
    strokeWidth?: number;
    borderWidth?: number;
    rx?: number;
    borderRadius?: number;
    rounded?: boolean;
}

export function LevelIndicator({
    x,
    y,
    value,
    w = 50,
    h = 120,
    minThreshold = 70,
    warningThreshold = 75,
    showThresholdLine = false,
    type = 'cold',
    hasStroke = true,
    strokeWidth,
    borderWidth,
    rx,
    borderRadius,
    rounded = true,
}: LevelIndicatorProps) {
    const [displayValue, setDisplayValue] = useState(value);

    useEffect(() => {
        setDisplayValue(value);
    }, [value]);

    const clampedValue = Math.max(0, Math.min(100, displayValue));
    const fillHeight = (clampedValue / 100) * h;
    const fillY = y + (h - fillHeight);

    // ── Warna ────────────────────────────────────────────────────────────────────
    const getColor = () => {
        if (type === 'green-yellow') return "#689f38";
        if (type === 'dark-red') return "#7f0000";
        if (clampedValue < minThreshold) {
            // Alarm
            return type === 'cold' ? "#0044cc" : "#cc0000";
        }
        if (clampedValue < warningThreshold) {
            // Warning
            return type === 'cold' ? "#0099ff" : "#ff6600";
        }
        // Normal
        return type === 'cold' ? "#00ccff" : "#ff9900";
    };

    const getGradientId = () => {
        if (type === 'green-yellow') return 'grad-green-yellow';
        if (type === 'dark-red') return 'grad-dark-red';
        const prefix = type === 'cold' ? 'cold' : 'warm';
        if (clampedValue < minThreshold) return `grad-${prefix}-alarm`;
        if (clampedValue < warningThreshold) return `grad-${prefix}-warning`;
        return `grad-${prefix}-normal`;
    };

    const getHighlightColor = () => {
        if (type === 'green-yellow') return "#d4e157";
        if (type === 'dark-red') return "#ef5350";
        if (clampedValue < minThreshold) {
            return type === 'cold' ? "#4488ff" : "#ff4444";
        }
        if (clampedValue < warningThreshold) {
            return type === 'cold' ? "#66bbff" : "#ff8844";
        }
        return type === 'cold' ? "#aaddff" : "#ffcc55";
    };

    const color = getColor();
    const gradIdUnique = `${getGradientId()}-${Math.random().toString(36).substr(2, 9)}`;
    const clipId = `clip-level-${Math.random().toString(36).substr(2, 9)}`;

    // Corner radius & stroke width (bebas diatur lewat rx/rounded & hasStroke/strokeWidth)
    let finalRx = Math.max(0, w * 0.08);
    if (rx !== undefined) finalRx = rx;
    else if (borderRadius !== undefined) finalRx = borderRadius;
    else if (!rounded) finalRx = 0;

    const finalBorderWidth = strokeWidth ?? borderWidth ?? Math.max(1, w * 0.03);
    const shouldDrawStroke = hasStroke && finalBorderWidth > 0;

    // ── Gradient Stops ──────────────────────────────────────────────────────────
    const getGradientStops = () => {
        if (type === 'green-yellow') {
            return { stop1: "#d4e157", stop2: "#689f38" };
        }
        if (type === 'dark-red') {
            return { stop1: "#ef5350", stop2: "#7f0000" };
        }
        if (type === 'cold') {
            if (clampedValue < minThreshold) return { stop1: "#4488ff", stop2: "#0044cc" };
            if (clampedValue < warningThreshold) return { stop1: "#66bbff", stop2: "#0099ff" };
            return { stop1: "#aaddff", stop2: "#00ccff" };
        } else {
            // Warm tetap pakai warna panas
            if (clampedValue < minThreshold) return { stop1: "#ff4444", stop2: "#cc0000" };
            if (clampedValue < warningThreshold) return { stop1: "#ff8844", stop2: "#ff6600" };
            return { stop1: "#ffcc55", stop2: "#ff9900" };
        }
    };

    const gradientStops = getGradientStops();

    // ── Generate random negative delay untuk setiap bubble ─────────────────────
    const getRandomNegativeDelay = (duration: number) => {
        return `-${(Math.random() * duration).toFixed(2)}s`;
    };

    return (
        <G>
            <Defs>
                <ClipPath id={clipId}>
                    <Rect x={x} y={y} width={w} height={h} rx={finalRx} />
                </ClipPath>

                <LinearGradient id={gradIdUnique} x1="0%" y1="0%" x2="100%" y2="100%">
                    <Stop offset="0%" stopColor={gradientStops.stop1} stopOpacity={0.3} />
                    <Stop offset="100%" stopColor={gradientStops.stop2} stopOpacity={1} />
                </LinearGradient>

            </Defs>

            {/* Container border (hanya di-render jika stroke diaktifkan) */}
            {shouldDrawStroke && (
                <Rect
                    x={x}
                    y={y}
                    width={w}
                    height={h}
                    rx={finalRx}
                    fill="none"
                    stroke={color}
                    strokeWidth={finalBorderWidth}
                />
            )}

            {/* Garis threshold minimum */}
            {showThresholdLine && (
                <Line
                    x1={x}
                    y1={y + h * (1 - minThreshold / 100)}
                    x2={x + w}
                    y2={y + h * (1 - minThreshold / 100)}
                    stroke="#ff5555"
                    strokeWidth={Math.max(0.5, w * 0.02)}
                    strokeDasharray="2,2"
                    opacity="0.5"
                />
            )}

            {/* Liquid fill */}
            {clampedValue > 0 && (
                <G clipPath={`url(#${clipId})`}>
                    {/* Base liquid */}
                    <Rect
                        x={x}
                        y={fillY}
                        width={w}
                        height={fillHeight}
                        fill={`url(#${gradIdUnique})`}
                    />

                    {/* Shimmer overlay (untuk kedua jenis) */}
                    <Rect
                        x={x}
                        y={fillY}
                        width={w}
                        height={fillHeight}
                        fill={getHighlightColor()}
                        opacity={0.25}
                    />

                    {/* ── 6 BUBBLE UNTUK WARM (random start, lambat & menyamping) ── */}
                    {type === 'warm' && (
                        <>
                            <Circle
                                cx={x + w * 0.25}
                                cy={fillY + fillHeight * 0.85}
                                r={Math.max(0.8, w * 0.07)}
                                fill="#ffffff"
                                opacity={0.6}
                            />
                            <Circle
                                cx={x + w * 0.45}
                                cy={fillY + fillHeight * 0.65}
                                r={Math.max(0.6, w * 0.055)}
                                fill="#ffffff"
                                opacity={0.6}
                            />
                            <Circle
                                cx={x + w * 0.75}
                                cy={fillY + fillHeight * 0.75}
                                r={Math.max(0.7, w * 0.06)}
                                fill="#ffffff"
                                opacity={0.6}
                            />
                            <Circle
                                cx={x + w * 0.15}
                                cy={fillY + fillHeight * 0.55}
                                r={Math.max(0.5, w * 0.045)}
                                fill="#ffffff"
                                opacity={0.6}
                            />
                            <Circle
                                cx={x + w * 0.65}
                                cy={fillY + fillHeight * 0.95}
                                r={Math.max(0.9, w * 0.08)}
                                fill="#ffffff"
                                opacity={0.6}
                            />
                            <Circle
                                cx={x + w * 0.35}
                                cy={fillY + fillHeight * 0.45}
                                r={Math.max(0.5, w * 0.04)}
                                fill="#ffffff"
                                opacity={0.6}
                            />
                        </>
                    )}
                </G>
            )}
        </G>
    );
}