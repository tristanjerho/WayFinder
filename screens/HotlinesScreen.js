import React from "react";
import { SafeAreaView, ScrollView, View, Text, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export default function HotlinesScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>
          EMERGENCY{"\n"}HOT-LINES <MaterialCommunityIcons name="alarm-light" size={24} />
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            BAGUIO CITY RISK REDUCTION MANAGEMENT OFFICE (CDRRMO)
          </Text>
          <Text>442-1900 | 0927-628-0498</Text>
          <Text>442-1901 | 0999-678-4335</Text>
          <Text>442-1905</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            BAGUIO CITY EMERGENCY MEDICAL SERVICES (EMS)
          </Text>
          <Text>442-1911 | 0905-555-1911</Text>
          <Text>442-1901 | 0921-320-8052</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>BAGUIO CITY POLICE OFFICE (BCPO)</Text>
          <Text>166 | 0998-598-7739</Text>
          <Text>661-1471 | 0917-575-8993</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>BAGUIO CITY FIRE STATION</Text>
          <Text>442-2222 | 0912-409-6114</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FFFCEB" },
  scroll: { padding: 16 },
  title: { fontSize: 24, fontWeight: "900", marginBottom: 12, textAlign: "center" },
  card: {
    backgroundColor: "#dcdcdc",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  cardTitle: { fontWeight: "700", marginBottom: 6 },
});
