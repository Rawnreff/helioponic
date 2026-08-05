import React from 'react';
import { G, Rect, Circle, Ellipse, Line, Polygon, Path, Text as SvgText, Defs, LinearGradient, Stop, Pattern, ClipPath, Use, Mask } from 'react-native-svg';
/**
 * PipeDefs.tsx
 * Taruh sebagai child PERTAMA di dalam <svg> canvas P&ID. Dipanggil sekali saja.
 *
 * Pattern yang tersedia:
 *   COLD WATER (CYAN):
 *     pipe-flow-h-r-cold  → horizontal, ke KANAN (→)
 *     pipe-flow-h-l-cold  → horizontal, ke KIRI (←)
 *     pipe-flow-v-d-cold  → vertikal, ke BAWAH (↓)
 *     pipe-flow-v-u-cold  → vertikal, ke ATAS (↑)
 *     pipe-flow-bend-h-cold → bend horizontal
 *     pipe-flow-bend-v-cold → bend vertikal
 *
 *   WARM WATER (RED, full):
 *     pipe-flow-h-r-warm  → horizontal, ke KANAN (→)
 *     pipe-flow-h-l-warm  → horizontal, ke KIRI (←)
 *     pipe-flow-v-d-warm  → vertikal, ke BAWAH (↓)
 *     pipe-flow-v-u-warm  → vertikal, ke ATAS (↑)
 *     pipe-flow-bend-h-warm → bend horizontal
 *     pipe-flow-bend-v-warm → bend vertikal
 *
 *   RETURN WATER (RED, half opacity — area → tank):
 *     pipe-flow-h-r-return  → horizontal, ke KANAN (→)
 *     pipe-flow-h-l-return  → horizontal, ke KIRI (←)
 *     pipe-flow-v-d-return  → vertikal, ke BAWAH (↓)
 *     pipe-flow-v-u-return  → vertikal, ke ATAS (↑)
 *     pipe-flow-bend-h-return → bend horizontal
 *     pipe-flow-bend-v-return → bend vertikal
 */
export function PipeDefs({ offset = 0 }: { offset?: number }) {
    return (
        <Defs>

            {/* ─── Gradien metalik — HORIZONTAL (top → bottom) ─────────────────── */}
            <LinearGradient id="pipe-grad-h" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0%" stopColor="#646566" />
                <Stop offset="1%" stopColor="#646566" />
                <Stop offset="18%" stopColor="#959595" />
                <Stop offset="50%" stopColor="#E0E0E0" />
                <Stop offset="100%" stopColor="#666666" />
            </LinearGradient>

            {/* ─── Gradien metalik — VERTIKAL (left → right) ───────────────────── */}
            <LinearGradient id="pipe-grad-v" x1="0" y1="0" x2="1" y2="0">
                <Stop offset="0%" stopColor="#646566" />
                <Stop offset="1%" stopColor="#646566" />
                <Stop offset="18%" stopColor="#959595" />
                <Stop offset="50%" stopColor="#E0E0E0" />
                <Stop offset="100%" stopColor="#666666" />
            </LinearGradient>

            {/* ─── Gradien untuk BEND ──────────────────────────────────────────── */}
            <LinearGradient id="pipe-grad-bend" x1="0" y1="0" x2="1" y2="1">
                <Stop offset="0%" stopColor="#646566" />
                <Stop offset="18%" stopColor="#959595" />
                <Stop offset="50%" stopColor="#E0E0E0" />
                <Stop offset="100%" stopColor="#666666" />
            </LinearGradient>

            {/* ════════════════════════════════════════════════════════════════════
          FLOW PATTERNS — COLD WATER (CYAN/BLUE) #00CCFF
      ════════════════════════════════════════════════════════════════════ */}

            {/* → Horizontal KANAN (COLD) */}
            <Pattern id="pipe-flow-h-r-cold" x={offset} y="0" width="30" height="1"
                patternUnits="userSpaceOnUse">
                <Rect x="0" y="0" width="14" height="1" fill="#00CCFF" opacity="0.5" />
                
            </Pattern>

            {/* ← Horizontal KIRI (COLD) */}
            <Pattern id="pipe-flow-h-l-cold" x={-offset} y="0" width="30" height="1"
                patternUnits="userSpaceOnUse">
                <Rect x="0" y="0" width="14" height="1" fill="#00CCFF" opacity="0.5" />
                
            </Pattern>

            {/* ↓ Vertikal BAWAH (COLD) */}
            <Pattern id="pipe-flow-v-d-cold" x="0" y={offset} width="1" height="30"
                patternUnits="userSpaceOnUse">
                <Rect x="0" y="0" width="1" height="14" fill="#00CCFF" opacity="0.5" />
                
            </Pattern>

            {/* ↑ Vertikal ATAS (COLD) */}
            <Pattern id="pipe-flow-v-u-cold" x="0" y={-offset} width="1" height="30"
                patternUnits="userSpaceOnUse">
                <Rect x="0" y="0" width="1" height="14" fill="#00CCFF" opacity="0.5" />
                
            </Pattern>

            {/* Bend Horizontal (COLD) */}
            <Pattern id="pipe-flow-bend-h-cold" x={offset} y="0" width="30" height="1"
                patternUnits="userSpaceOnUse">
                <Rect x="0" y="0" width="14" height="1" fill="#00CCFF" opacity="0.5" />
                
            </Pattern>

            {/* Bend Vertikal (COLD) */}
            <Pattern id="pipe-flow-bend-v-cold" x="0" y={offset} width="1" height="30"
                patternUnits="userSpaceOnUse">
                <Rect x="0" y="0" width="1" height="14" fill="#00CCFF" opacity="0.5" />
                
            </Pattern>

            {/* ════════════════════════════════════════════════════════════════════
          FLOW PATTERNS — WARM WATER (RED, full) #E00000
          Digunakan untuk jalur supply: tank → CT
      ════════════════════════════════════════════════════════════════════ */}

            {/* → Horizontal KANAN (WARM) */}
            <Pattern id="pipe-flow-h-r-warm" x={offset} y="0" width="30" height="1"
                patternUnits="userSpaceOnUse">
                <Rect x="0" y="0" width="14" height="1" fill="#E00000" opacity="0.6" />
                
            </Pattern>

            {/* ← Horizontal KIRI (WARM) */}
            <Pattern id="pipe-flow-h-l-warm" x={-offset} y="0" width="30" height="1"
                patternUnits="userSpaceOnUse">
                <Rect x="0" y="0" width="14" height="1" fill="#E00000" opacity="0.6" />
                
            </Pattern>

            {/* ↓ Vertikal BAWAH (WARM) */}
            <Pattern id="pipe-flow-v-d-warm" x="0" y={offset} width="1" height="30"
                patternUnits="userSpaceOnUse">
                <Rect x="0" y="0" width="1" height="14" fill="#E00000" opacity="0.6" />
                
            </Pattern>

            {/* ↑ Vertikal ATAS (WARM) */}
            <Pattern id="pipe-flow-v-u-warm" x="0" y={-offset} width="1" height="30"
                patternUnits="userSpaceOnUse">
                <Rect x="0" y="0" width="1" height="14" fill="#E00000" opacity="0.6" />
                
            </Pattern>

            {/* Bend Horizontal (WARM) */}
            <Pattern id="pipe-flow-bend-h-warm" x={offset} y="0" width="30" height="1"
                patternUnits="userSpaceOnUse">
                <Rect x="0" y="0" width="14" height="1" fill="#E00000" opacity="0.6" />
                
            </Pattern>

            {/* Bend Vertikal (WARM) */}
            <Pattern id="pipe-flow-bend-v-warm" x="0" y={offset} width="1" height="30"
                patternUnits="userSpaceOnUse">
                <Rect x="0" y="0" width="1" height="14" fill="#E00000" opacity="0.6" />
                
            </Pattern>

            {/* ════════════════════════════════════════════════════════════════════
          FLOW PATTERNS — RETURN WATER (RED, half opacity) #E00000
          Digunakan untuk jalur return: area → tank
          Opacity pattern = 0.3 (setengah dari warm 0.6)
      ════════════════════════════════════════════════════════════════════ */}

            {/* → Horizontal KANAN (RETURN) */}
            <Pattern id="pipe-flow-h-r-return" x={offset} y="0" width="30" height="1"
                patternUnits="userSpaceOnUse">
                <Rect x="0" y="0" width="14" height="1" fill="#E00000" opacity="0.3" />
                
            </Pattern>

            {/* ← Horizontal KIRI (RETURN) */}
            <Pattern id="pipe-flow-h-l-return" x={-offset} y="0" width="30" height="1"
                patternUnits="userSpaceOnUse">
                <Rect x="0" y="0" width="14" height="1" fill="#E00000" opacity="0.3" />
                
            </Pattern>

            {/* ↓ Vertikal BAWAH (RETURN) */}
            <Pattern id="pipe-flow-v-d-return" x="0" y={offset} width="1" height="30"
                patternUnits="userSpaceOnUse">
                <Rect x="0" y="0" width="1" height="14" fill="#E00000" opacity="0.3" />
                
            </Pattern>

            {/* ↑ Vertikal ATAS (RETURN) */}
            <Pattern id="pipe-flow-v-u-return" x="0" y={-offset} width="1" height="30"
                patternUnits="userSpaceOnUse">
                <Rect x="0" y="0" width="1" height="14" fill="#E00000" opacity="0.3" />
                
            </Pattern>

            {/* Bend Horizontal (RETURN) */}
            <Pattern id="pipe-flow-bend-h-return" x="0" y="0" width="30" height="1"
                patternUnits="userSpaceOnUse">
                <Rect x="0" y="0" width="14" height="1" fill="#E00000" opacity="0.3" />
                
            </Pattern>

            {/* Bend Vertikal (RETURN) */}
            <Pattern id="pipe-flow-bend-v-return" x="0" y="0" width="1" height="30"
                patternUnits="userSpaceOnUse">
                <Rect x="0" y="0" width="1" height="14" fill="#E00000" opacity="0.3" />
                
            </Pattern>

        </Defs>
    );
}