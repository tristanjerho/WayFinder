// App.js
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import { Ionicons } from "@expo/vector-icons";

// Import screens
import HomeScreen from "./screens/HomeScreen";
import MapScreen from "./screens/MapScreen";
import HotlinesScreen from "./screens/HotlinesScreen";
import NearbyScreen from "./screens/NearbyScreen";
import ReportScreen from "./screens/ReportScreen";
import ReportFormScreen from "./screens/ReportFormScreen";

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function ReportStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Reports" component={ReportScreen} />
      <Stack.Screen
        name="ReportForm"
        component={ReportFormScreen}
        options={{ title: "Add Report" }}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            let iconName;
            switch (route.name) {
              case "Home":
                iconName = "home-outline";
                break;
              case "Map":
                iconName = "map-outline";
                break;
              case "Hotlines":
                iconName = "call-outline";
                break;
              case "Nearby":
                iconName = "location-outline";
                break;
              case "Report":
                iconName = "alert-circle-outline";
                break;
            }
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: "#007bff",
          tabBarInactiveTintColor: "gray",
          headerShown: false,
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Map" component={MapScreen} />
        <Tab.Screen name="Hotlines" component={HotlinesScreen} />
        <Tab.Screen name="Nearby" component={NearbyScreen} />
        <Tab.Screen
          name="Report"
          component={ReportStack}
          options={{ headerShown: false }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
