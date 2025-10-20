// screens/ReportFormScreen.js
import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert, StyleSheet } from "react-native";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebaseConfig";
import { useNavigation } from "@react-navigation/native";

export default function ReportFormScreen() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const navigation = useNavigation();

  const handleSubmit = async () => {
    if (!title.trim() || !description.trim()) {
      Alert.alert("Error", "Please fill out all fields");
      return;
    }

    try {
      await addDoc(collection(db, "reports"), {
        title,
        description,
        timestamp: serverTimestamp(),
      });
      Alert.alert("Success", "Report added successfully!");
      setTitle("");
      setDescription("");
      navigation.goBack();
    } catch (error) {
      console.error("Error adding report:", error);
      Alert.alert("Error", "Failed to add report");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Submit a Report</Text>
      <TextInput
        style={styles.input}
        placeholder="Report Title"
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        style={[styles.input, styles.multiline]}
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={4}
      />
      <Button title="Submit Report" onPress={handleSubmit} color="#007bff" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  header: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
    backgroundColor: "#f9f9f9",
  },
  multiline: { height: 100, textAlignVertical: "top" },
});
