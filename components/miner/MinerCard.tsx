import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import {
    moderateScale,
    s,
    vs
} from "react-native-size-matters";
import { COLORS } from "../../constants/Colors";
import TextComponent from "../ui/text/TextComponent";

interface MinerCardProps {
  name: string;
  count?: string;
  total?: string;
  progress?: number;
  income?: string;
  level?: number;
  cost: string;
  iconName: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  onUpgrade: () => void;
  variant?: "standard" | "simple";
  disabled?: boolean;
  canAfford?: boolean;
}

const MinerCard: React.FC<MinerCardProps> = ({
  name,
  count,
  total,
  progress,
  income,
  level,
  cost,
  iconName,
  iconColor = COLORS.white as any,
  onUpgrade,
  variant = "standard",
  disabled = false,
  canAfford = true,
}) => {
  const isUpgradable = !disabled && canAfford;

  // Split cost into value and unit for the upgrade button look
  const costParts = cost.split(" ");
  const costValue = costParts[0];
  const costUnit = costParts.slice(1).join(" ");

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onUpgrade}
      disabled={!isUpgradable}
      style={[
        styles.cardContainer,
        variant === "simple" && styles.simpleCard,
        disabled && styles.disabledCard,
        !canAfford && !disabled && styles.unaffordableCard,
      ]}
    >
      {/* Left Icon Section */}
      <View style={styles.leftSection}>
        <View
          style={[
            styles.iconContainer,
            variant === "simple" && styles.simpleIconContainer,
            disabled && styles.disabledIconContainer,
          ]}
        >
          {disabled ? (
            <Ionicons
              name="lock-closed"
              size={moderateScale(32)}
              color="#1F2937"
            />
          ) : (
            <Ionicons
              name={iconName}
              size={
                variant === "simple" ? moderateScale(40) : moderateScale(30)
              }
              color={disabled ? "#6B7280" : iconColor}
            />
          )}
          {!disabled && variant === "standard" && count && total && (
            <View style={styles.countOverlay}>
              <View
                style={[
                  styles.miniProgressBar,
                  { width: `${(parseInt(count) / parseInt(total)) * 100}%` },
                ]}
              />
              <TextComponent size="xxs" color="white" weight="bold">
                {count}/{total}
              </TextComponent>
            </View>
          )}
        </View>
      </View>

      {/* Right Details Section */}
      <View style={styles.rightSection}>
        {disabled ? (
          <View style={styles.lockedContent}>
            <TextComponent
              size="large"
              color={"#4B5563" as any}
              weight="extra-bold"
            >
              {name}
            </TextComponent>
            <TextComponent
              size="medium"
              color={(canAfford ? "#111827" : "rgba(75,85,99,0.6)") as any}
              weight="bold"
            >
              {cost}
            </TextComponent>
          </View>
        ) : (
          <>
            {/* Progress Bar Top */}
            <View style={styles.incomeProgressBarContainer}>
              <View
                style={[
                  styles.incomeProgressFill,
                  {
                    width:
                      variant === "simple" ? "0%" : `${(progress ?? 0) * 100}%`,
                  },
                ]}
              />
              <View style={styles.progressTextRow}>
                <TextComponent size="xxs" color="white" weight="bold">
                  {income || "0"}
                </TextComponent>
                <TextComponent size="xxs" color="white" weight="bold">
                  {variant === "simple" ? "" : "1s"}
                </TextComponent>
              </View>
            </View>

            {/* Info Section */}
            <View style={styles.infoRow}>
              <View style={styles.nameWrapper}>
                <TextComponent
                  size="small"
                  color={"#111827" as any}
                  weight="extra-bold"
                  numberOfLines={2}
                >
                  {name}
                </TextComponent>
              </View>

              {/* Upgrade Button Style */}
              <View
                style={[
                  styles.upgradeButton,
                  !canAfford && styles.insufficientFunds,
                ]}
              >
                <View style={styles.upgradeLeft}>
                  <TextComponent
                    size="medium"
                    color="#000000"
                    weight="extra-bold"
                  >
                    x1
                  </TextComponent>
                  <TextComponent size="xxs" color="#333333" weight="bold">
                    Levels
                  </TextComponent>
                </View>

                <View style={styles.upgradeRight}>
                  <TextComponent
                    size="medium"
                    color="#000000"
                    weight="extra-bold"
                    align="right"
                  >
                    {costValue}
                  </TextComponent>
                  <TextComponent
                    size="xxs"
                    color="#333333"
                    weight="bold"
                    align="right"
                  >
                    {costUnit}
                  </TextComponent>
                </View>
              </View>
            </View>
          </>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: "#FFC107",
    borderRadius: s(15),
    padding: s(8),
    flexDirection: "row",
    marginBottom: vs(12),
    minHeight: vs(95),
    borderBottomWidth: 4,
    borderBottomColor: "#FFA000",
  },
  disabledCard: {
    backgroundColor: "#374151",
    borderBottomColor: "#1F2937",
    opacity: 0.8,
  },
  unaffordableCard: {
    backgroundColor: "#FFD54F",
    borderBottomColor: "#FFB300",
  },
  simpleCard: {
    minHeight: vs(80),
  },
  leftSection: {
    width: s(75),
    justifyContent: "center",
  },
  iconContainer: {
    backgroundColor: "#1F2937",
    width: s(70),
    height: s(80),
    borderRadius: s(12),
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  disabledIconContainer: {
    backgroundColor: "#111827",
  },
  simpleIconContainer: {
    backgroundColor: "#1F2937",
  },
  countOverlay: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: "#111827",
    height: vs(18),
    justifyContent: "center",
    alignItems: "center",
  },
  miniProgressBar: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: "#C69C00", // Darker gold for fill
  },
  rightSection: {
    flex: 1,
    paddingLeft: s(8),
    justifyContent: "space-between",
  },
  lockedContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  incomeProgressBarContainer: {
    backgroundColor: "#374151",
    height: vs(24),
    borderRadius: s(6),
    overflow: "hidden",
    justifyContent: "center",
    marginTop: vs(2),
  },
  incomeProgressFill: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: "#4CAF50",
  },
  progressTextRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: s(8),
    zIndex: 1,
  },
  infoRow: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: vs(5),
  },
  nameWrapper: {
    flex: 0.45,
  },
  upgradeButton: {
    flex: 0.6,
    backgroundColor: "rgba(0,0,0,0.05)",
    borderRadius: s(12),
    flexDirection: "row",
    paddingHorizontal: s(10),
    paddingVertical: vs(6),
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.05)",
  },
  upgradeLeft: {
    alignItems: "flex-start",
  },
  upgradeRight: {
    alignItems: "flex-end",
  },
  insufficientFunds: {
    opacity: 0.4,
  },
});

export default MinerCard;
