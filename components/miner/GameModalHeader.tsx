import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import {
  moderateScale,
  moderateVerticalScale,
} from "react-native-size-matters";
import TextComponent from "../ui/text/TextComponent";

interface GameModalHeaderProps {
  title: string;
  description: string;
  tabs: string[];
  activeTab: string;
  onTabChange: (tab: string) => void;
  onClose?: () => void;
  balance?: string;
}

const GameModalHeader: React.FC<GameModalHeaderProps> = ({
  title,
  description,
  tabs,
  activeTab,
  onTabChange,
  onClose,
  balance = "20.698 million",
}) => {
  const router = useRouter();

  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      router.back();
    }
  };

  return (
    <View style={styles.container}>
      {/* Top Section */}
      <View style={styles.topRow}>
        <View style={styles.titleContainer}>
          <TextComponent
            size="large"
            color="white"
            weight="extra-bold"
            align="center"
          >
            {title}
          </TextComponent>
          <TextComponent size="xxs" color={"#9CA3AF" as any} align="center">
            {description}
          </TextComponent>
        </View>
        <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
          <Ionicons name="close" size={moderateScale(24)} color="white" />
        </TouchableOpacity>
      </View>

      {/* Tabs Section */}
      <View style={styles.tabsContainer}>
        {tabs.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, isActive && styles.activeTab]}
              onPress={() => onTabChange(tab)}
            >
              <View style={styles.tabContent}>
                {tab === "Money" && (
                  <Ionicons
                    name="logo-usd"
                    size={moderateScale(16)}
                    color={isActive ? "#FFC107" : "white"}
                    style={styles.tabIcon}
                  />
                )}
                {tab === "Investors" && (
                  <Ionicons
                    name="cube-outline"
                    size={moderateScale(16)}
                    color={isActive ? "#FFC107" : "white"}
                    style={styles.tabIcon}
                  />
                )}
                {tab === "Megatoken" && (
                  <Ionicons
                    name="flash"
                    size={moderateScale(16)}
                    color={isActive ? "#FFC107" : "white"}
                    style={styles.tabIcon}
                  />
                )}
                <TextComponent
                  size="small"
                  color={(isActive ? "white" : "#9CA3AF") as any}
                  weight="bold"
                >
                  {tab}
                </TextComponent>
              </View>
              {isActive && <View style={styles.activeUnderline} />}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Balance Section */}
      <View style={styles.balanceContainer}>
        <View style={styles.balanceBadge}>
          <Ionicons
            name="logo-usd"
            size={moderateScale(14)}
            color="#4CAF50"
            style={styles.coinIcon}
          />
          <TextComponent size="medium" color="white" weight="extra-bold">
            {balance}
          </TextComponent>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#111827",
    paddingTop: moderateVerticalScale(20),
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.05)",
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: moderateScale(20),
    marginBottom: moderateVerticalScale(15),
  },
  titleContainer: {
    flex: 1,
    alignItems: "center",
  },
  closeButton: {
    position: "absolute",
    right: moderateScale(20),
    backgroundColor: "rgba(255,255,255,0.05)",
    padding: moderateScale(5),
    borderRadius: moderateScale(20),
  },
  tabsContainer: {
    flexDirection: "row",
    paddingHorizontal: moderateScale(10),
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: moderateVerticalScale(12),
    position: "relative",
  },
  activeTab: {},
  tabContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  tabIcon: {
    marginRight: moderateScale(6),
  },
  activeUnderline: {
    position: "absolute",
    bottom: 0,
    width: "60%",
    height: 3,
    backgroundColor: "#FFC107",
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },
  balanceContainer: {
    paddingVertical: moderateVerticalScale(15),
    alignItems: "center",
    backgroundColor: "#1F2937",
  },
  balanceBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.3)",
    paddingHorizontal: moderateScale(20),
    paddingVertical: moderateVerticalScale(8),
    borderRadius: moderateScale(20),
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
  },
  coinIcon: {
    marginRight: moderateScale(8),
  },
});

export default GameModalHeader;
