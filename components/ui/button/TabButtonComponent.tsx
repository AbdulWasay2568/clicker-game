import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import {
  moderateScale,
  moderateVerticalScale,
} from "react-native-size-matters";
import TextComponent from "../text/TextComponent";

interface TabButtonComponentProps {
  activeTab: string;
  onTabPress: (tab: string) => void;
  tabLabels: string[];
}

const TabButtonComponent: React.FC<TabButtonComponentProps> = ({
  activeTab,
  onTabPress,
  tabLabels,
}) => {
  const getIcon = (label: string, isActive: boolean) => {
    const color = isActive ? "#00E5FF" : "white";
    const size = moderateScale(18);

    switch (label) {
      case "Money":
        return <Ionicons name="logo-usd" size={size} color={color} />;
      case "Investors":
        return <Ionicons name="cube-outline" size={size} color={color} />;
      case "Megatoken":
        return <Ionicons name="flash" size={size} color={color} />;
      default:
        return null;
    }
  };

  return (
    <View style={styles.tabContainer}>
      {tabLabels.map((label) => {
        const isActive = activeTab === label;
        return (
          <TouchableOpacity
            key={label}
            style={[styles.tabButton, isActive && styles.activeTab]}
            onPress={() => onTabPress(label)}
          >
            <View style={styles.tabContent}>
              {getIcon(label, isActive)}
              <TextComponent
                size="small"
                color={isActive ? "white" : ("#9CA3AF" as any)}
                weight="bold"
                align="center"
              >
                {label}
              </TextComponent>
            </View>
            {isActive && <View style={styles.activeUnderline} />}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  tabContainer: {
    flexDirection: "row",
    backgroundColor: "#1F2937",
    paddingHorizontal: moderateScale(10),
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.05)",
  },
  tabButton: {
    flex: 1,
    alignItems: "center",
    paddingVertical: moderateVerticalScale(12),
    position: "relative",
  },
  activeTab: {
    backgroundColor: "rgba(0, 229, 255, 0.05)",
  },
  tabContent: {
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: moderateVerticalScale(4),
  },
  activeUnderline: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: 3,
    backgroundColor: "#00E5FF",
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },
});

export default TabButtonComponent;
