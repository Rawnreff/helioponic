import React from 'react';
import { G, Rect, Text as SvgText, TSpan } from 'react-native-svg';

interface SensorCardProps {
    x?: number;
    y?: number;
    width?: number;
    w?: number;
    height?: number;
    h?: number;
    title: string;
    value?: string | number;
    unit?: string;
    values?: { value: string | number; unit?: string }[];
    colorType?: "blue" | "green";
}

const SensorCard: React.FC<SensorCardProps> = ({
    x = 0,
    y = 0,
    width,
    w,
    height,
    h,
    title,
    value,
    unit,
    values,
    colorType = "blue",
}) => {
    const cardWidth = w ?? width ?? 140;
    const cardHeight = h ?? height ?? Math.round(cardWidth * 0.65);

    const pillColors = {
        blue: { light: "#0B3B60", dark: "#1e3a5f" },
        green: { light: "#0b5228", dark: "#1a3a1a" },
    };

    const cardBorderColor = "#94a3b8";
    const valueTextColor = "#f8fafc";
    const cardBg = "#1e293b";

    const padding = Math.max(4, Math.min(10, cardWidth * 0.06));
    const pillY = padding;
    const pillHeight = Math.max(18, Math.min(cardHeight * 0.38, cardWidth * 0.25));
    const pillWidth = cardWidth - padding * 2;
    const pillRadius = pillHeight / 2;

    // Safety margin to keep text strictly within the rounded edges ("lengkungan")
    const safePillTextWidth = Math.max(20, pillWidth - pillHeight * 0.85);

    // Dynamic Title Font Size calculation
    const baseTitleFontSize = Math.max(8, Math.min(pillHeight * 0.55, cardWidth * 0.1));
    const charFactor = 0.68;
    const estimatedTitleWidth = title.length * baseTitleFontSize * charFactor;
    const titleFontSize = estimatedTitleWidth > safePillTextWidth
        ? Math.max(7, baseTitleFontSize * (safePillTextWidth / estimatedTitleWidth))
        : baseTitleFontSize;
    const needsTitleSqueeze = estimatedTitleWidth > safePillTextWidth;

    // Value Area Position & Dynamic Font Size
    const remainingH = Math.max(10, cardHeight - pillY - pillHeight - padding);
    const valueY = pillY + pillHeight + remainingH * 0.62;

    const formatSensorValue = (val: string | number | undefined) => {
        if (val === undefined || val === null) return "";
        if (typeof val === "number") {
            return val.toFixed(1);
        }
        const valStr = String(val);
        const parsed = Number(valStr);
        if (!isNaN(parsed) && valStr.trim() !== "" && valStr.includes(".")) {
            return parsed.toFixed(1);
        }
        const lower = valStr.toLowerCase();
        if (lower === "belum ada api" || lower === "xx") {
            return "xx";
        }
        return val;
    };

    let displayStr = "";
    if (values && values.length > 0) {
        const parts = values.map((item) => {
            const valStr = formatSensorValue(item.value);
            if (valStr === "xx") return "xx";
            return `${valStr}${item.unit ? " " + item.unit : ""}`;
        });
        displayStr = parts.join(" / ");
    } else {
        const valStr = formatSensorValue(value);
        displayStr = `${valStr}${valStr !== "xx" && unit ? " " + unit : ""}`;
    }

    const baseValueFontSize = Math.max(10, Math.min(remainingH * 0.58, cardWidth * 0.22));
    const estimatedValueWidth = displayStr.length * baseValueFontSize * 0.62;
    const safeValueTextWidth = cardWidth - padding * 2.5;
    const valueFontSize = estimatedValueWidth > safeValueTextWidth
        ? Math.max(8, baseValueFontSize * (safeValueTextWidth / estimatedValueWidth))
        : baseValueFontSize;
    const needsValueSqueeze = estimatedValueWidth > safeValueTextWidth;

    const upperVal = String(value ?? "").toUpperCase();
    const isOffline = (value && typeof value === "string" && (upperVal.includes("API") || upperVal === "XX")) ||
        (values && values.some(v => typeof v.value === "string" && (v.value.toUpperCase().includes("API") || v.value.toUpperCase() === "XX")));
    const isDisease = upperVal === "OFF" || upperVal === "OFFLINE" || upperVal.includes("BERCAK") || upperVal.includes("EMBUN") || upperVal.includes("BUSUK") || upperVal.includes("TIPBURN") || upperVal.includes("SAKIT") || upperVal.includes("DISEASE");
    const isHealthy = upperVal === "ON" || upperVal === "ONLINE" || upperVal === "AUTO" || upperVal === "HEATING" || upperVal === "COOLING" || upperVal === "STERIL" || upperVal === "SEHAT" || upperVal === "HEALTHY" || upperVal === "NORMAL";
    const isStandby = upperVal === "STANDBY" || upperVal.includes("NO PLANT") || upperVal.includes("NOT DETECTED") || upperVal.includes("TIDAK");

    let displayTextColor = valueTextColor;
    if (isOffline || isDisease) {
        displayTextColor = "#ff2222";
    } else if (isHealthy) {
        displayTextColor = "#00cc00";
    } else if (isStandby) {
        displayTextColor = "#ffaa00";
    }

    const headerColor = pillColors[colorType]?.light ?? pillColors.blue.light;

    return (
        <G transform={`translate(${x}, ${y})`}>
            {/* Outer Card */}
            <Rect
                x={0}
                y={0}
                width={cardWidth}
                height={cardHeight}
                fill={cardBg}
                stroke={cardBorderColor}
                strokeWidth={1.5}
                rx={6}
            />
            {/* Header Pill */}
            <Rect
                x={padding}
                y={pillY}
                width={pillWidth}
                height={pillHeight}
                fill={headerColor}
                rx={pillRadius}
            />
            {/* Title Text (Auto-scaling & curve-confined) */}
            <SvgText
                x={cardWidth / 2}
                y={pillY + pillHeight / 2}
                alignmentBaseline="middle"
                textAnchor="middle"
                fontSize={titleFontSize}
                fontWeight="bold"
                fill="white"
                fontFamily="sans-serif"
                {...(needsTitleSqueeze ? { textLength: safePillTextWidth, lengthAdjust: "spacingAndGlyphs" } : {})}
            >
                {title}
            </SvgText>
            {/* Value Text (Auto-scaling) */}
            <SvgText
                x={cardWidth / 2}
                y={valueY}
                alignmentBaseline="middle"
                textAnchor="middle"
                fontSize={valueFontSize}
                fontWeight="bold"
                fill={displayTextColor}
                fontFamily="sans-serif"
                {...(needsValueSqueeze ? { textLength: safeValueTextWidth, lengthAdjust: "spacingAndGlyphs" } : {})}
            >
                <TSpan>{displayStr}</TSpan>
            </SvgText>
        </G>
    );
};

export default SensorCard;