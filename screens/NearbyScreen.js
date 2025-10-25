import React from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { MaterialCommunityIcons, Ionicons } from "@expo/vector-icons";

export default function NearbyScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <MaterialCommunityIcons name="account-circle" size={50} color="#4B4B4B" />
        <View style={styles.logoContainer}>
          <Image
            source={require("./assets/logo_icon.png")} // replace with your logo
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.appTitle}>WayFinder</Text>
        </View>
        <TouchableOpacity>
          <Ionicons name="menu" size={45} color="#4B4B4B" />
        </TouchableOpacity>
      </View>
      <View style={styles.headerLine} />

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            <MaterialCommunityIcons name="hospital-building" size={24} /> Hospitals
          </Text>
          <View style={styles.cardRow}>
            <View style={styles.card}>
              <Image
                source={require("./assets/notredame.png")}
                style={styles.image}
              />
              <Text style={styles.cardTitle}>Notre Dame Hospital</Text>
              <Text>25 Main Building, Gen Luna Rd, Baguio</Text>
            </View>

            <View style={styles.card}>
              <Image
                source={require("./assets/slu.png")}
                style={styles.image}
              />
              <Text style={styles.cardTitle}>Saint Louis University Heart Medical</Text>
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
                source={require("./assets/Tpolice.png")}
                style={styles.image}
              />
              <Text style={styles.cardTitle}>Tourist Police Unit</Text>
              <Text>Clemente, Shanum St, Baguio</Text>
            </View>

            <View style={styles.card}>
              <Image
                source={require("./assets/8police.png")}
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
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginTop: 25,
    backgroundColor: "#FFFCEB",
    borderBottomWidth: 2,
    borderBottomColor: "#000000",
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  logo: {
    width: 50,
    height: 50,
  },
  appTitle: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#020202ff",
    marginLeft: 8,

  },
  scroll: { padding: 16 },
  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 24, fontWeight: "900", marginBottom: 12 },
  cardRow: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  card: { backgroundColor: "#eee", borderRadius: 16, padding: 8, width: "48%" },
  image: { width: "100%", height: 120, borderRadius: 12, marginBottom: 8 },
  cardTitle: { fontWeight: "700" },
});
