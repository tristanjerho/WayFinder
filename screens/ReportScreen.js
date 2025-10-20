// screens/ReportScreen.js
import React, { useState, useCallback } from "react";
import { View, Text, FlatList, Button, StyleSheet } from "react-native";
import { collection, getDocs } from "firebase/firestore";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { db } from "../firebaseConfig";

export default function ReportScreen() {
  const [reports, setReports] = useState([]);
  const navigation = useNavigation();

  const fetchReports = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "reports"));
      const reportsData = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setReports(reportsData);
    } catch (error) {
      console.error("Error fetching reports:", error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchReports();
    }, [])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Community Reports</Text>
      <Button
        title="Add New Report"
        onPress={() => navigation.navigate("ReportForm")}
      />
      <FlatList
        data={reports}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.reportItem}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.desc}>{item.description}</Text>
            <Text style={styles.timestamp}>
              {item.timestamp?.toDate?.().toLocaleString?.() || "No date"}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  header: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  reportItem: {
    backgroundColor: "#f5f5f5",
    padding: 15,
    borderRadius: 10,
    marginVertical: 8,
  },
  title: { fontSize: 16, fontWeight: "bold" },
  desc: { fontSize: 14, color: "#333", marginVertical: 4 },
  timestamp: { fontSize: 12, color: "#777" },
});
