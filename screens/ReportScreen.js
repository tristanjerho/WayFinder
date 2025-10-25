// screens/ReportScreen.js
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
} from "react-native";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { useNavigation } from "@react-navigation/native";
import { db } from "../firebaseConfig";
import { Ionicons } from "@expo/vector-icons";

export default function ReportScreen() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

  // ✅ Real-time Firestore listener
  useEffect(() => {
    const q = query(collection(db, "reports"), orderBy("timestamp", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const reportData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setReports(reportData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator size="large" color="#000" />
        <Text>Loading reports...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>📢 Community Reports</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate("ReportForm")}
        >
          <Ionicons name="add-circle-outline" size={30} color="#007AFF" />
          <Text style={styles.addButtonText}>Add Report</Text>
        </TouchableOpacity>
      </View>

      {reports.length === 0 ? (
        <View style={styles.emptyState}>
          <Text>No reports yet. Be the first to add one!</Text>
        </View>
      ) : (
        <FlatList
          data={reports}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.title}>{item.title || "Untitled Report"}</Text>
              <Text style={styles.desc}>{item.description || "No description"}</Text>
              <Text style={styles.timestamp}>
                {item.timestamp?.toDate
                  ? item.timestamp.toDate().toLocaleString()
                  : "No date"}
              </Text>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFCEB", padding: 16 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  headerText: { fontSize: 22, fontWeight: "bold", color: "#000" },
  addButton: { flexDirection: "row", alignItems: "center" },
  addButtonText: {
    fontSize: 16,
    marginLeft: 5,
    color: "#007AFF",
    fontWeight: "bold",
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  title: { fontSize: 18, fontWeight: "bold", color: "#D9534F" },
  desc: { fontSize: 14, color: "#333", marginTop: 4 },
  timestamp: { fontSize: 12, color: "#777", marginTop: 6 },
});
