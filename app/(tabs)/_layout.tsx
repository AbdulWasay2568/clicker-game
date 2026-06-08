import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { Platform, useColorScheme } from "react-native";
import { moderateScale } from "react-native-size-matters";

import Colors from "@/constants/Colors";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor:
          Colors[(colorScheme as "light" | "dark") ?? "light"].tint,
        // Disable the static render of the header on web
        // to prevent a hydration error in React Navigation v6.
        headerShown: Platform.OS !== "web",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          headerShown: false,
          title: "Home",
          tabBarIcon: ({ color }) => (
            <Ionicons name="home" size={moderateScale(24)} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="upgrades"
        options={{
          headerShown: false,
          title: "Upgrades",
          tabBarIcon: ({ color }) => (
            <Ionicons
              name="trending-up"
              size={moderateScale(24)}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="managers"
        options={{
          headerShown: false,
          title: "Managers",
          tabBarIcon: ({ color }) => (
            <Ionicons name="people" size={moderateScale(24)} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
