import React from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
  Linking,
} from "react-native";
import { MaterialCommunityIcons, Ionicons } from "@expo/vector-icons";

const hotlines = [
  {
    name: "BAGUIO CITY RISK REDUCTION MANAGEMENT OFFICE (CDRRMO)",
    numbers: ["442-1900", "0927-628-0498", "442-1901", "0999-678-4335", "442-1905"],
  },
  {
    name: "BAGUIO CITY EMERGENCY MEDICAL SERVICES (EMS)",
    numbers: ["442-1911", "0905-555-1911", "442-1901", "0921-320-8052"],
  },
  {
    name: "BAGUIO CITY POLICE OFFICE (BCPO)",
    numbers: ["166", "0998-598-7739", "661-1471", "0917-575-8993"],
  },
  {
    name: "BAGUIO CITY FIRE STATION",
    numbers: ["442-2222", "0912-409-6114"],
  },
];

export default function HotlinesScreen() {
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{item.name}</Text>
      {item.numbers.map((num) => (
        <TouchableOpacity
          key={num}
          onPress={() => Linking.openURL(`tel:${num.replace(/[^0-9]/g, "")}`)}
        >
          <Text style={styles.phoneNumber}>{num}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        {/* Profile Icon */}
        <MaterialCommunityIcons name="account-circle" size={50} color="#4B4B4B" />

        {/* Logo and App Title */}
        <View style={styles.logoContainer}>
          <Image
            source={require("./assets/logo_icon.png")} // replace with your logo
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.appTitle}>WayFinder</Text>
        </View>

        {/* Menu Icon */}
        <TouchableOpacity>
          <Ionicons name="menu" size={45} color="#4B4B4B" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>
          EMERGENCY HOT-LINES <MaterialCommunityIcons name="alarm-light" size={24} />
        </Text>

        <FlatList
          data={hotlines}
          keyExtractor={(item) => item.name}
          renderItem={renderItem}
          scrollEnabled={false} // disable FlatList scroll, ScrollView handles it
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FFFCEB",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",           // vertically centers items
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginTop: 25,
    backgroundColor: "#FFFCEB",
    borderBottomWidth: 2,           // adds bottom border line
    borderBottomColor: "#000000ff",      // light gray
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",           // vertically centers logo & title
  },
  logo: {
    width: 50,
    height: 50,
  },
  appTitle: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#020202ff",
    marginLeft: 8,                  // space between logo and title
  },
  scroll: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "900",
    marginBottom: 12,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#dcdcdc",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    marginTop: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 6,
    color: "#000000ff",
    padding: 4,
    borderRadius: 6,
  },
  phoneNumber: {
    fontSize: 16,
    color: "#0000EE",
    marginBottom: 2,
  },
});
