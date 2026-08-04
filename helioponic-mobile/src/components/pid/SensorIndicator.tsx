import React from 'react';
import { G, Rect, Circle, Ellipse, Line, Polygon, Path, Text as SvgText, Defs, LinearGradient, Stop, Pattern, ClipPath, Use, Mask } from 'react-native-svg';


type StatusType = 'on' | 'off' | 'standby' | 'maintenance';

interface SensorIndicatorProps {
    x: number;
    y: number;
    value: boolean | StatusType | number | null | string;
    w?: number;
    h?: number;
    unit?: string;
    warningThreshold?: number | null; // Tidak ada nilai default
    alarmThreshold?: number | null;   // Tidak ada nilai default
    decimalPlaces?: number;
    padding?: number;
    thresholdDirection?: 'above' | 'below';
    mode?: 'numeric' | 'onoff';
    color?: string;
    enableAlert?: boolean;
    suppressAlert?: boolean;
}

export function SensorIndicator({
    x,
    y,
    value,
    w = 100,
    h = 60,
    unit = "",
    warningThreshold,
    alarmThreshold,
    decimalPlaces = 0,
    padding = 5,
    thresholdDirection = 'above',
    mode = 'numeric',
    color: customColor,
    enableAlert = true,
    suppressAlert = false,
}: SensorIndicatorProps) {
    const cx = x + w / 2;
    const cy = y + h / 2;

    const getColorAndText = (): { color: string; display: string } => {
        // ── Jika value null ────────────────────────────────────────────────
        if (value === null) {
            return { color: "#444444", display: "--" };
        }

        // ── Jika customColor diberikan (berguna untuk info non-threshold seperti running hours) ──
        if (customColor) {
            const display = unit ? `${value}${unit}` : String(value);
            return { color: customColor, display };
        }

        // ── Jika value adalah string info status (seperti "Belum Ada API" atau "XX") ──
        if (typeof value === 'string') {
            const upper = value.toUpperCase();
            if (upper.includes("BELUM") || upper.includes("NO API") || upper === "XX" || upper.includes("TIDAK")) {
                return { color: "#ff2222", display: "xx" };
            }
        }


        // ── Mode ON/OFF dengan status khusus ──────────────────────────────
        if (mode === 'onoff') {
            if (typeof value === 'string') {
                switch (value) {
                    case 'on': return { color: "#00cc00", display: "ON" };
                    case 'off': return { color: "#ff2222", display: "OFF" };
                    case 'standby': return { color: "#ffaa00", display: "STANDBY" };
                    case 'maintenance': return { color: "#888888", display: "MAINTENANCE" };
                    default: return { color: "#444444", display: "??" };
                }
            }
            if (typeof value === 'boolean') {
                return value
                    ? { color: "#00cc00", display: "ON" }
                    : { color: "#ff2222", display: "OFF" };
            }
            if (typeof value === 'number') {
                return value === 1
                    ? { color: "#00cc00", display: "ON" }
                    : { color: "#ff2222", display: "OFF" };
            }
        }

        // ── Mode NUMERIC ──────────────────────────────────────────────────
        let numValue = 0;
        if (typeof value === 'number') {
            numValue = value;
        } else if (typeof value === 'string') {
            const parsed = parseFloat(value);
            if (!isNaN(parsed)) {
                numValue = parsed;
            }
        }

        const isAlertActive = enableAlert !== false && suppressAlert !== true;

        // Jika alert tidak diaktifkan, warna tetap hijau
        if (!isAlertActive) {
            const baseValue = numValue.toFixed(decimalPlaces);
            const display = unit ? `${baseValue}${unit}` : baseValue;
            return { color: "#00cc00", display };
        }

        // Jika threshold diberikan, jalankan logika
        let color = "#00cc00"; // default green
        if (thresholdDirection === 'above') {
            if (alarmThreshold !== null && alarmThreshold !== undefined && numValue >= alarmThreshold) color = "#ff2222";
            else if (warningThreshold !== null && warningThreshold !== undefined && numValue >= warningThreshold) color = "#ffaa00";
        } else {
            if (alarmThreshold !== null && alarmThreshold !== undefined && numValue <= alarmThreshold) color = "#ff2222";
            else if (warningThreshold !== null && warningThreshold !== undefined && numValue <= warningThreshold) color = "#ffaa00";
        }

        const baseValue = numValue.toFixed(decimalPlaces);
        const display = unit ? `${baseValue}${unit}` : baseValue;
        return { color, display };
    };

    const { color, display } = getColorAndText();

    const availableW = w - padding * 2;
    const availableH = h - padding * 2;
    const fontSize = Math.max(10, Math.min(
        availableH * 0.75,
        availableW / (display.length * 0.6)
    ));

    return (
        <G>
            <Rect
                x={x} y={y}
                width={w} height={h}
                rx={3}
                fill="#111111"
                stroke={color}
                strokeWidth={2}
            />
            <SvgText
                x={cx} y={cy}
                textAnchor="middle"
                alignmentBaseline="middle"
                fontFamily="'Arial Black', sans-serif"
                fontWeight="900"
                fontSize={fontSize}
                fill={color}
            >
                {display}
            </SvgText>
        </G>
    );
}