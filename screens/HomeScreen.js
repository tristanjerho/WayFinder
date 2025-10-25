// screens/HomeScreen.js
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ActivityIndicator,
  FlatList,
  StyleSheet,
  SafeAreaView,
  Image,
  TouchableOpacity,
} from "react-native";
import { MaterialCommunityIcons, Ionicons } from "@expo/vector-icons";
import { collection, onSnapshot } from "firebase/firestore";
import { db, auth } from "../firebaseConfig";
import { signOut } from "firebase/auth";

export default function HomeScreen() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Live updates from Firestore
  useEffect(() => {
    console.log("Connecting to Firestore...");
    const unsubscribe = onSnapshot(
      collection(db, "reports"),
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        console.log("Fetched reports:", data);
        setReports(data);
        setLoading(false);
      },
      (error) => {
        console.error("Error fetching reports:", error);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  // ✅ Show loading spinner while fetching
  if (loading) {
    return (
      <SafeAreaView style={styles.safe}>
        <Header />
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#000" />
          <Text>Loading reports...</Text>
        </View>
      </SafeAreaView>
    );
  }

  // ✅ No reports yet
  if (reports.length === 0) {
    return (
      <SafeAreaView style={styles.safe}>
        <Header />
        <View style={styles.center}>
          <Text>No reports found yet.</Text>
        </View>
      </SafeAreaView>
    );
  }

  // ✅ Show the list of reports
  return (
    <SafeAreaView style={styles.safe}>
      <Header />
      <View style={styles.container}>
        <Text style={styles.headerText}>🗺️ Recent Reports</Text>
        <FlatList
          data={reports}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.type}>{item.type}</Text>
              <Text style={styles.location}>{item.location}</Text>
              <Text style={styles.description}>{item.description}</Text>
              <Text style={styles.timestamp}>
                {item.timestamp?.toDate
                  ? item.timestamp.toDate().toLocaleString()
                  : "No date"}
              </Text>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

// ✅ Header with Logout Button
function Header() {
  return (
    <View style={styles.header}>
      <MaterialCommunityIcons name="account-circle" size={50} color="#4B4B4B" />
      <View style={styles.logoContainer}>
        <Image
          source={require("../assets/logo_icon.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.appTitle}>WayFinder</Text>
      </View>
      <TouchableOpacity
        onPress={() => {
          console.log("Logging out...");
          signOut(auth)
            .then(() => {
              console.log("Signed out successfully!");
            })
            .catch((error) => {
              console.error("Error signing out:", error);
            });
        }}
      >
        <Ionicons name="log-out-outline" size={40} color="#4B4B4B" />
      </TouchableOpacity>
    </View>
  );
}

// ✅ Styles
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FFFCEB",
  },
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
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    flex: 1,
    backgroundColor: "#FFFCEB",
    padding: 20,
  },
  headerText: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  type: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#D9534F",
  },
  location: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 4,
  },
  description: {
    fontSize: 14,
    marginTop: 4,
  },
  timestamp: {
    fontSize: 12,
    color: "#555",
    marginTop: 6,
  },
});
