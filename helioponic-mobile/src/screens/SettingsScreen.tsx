import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Switch,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import Slider from "@react-native-community/slider";
import { useSensorStore } from "../store/sensorStore";
import { useAuth } from "../context/AuthContext";
import { SectionHeader } from "../components/SectionHeader";
import { Colors } from "../context/ThemeContext";
import { sensorsApi } from "../lib/apiClient";

function formatPh(value: number) {
  return value.toFixed(1);
}

function formatTds(value: number) {
  return `${Math.round(value)} ppm`;
}

export default function SettingsScreen() {
  const { activeDeviceId } = useAuth();
  const sensorOverride = useSensorStore((s) => s.sensorOverride);
  const latestReading = useSensorStore((s) => s.latestReading);
  const rawLatestReading = useSensorStore((s) => s.rawLatestReading);
  const setSensorOverride = useSensorStore((s) => s.setSensorOverride);
  const [overrideSaving, setOverrideSaving] = useState(false);

  const effectivePh = sensorOverride.active
    ? sensorOverride.current_ph
    : (latestReading?.current_ph ?? sensorOverride.current_ph);
  const effectiveTds = sensorOverride.active
    ? sensorOverride.tds_value
    : (latestReading?.tds_value ?? sensorOverride.tds_value);

  const rawPh = rawLatestReading?.current_ph;
  const rawTds = rawLatestReading?.tds_value;

  const sendSensorOverride = useCallback(
    async (active: boolean, current_ph?: number, tds_value?: number) => {
      setOverrideSaving(true);
      try {
        await sensorsApi.override({
          device_id: activeDeviceId || "HELIO_001",
          active,
          current_ph,
          tds_value,
        });
      } catch (error: any) {
        Alert.alert(
          "Override failed",
          error?.message || "Unable to send override command",
        );
      } finally {
        setOverrideSaving(false);
      }
    },
    [activeDeviceId],
  );

  const handleToggleOverride = async (active: boolean) => {
    setSensorOverride({ active });
    if (active) {
      await sendSensorOverride(
        active,
        sensorOverride.current_ph,
        sensorOverride.tds_value,
      );
    } else {
      await sendSensorOverride(active);
    }
  };

  const handlePhChange = (value: number) => {
    setSensorOverride({ current_ph: value });
  };

  const handleTdsChange = (value: number) => {
    setSensorOverride({ tds_value: value });
  };

  const handlePhComplete = async (value: number) => {
    if (!sensorOverride.active) return;
    await sendSensorOverride(true, value, sensorOverride.tds_value);
  };

  const handleTdsComplete = async (value: number) => {
    if (!sensorOverride.active) return;
    await sendSensorOverride(true, sensorOverride.current_ph, value);
  };

  const infoText = sensorOverride.active
    ? "Manual override is active. Dashboard and analytics will reflect pH/TDS values from this screen."
    : "Manual override is off. pH/TDS will display the actual sensor values from the device.";

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <SectionHeader
          icon="settings"
          colors={[Colors.primaryGreen, Colors.waterTeal]}
          title="Settings"
          badge="Live"
        />
        <Text style={styles.screenSubtitle}>
          Manual pH/TDS override for prototype testing
        </Text>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.cardIconWrap}>
              <Ionicons name="flask" size={18} color={Colors.primaryGreen} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>Sensor Override</Text>
              <Text style={styles.cardSubtitle}>
                Override pH and TDS while keeping ultrasonic real.
              </Text>
            </View>
            <Switch
              trackColor={{ false: "#D1D5DB", true: Colors.primaryGreen }}
              thumbColor={sensorOverride.active ? "#FFFFFF" : "#FFFFFF"}
              value={sensorOverride.active}
              onValueChange={handleToggleOverride}
            />
          </View>
          <Text style={styles.cardText}>{infoText}</Text>
          <View style={styles.statRow}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Effective pH</Text>
              <Text style={styles.statValue}>
                {effectivePh != null ? formatPh(effectivePh) : "--"}
              </Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Effective TDS</Text>
              <Text style={styles.statValue}>
                {effectiveTds != null ? formatTds(effectiveTds) : "--"}
              </Text>
            </View>
          </View>
          {rawPh != null && rawTds != null && sensorOverride.active && (
            <View style={styles.rawRow}>
              <Text style={styles.rawLabel}>Actual sensor values remain:</Text>
              <Text style={styles.rawValue}>
                pH {formatPh(rawPh)} · TDS {formatTds(rawTds)}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.sliderCard}>
          <Text style={styles.sliderTitle}>pH Target</Text>
          <View style={styles.sliderValueRow}>
            <Text style={styles.sliderValue}>
              {formatPh(sensorOverride.current_ph)}
            </Text>
            <Text style={styles.sliderHint}>4.0 - 10.0</Text>
          </View>
          <Slider
            style={styles.slider}
            minimumValue={4.0}
            maximumValue={10.0}
            step={0.1}
            value={sensorOverride.current_ph}
            minimumTrackTintColor={Colors.accentGreen}
            maximumTrackTintColor={"#E5E7EB"}
            thumbTintColor={Colors.primaryGreen}
            onValueChange={handlePhChange}
            onSlidingComplete={handlePhComplete}
            disabled={!sensorOverride.active}
          />
          <Text style={styles.sliderHintText}>
            Adjust the displayed pH value for prototype testing.
          </Text>
        </View>

        <View style={styles.sliderCard}>
          <Text style={styles.sliderTitle}>TDS Target</Text>
          <View style={styles.sliderValueRow}>
            <Text style={styles.sliderValue}>
              {formatTds(sensorOverride.tds_value)}
            </Text>
            <Text style={styles.sliderHint}>50 - 500 ppm</Text>
          </View>
          <Slider
            style={styles.slider}
            minimumValue={50}
            maximumValue={500}
            step={1}
            value={sensorOverride.tds_value}
            minimumTrackTintColor={Colors.waterTeal}
            maximumTrackTintColor={"#E5E7EB"}
            thumbTintColor={Colors.waterTeal}
            onValueChange={handleTdsChange}
            onSlidingComplete={handleTdsComplete}
            disabled={!sensorOverride.active}
          />
          <Text style={styles.sliderHintText}>
            Adjust the displayed TDS value for prototype testing.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background, marginBottom: 50 },
  content: { padding: 20, paddingBottom: 32, },
  card: {
    backgroundColor: "#FFF",
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 22,
    elevation: 5,
  },
  cardHeader: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
  cardIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 16,
    backgroundColor: Colors.primaryGreen + "1A",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  cardSubtitle: { fontSize: 13, color: Colors.textSecondary, lineHeight: 18 },
  cardText: {
    fontSize: 13,
    lineHeight: 20,
    color: Colors.textSecondary,
    marginBottom: 18,
  },
  screenSubtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: 20,
    lineHeight: 18,
  },
  statRow: { flexDirection: "row", justifyContent: "space-between" },
  statBox: {
    flex: 1,
    backgroundColor: Colors.primaryGreen + "0F",
    borderRadius: 18,
    padding: 16,
    marginRight: 10,
  },
  statLabel: { fontSize: 12, color: Colors.textSecondary, marginBottom: 6 },
  statValue: { fontSize: 18, fontWeight: "800", color: Colors.textPrimary },
  rawRow: {
    marginTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
    paddingTop: 12,
  },
  rawLabel: { fontSize: 12, color: Colors.textSecondary, marginBottom: 4 },
  rawValue: { fontSize: 13, color: Colors.textPrimary, fontWeight: "700" },
  sliderCard: {
    backgroundColor: "#FFF",
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 4,
  },
  sliderTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: Colors.textPrimary,
    marginBottom: 10,
  },
  sliderValueRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  sliderValue: { fontSize: 20, fontWeight: "800", color: Colors.textPrimary },
  sliderHint: { fontSize: 12, color: Colors.textSecondary },
  slider: { width: "100%", height: 40 },
  sliderHintText: { fontSize: 12, color: Colors.textSecondary, marginTop: 10 },
});
