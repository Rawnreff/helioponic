import React from 'react';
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
import InfoCard from './pid/InfoCard';
import TitleCard from './pid/TitleCard';
import DashedLine from './pid/DashedLine';
import CustomLine from './pid/Line';
import LabelComponent from './pid/TextLabel';
import { DeviceLabel } from './pid/DeviceLabel';

// --- CONFIGURABLE CANVAS SIZE ---
const CANVAS_WIDTH = 380;
const CANVAS_HEIGHT = 550; // <-- UBAH TINGGI CANVAS DI SINI (CONTOH: 800, 1000, 1500, DLL)

export default function PIDDiagram() {
  return (
    <ScrollView style={styles.scrollWrapper} contentContainerStyle={styles.scrollContent}>
      <View style={styles.canvasContainer}>
        {/* SVG Canvas for P&ID */}
        <Svg viewBox={`0 0 ${CANVAS_WIDTH} ${CANVAS_HEIGHT}`} width="100%" height={CANVAS_HEIGHT}>
          {/* Definisi Pattern & Aliran Air */}
          <PipeDefs />

          {/* 1. Pipes (Pipa H & V) */}
          <PipeH x={20} y={40} w={150} h={12} on={true} dir="right" type="cold" />
          <PipeH x={20} y={70} w={150} h={12} on={true} dir="left" type="warm" />
          <PipeV x={200} y={30} w={12} h={100} on={true} dir="down" type="cold" />
          <PipeV x={230} y={30} w={12} h={100} on={true} dir="up" type="return" />

          {/* 2. Pipe Bends & T-Pipes */}
          <PipeBend x={20} y={110} size={40} angle={90} />
          <PipeBend x={80} y={110} size={40} angle={180} />
          <PipeT x={140} y={190} armLength={30} thickness={12} direction="down" />
          <PipeT x={280} y={190} armLength={30} thickness={12} direction="right" />

          {/* 3. Pumps & Valves */}
          <PumpMotor x={20} y={260} size={70} on={true} />
          <VerticalValve x={110} y={260} size={70} angle={0} />

          {/* 4. Tanks & Level Indicators */}
          <Tank x={20} y={380} size={1} tankColor="#9ca3af" />
          <ChemicalDosingTank x={120} y={370} width={65} height={120} id="doseTankA" />
          <LevelIndicator x={210} y={370} value={65} w={35} h={120} minThreshold={30} warningThreshold={60} type="cold" />
          <TankFrame x={270} y={370} w={55} h={120} label="Reservoir" strokeColor="#546E7A" />

          {/* 5. Sensors & Data Cards */}
          <SensorIndicator x={20} y={530} value={6.8} w={80} h={35} unit=" pH" warningThreshold={8} alarmThreshold={9} mode="numeric" />
          <SensorCard x={120} y={530} width={110} title="WATER PH" value={6.82} unit="" colorType="blue" />
          <InfoCard x={20} y={600} width={150} height={110} title="POMPA STATUS" subtitle="Monitoring Pompa" lines={["P1: AKTIF (AUTO)", "P2: MATI (MANUAL)", "FLOW: NORMAL"]} />
          <TitleCard x={190} y={600} width={160} height={70} title="HELIOPONIC CONTROL SYSTEM" fontSize={12} color="#1E293B" />

          {/* 6. Lines, Labels & Device Status Indicators */}
          <DashedLine x={20} y={750} w={150} h={0} strokeWidth={2.5} color="#38bdf8" />
          <DashedLine x={200} y={730} w={0} h={40} strokeWidth={2.5} color="#ff9900" />
          <CustomLine x={20} y={800} size={150} direction={0} arrow="end" strokeWidth={3} color="#00E676" />
          <CustomLine x={200} y={800} size={60} direction={90} arrow="both" strokeWidth={3} color="#29B6F6" />
          <LabelComponent text="PH DOWN CHAMBER" x={20} y={890} w={140} h={30} hasBorder={true} bgColor="#38bdf820" />
          <DeviceLabel x={180} y={880} name="INLET VALVE" on={true} hz={50} w={90} h={60} />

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
