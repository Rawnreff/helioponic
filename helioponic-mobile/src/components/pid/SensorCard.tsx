import React from 'react';
import { G, Rect, Circle, Ellipse, Line, Polygon, Path, Text as SvgText, Defs, LinearGradient, Stop, Pattern, ClipPath, Use, Mask, TSpan } from 'react-native-svg';



interface SensorCardProps {
    x?: number;
    y?: number;
    width?: number;
    title: string;
    value?: string | number;
    unit?: string;
    values?: { value: string | number; unit?: string }[];
    colorType?: "blue" | "green";
}

const SensorCard: React.FC<SensorCardProps> = ({
    x = 0,
    y = 0,
    width = 200,
    title,
    value,
    unit,
    values,
    colorType = "blue",
}) => {

    const pillColors = {
        blue: { light: "#0B3B60", dark: "#1e3a5f" },
        green: { light: "#0b5228", dark: "#1a3a1a" },
    };


    const cardBorderColor = "#94a3b8";
    const valueTextColor = "#f8fafc";
    const cardBg = "#1e293b";

    const padding = 10;
    const pillHeight = 34;
    const pillY = padding;
    const valueY = pillY + pillHeight + 32;
    const cardHeight = valueY + 24;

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

    let displayContent: React.ReactNode;
    if (values && values.length > 0) {
        const parts = values.map((item) => {
            const valStr = formatSensorValue(item.value);
            if (valStr === "xx") return "xx";
            return `${valStr}${item.unit ? " " + item.unit : ""}`;
        });
        displayContent = <TSpan>{parts.join(" / ")}</TSpan>;
    } else {
        const valStr = formatSensorValue(value);
        displayContent = (
            <TSpan>
                {valStr}
                {valStr !== "xx" && unit ? " " + unit : ""}
            </TSpan>
        );
    }

    const isOffline = (value && typeof value === "string" && (value.toUpperCase().includes("API") || value.toUpperCase().includes("TIDAK") || value.toUpperCase() === "XX")) ||
        (values && values.some(v => typeof v.value === "string" && (v.value.toUpperCase().includes("API") || v.value.toUpperCase().includes("TIDAK") || v.value.toUpperCase() === "XX")));
    const isOff = value === "OFF";
    const isOn = value === "ON" || value === "HEATING" || value === "COOLING" || value === "STERIL";
    const isStandby = value === "STANDBY";

    const displayFontSize = "28";

    let displayTextColor = valueTextColor;
    if (isOffline) {
        displayTextColor = "#ff2222"; // Red color for missing/dead/unconfigured API data (xx)
    } else if (isOff) {
        displayTextColor = "#ff2222";
    } else if (isOn) {
        displayTextColor = "#00cc00";
    } else if (isStandby) {
        displayTextColor = "#ffaa00";
    }

    return (
        <G transform={`translate(${x}, ${y})`}>
            <Rect
                x={0}
                y={0}
                width={width}
                height={cardHeight}
                fill={cardBg}
                stroke={cardBorderColor}
                strokeWidth={1.5}
                rx={2}
            />
            <Rect
                x={padding}
                y={pillY}
                width={width - padding * 2}
                height={pillHeight}
                rx={pillHeight / 2}
            />
            <SvgText
                x={width / 2}
                y={pillY + pillHeight / 2}
                alignmentBaseline="middle"
                textAnchor="middle"
                fontSize="13"
                fontWeight="bold"
                fill="white"
                fontFamily="sans-serif"
            >
                {title}
            </SvgText>
            <SvgText
                x={width / 2}
                y={valueY}
                alignmentBaseline="middle"
                textAnchor="middle"
                fontSize={displayFontSize}
                fontWeight="bold"
                fill={displayTextColor}
                fontFamily="sans-serif"
            >
                {displayContent}
            </SvgText>
        </G>
    );
};

export default SensorCard;