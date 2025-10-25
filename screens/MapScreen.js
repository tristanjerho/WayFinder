// screens/MapScreen.js
import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  ActivityIndicator,
  SafeAreaView,
  Image,
  TouchableOpacity,
  Text,
} from "react-native";
import MapView, { Marker } from "react-native-maps";
import * as Location from "expo-location";
import { MaterialCommunityIcons, Ionicons } from "@expo/vector-icons";

export default function MapScreen() {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        alert("Permission to access location was denied");
        return;
      }

      let userLocation = await Location.getCurrentPositionAsync({});
      setLocation(userLocation.coords);
      setLoading(false);
    })();
  }, []);

  if (loading) {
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

        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#0000ff" />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <MaterialCommunityIcons name="account-circle" size={50} color="#4B4B4B" />
        <View style={styles.logoContainer}>
          <Image
            source={require("./assets/logo_icon.png")}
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

      <MapView
        style={styles.map}
        region={{
          latitude: location.latitude,
          longitude: location.longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
        showsUserLocation={true}
      >
        <Marker
          coordinate={{
            latitude: location.latitude,
            longitude: location.longitude,
          }}
          title="You are here"
          description="This is your current location"
        />
      </MapView>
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
  map: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
