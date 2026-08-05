import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import Svg from 'react-native-svg';

// Import all custom P&ID components from the pid/ folder
import { PipeDefs } from './pid/PipeDefs';
import { PipeH, PipeV } from './pid/Pipe';
import PipeBend from './pid/PipeBend';
import { PipeT } from './pid/PipeT';
import PumpMotor from './pid/PumpMotor';
import VerticalValve from './pid/VerticalValve';
import Tank from './pid/Tank';
import ChemicalDosingTank from './pid/ChemicalDosingTank';
import { LevelIndicator } from './pid/LevelIndicator';
import { TankFrame } from './pid/TankFrame';
import { SensorIndicator } from './pid/SensorIndicator';
import SensorCard from './pid/SensorCard';
import CurlyLettuce from './pid/CurlyLettuce';
import InfoCard from './pid/InfoCard';
import TitleCard from './pid/TitleCard';
import DashedLine from './pid/DashedLine';
import CustomLine from './pid/Line';
import LabelComponent from './pid/TextLabel';
import { DeviceLabel } from './pid/DeviceLabel';
import SubmersiblePump from './pid/SubmersiblePump';

// --- CONFIGURABLE CANVAS SIZE ---
const CANVAS_WIDTH = 380;
const CANVAS_HEIGHT = 550; // <-- UBAH TINGGI CANVAS DI SINI (CONTOH: 800, 1000, 1500, DLL)

interface PIDDiagramProps {
  plantStatus?: string;
}

export default function PIDDiagram({ plantStatus = "SEHAT" }: PIDDiagramProps) {
  const [flowOffset, setFlowOffset] = useState(0);

  useEffect(() => {
    let animationFrameId: number;
    let lastTime = Date.now();
    const tick = () => {
      const now = Date.now();
      const delta = now - lastTime;
      lastTime = now;
      // Move flow pattern by 15 units per second (0.015 units per millisecond)
      setFlowOffset((prev) => (prev + delta * 0.015) % 30);
      animationFrameId = requestAnimationFrame(tick);
    };
    animationFrameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <ScrollView style={styles.scrollWrapper} contentContainerStyle={styles.scrollContent}>
      <View style={styles.canvasContainer}>
        {/* SVG Canvas for P&ID */}
        <Svg viewBox={`0 0 ${CANVAS_WIDTH} ${CANVAS_HEIGHT}`} width="100%" height={CANVAS_HEIGHT}>
          {/* Definisi Pattern & Aliran Air */}
          <PipeDefs offset={flowOffset} />

          <SubmersiblePump x={165} y={330} size={50} />
          {/* 1. Pipes (Pipa H & V) */}
          {/* <PipeH x={20} y={40} w={150} h={12} on={true} dir="right" type="cold" /> */}
          {/* <PipeH x={20} y={70} w={150} h={12} on={true} dir="left" type="warm" /> */}
          <PipeV x={64} y={335} w={6} h={270} on={true} dir="up" type="cold" />
          <PipeV x={124} y={382} w={6} h={170} on={true} dir="up" type="cold" />
          <PipeV x={184} y={382} w={6} h={170} on={true} dir="up" type="cold" />
          <PipeV x={244} y={382} w={6} h={170} on={true} dir="up" type="cold" />
          <PipeV x={175} y={265} w={6} h={82} on={true} dir="up" type="cold" />
          <PipeV x={345} y={205} w={6} h={30} on={true} dir="up" type="cold" />
          <PipeV x={52} y={208} w={6} h={73} on={true} dir="down" type="cold" />
          <PipeH x={85} y={316} w={15} h={6} on={true} dir="right" type="cold" />
          <PipeH x={195} y={246} w={140} h={6} on={true} dir="right" type="cold" />
          <PipeH x={305} y={187} w={30} h={6} on={true} dir="right" type="cold" />
          <PipeH x={75} y={295} w={25} h={6} on={true} dir="right" type="cold" />

          {/* 2. Pipe Bends & T-Pipes */}
          <PipeBend x={62} y={315} size={25} angle={90} />
          <PipeBend x={172} y={245} size={25} angle={90} />
          <PipeBend x={330} y={230} size={25} angle={270} />
          <PipeBend x={330} y={185} size={25} angle={180} />
          <PipeBend x={50} y={185} size={25} angle={90} />
          <PipeBend x={50} y={280} size={25} angle={0} />

          {/* 3. Pumps & Valves */}
          <PumpMotor x={98} y={430} size={60} on={true} />
          <PumpMotor x={158} y={430} size={60} on={true} />
          <PumpMotor x={218} y={430} size={60} on={true} />
          <PumpMotor x={38} y={430} size={60} on={true} />
          
          {/* <VerticalValve x={110} y={260} size={70} angle={0} /> */}

          <CurlyLettuce x={65} y={145} size={50} />
          <CurlyLettuce x={115} y={145} size={50} />
          <CurlyLettuce x={165} y={145} size={50} />
          <CurlyLettuce x={215} y={145} size={50} />
          <CurlyLettuce x={265} y={145} size={50} />

          {/* 4. Tanks & Level Indicators */}
          <ChemicalDosingTank x={110} y={570} w={40} h={40} id="doseTankA" />
          <ChemicalDosingTank x={170} y={570} w={40} h={40} id="doseTankB" />
          <ChemicalDosingTank x={230} y={570} w={40} h={40} id="doseTankPHDown" />
          <LevelIndicator x={92} y={282} value={65} w={196} h={96} minThreshold={30} warningThreshold={60} type="cold" hasStroke={true} rx={20} />
          <LevelIndicator x={62} y={168} value={65} w={252} h={52} minThreshold={30} warningThreshold={60} type="cold" hasStroke={false} rx={0} />
          <LevelIndicator x={117} y={570} value={100} w={25} h={30} minThreshold={30} warningThreshold={60} type="cold" hasStroke={false} rx={0} />
          <LevelIndicator x={177} y={570} value={100} w={25} h={30} minThreshold={30} warningThreshold={60} type="dark-red" hasStroke={false} rx={0} />
          <LevelIndicator x={237} y={570} value={100} w={25} h={30} minThreshold={30} warningThreshold={60} type="green-yellow" hasStroke={false} rx={0} />
          <TankFrame x={90} y={280} w={200} h={100} strokeColor="#546E7A" strokeWidth={5} />
          <TankFrame x={65} y={180} w={250} h={40} strokeColor="#546E7A" strokeWidth={5} rx={0} />

          {/* 5. Sensors & Data Cards */}
          <SensorIndicator x={108} y={345} value={58} w={50} h={25} unit="%" warningThreshold={60} alarmThreshold={50} mode="numeric" />
          <SensorIndicator x={163} y={345} value={6.8} w={50} h={25} unit="pH" warningThreshold={60} alarmThreshold={50} mode="numeric" />
          <SensorIndicator x={218} y={345} value={558} w={50} h={25} unit="ppm" warningThreshold={60} alarmThreshold={50} mode="numeric" />
          <SensorCard x={27} y={-60} w={100} h={60} title="DEVICE STATUS" value={"AUTO"} unit="" colorType="blue" />
          <SensorCard x={137} y={-60} w={100} h={60} title="DOSING A" value={"OFF"} unit="" colorType="blue" />
          <SensorCard x={247} y={-60} w={100} h={60} title="DOSING B" value={"OFF"} unit="" colorType="blue" />
          <SensorCard x={27} y={10} w={100} h={60} title="LETTUCE HEALTH" value={plantStatus} unit="" colorType="blue" />
          <SensorCard x={137} y={10} w={100} h={60} title="DOSING PH DOWN" value={"OFF"} unit="" colorType="blue" />
          <SensorCard x={247} y={10} w={100} h={60} title="RAW WATER" value={"OFF"} unit="" colorType="blue" />
          {/* <InfoCard x={20} y={200} width={150} height={110} title="POMPA STATUS" subtitle="Monitoring Pompa" lines={["P1: AKTIF (AUTO)", "P2: MATI (MANUAL)", "FLOW: NORMAL"]} /> */}

          {/* 6. Lines, Labels & Device Status Indicators */}
          {/* <DashedLine x={20} y={200} w={150} h={0} strokeWidth={2.5} color="#38bdf8" />
          <DashedLine x={200} y={730} w={0} h={40} strokeWidth={2.5} color="#ff9900" />
          <CustomLine x={20} y={800} size={150} direction={0} arrow="end" strokeWidth={3} color="#00E676" />
          <CustomLine x={200} y={800} size={60} direction={90} arrow="both" strokeWidth={3} color="#29B6F6" /> */}
          <LabelComponent text="PH DOWN" x={105} y={600} w={50} h={20} hasBorder={true} bgColor="#031923" />
          <LabelComponent text="NUTRI A" x={165} y={600} w={50} h={20} hasBorder={true} bgColor="#031923" />
          <LabelComponent text="NUTRI B" x={225} y={600} w={50} h={20} hasBorder={true} bgColor="#031923" />
          <LabelComponent text="RAW WATER" x={40} y={600} w={60} h={20} hasBorder={true} bgColor="#031923" />

        </Svg>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollWrapper: {
    backgroundColor: '#ffffff', // Plain white background for scroll view
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  scrollContent: {
    padding: 12,
    paddingBottom: 24,
  },
  canvasContainer: {
    backgroundColor: '#ffffff', // Plain white background for SVG canvas
    borderRadius: 12,
    overflow: 'hidden',
  },
});
