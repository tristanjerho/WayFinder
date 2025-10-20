import React from "react";
import { SafeAreaView, ScrollView, View, Text, Image, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export default function NearbyScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            <MaterialCommunityIcons name="hospital-building" size={24} /> Hospitals
          </Text>
          <View style={styles.cardRow}>
            <View style={styles.card}>
              <Image
                source={{ uri: "https://i.imgur.com/8t1eG0N.jpg" }}
                style={styles.image}
              />
              <Text style={styles.cardTitle}>Notre Dame Hospital</Text>
              <Text>25 Main Building, Gen Luna Rd, Baguio</Text>
            </View>

            <View style={styles.card}>
              <Image
                source={{ uri: "https://i.imgur.com/p3CkhnW.jpg" }}
                style={styles.image}
              />
              <Text style={styles.cardTitle}>Saint Louis Heart Medical</Text>
              <Text>CHBX+R4P, Assumption Rd, Baguio</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            <MaterialCommunityIcons name="police-badge" size={24} /> Police Stations
          </Text>
          <View style={styles.cardRow}>
            <View style={styles.card}>
              <Image
                source={{ uri: "https://i.imgur.com/WtI8mpP.jpg" }}
                style={styles.image}
              />
              <Text style={styles.cardTitle}>Tourist Police Unit</Text>
              <Text>Clemente, Shanum St, Baguio</Text>
            </View>

            <View style={styles.card}>
              <Image
                source={{ uri: "https://i.imgur.com/sZeq7x8.jpg" }}
                style={styles.image}
              />
              <Text style={styles.cardTitle}>Police Station No.8</Text>
              <Text>Kennon Road</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FFFCEB" },
  scroll: { padding: 16 },
  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 24, fontWeight: "900", marginBottom: 12 },
  cardRow: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  card: { backgroundColor: "#eee", borderRadius: 16, padding: 8, width: "48%" },
  image: { width: "100%", height: 120, borderRadius: 12, marginBottom: 8 },
  cardTitle: { fontWeight: "700" },
});
