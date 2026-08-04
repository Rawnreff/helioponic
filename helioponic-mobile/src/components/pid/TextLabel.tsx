import React from 'react';
import { G, Rect, Circle, Ellipse, Line, Polygon, Path, Text as SvgText, Defs, LinearGradient, Stop, Pattern, ClipPath, Use, Mask } from 'react-native-svg';


type Props = {
    text: string;
    x?: number;
    y?: number;
    w?: number;
    h?: number;
    hasBorder?: boolean;
    fontSize?: number;
    bgColor?: string; // tambahan opsi warna background
};

const LabelComponent: React.FC<Props> = ({
    text,
    x = 0,
    y = 0,
    w = 200,
    h = 60,
    hasBorder = false,
    fontSize: customFontSize,
    bgColor,
}) => {
    const padding = 8;

    if (w < 20 || h < 20 || !text) return null;

    const availableWidth = w - padding * 2;
    const availableHeight = h - padding * 2;

    const fontSizeByWidth = (availableWidth / text.length) * 1.2;
    const fontSizeByHeight = availableHeight * 0.9;
    let autoFontSize = Math.min(fontSizeByWidth, fontSizeByHeight);
    autoFontSize = Math.min(autoFontSize, 80);
    autoFontSize = Math.max(autoFontSize, 8);

    const fontSize = customFontSize ?? autoFontSize;

    // Tentukan warna background
    const defaultBg = "#1e293b";
    const fillColor = bgColor ?? defaultBg;

    return (
        <G>
            {hasBorder && (
                <Rect
                    x={x}
                    y={y}
                    width={w}
                    height={h}
                    fill={fillColor}
                    rx={2}
                />
            )}
            {hasBorder && (
                <Rect
                    x={x}
                    y={y}
                    width={w}
                    height={h}
                    fill="none"
                    stroke={"#38bdf8"}
                    strokeWidth="3"
                    rx={2}
                />
            )}
            <SvgText
                x={x + w / 2}
                y={y + h / 2}
                alignmentBaseline="middle"
                textAnchor="middle"
                fontSize={fontSize}
                fontFamily="Arial Black, sans-serif"
                fontWeight="900"
                fill={"#f1f5f9"}
            >
                {text}
            </SvgText>
        </G>
    );
};

export default LabelComponent;