import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";
import {
    moderateScale,
    moderateVerticalScale,
} from "react-native-size-matters";
import ButtonComponent from "../ui/button/ButtonComponent";
import TextComponent from "../ui/text/TextComponent";

interface UpgradeCardProps {
  title: string;
  description: string;
  cost: string;
  iconName: keyof typeof Ionicons.glyphMap;
  onBuy: () => void;
}

const UpgradeCard: React.FC<UpgradeCardProps> = ({
  title,
  description,
  cost,
  iconName,
  onBuy,
}) => {
  return (
    <View style={styles.container}>
      {/* Icon Section */}
      <View style={styles.iconWrapper}>
        <View style={styles.platform}>
          <Ionicons name={iconName} size={moderateScale(32)} color="#00BCD4" />
        </View>
      </View>

      {/* Info Section */}
      <View style={styles.infoContainer}>
        <TextComponent size="small" color="white" weight="extra-bold">
          {title}
        </TextComponent>
        <TextComponent size="xxs" color={"#9CA3AF" as any} weight="bold">
          {description}
        </TextComponent>
        <View style={styles.costRow}>
          <Ionicons
            name="logo-usd"
            size={moderateScale(12)}
            color="#4CAF50"
            style={styles.costIcon}
          />
          <TextComponent
            size="small"
            color={"#4CAF50" as any}
            weight="extra-bold"
          >
            {cost}
          </TextComponent>
        </View>
      </View>

      {/* Action Button */}
      <ButtonComponent
        buttonText="BUY"
        onPress={onBuy}
        variant="primary"
        size="small"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#1F2937",
    borderRadius: moderateScale(15),
    padding: moderateScale(12),
    flexDirection: "row",
    alignItems: "center",
    marginBottom: moderateVerticalScale(10),
    height: moderateVerticalScale(95),
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  iconWrapper: {
    marginRight: moderateScale(12),
  },
  platform: {
    width: moderateScale(65),
    height: moderateScale(65),
    borderRadius: moderateScale(12),
    backgroundColor: "#111827",
    justifyContent: "center",
    alignItems: "center",
    borderBottomWidth: 3,
    borderBottomColor: "#000",
  },
  infoContainer: {
    flex: 1,
    justifyContent: "center",
  },
  costRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: moderateVerticalScale(4),
  },
  costIcon: {
    marginRight: moderateScale(2),
  },
});

export default UpgradeCard;
