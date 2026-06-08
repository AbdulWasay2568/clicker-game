import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import {
    moderateScale,
    moderateVerticalScale,
} from "react-native-size-matters";
import { DonationItem } from "../../interfaces";
import { COLORS } from "../../utils/colors";
import {
    getDonationItemColor,
    getDonationItemIcon,
} from "../../utils/donationUtils";
import TextComponent from "../ui/text/TextComponent";

interface CauseOption {
  label: string;
  value: string;
  icon?: string;
  color?: string;
}

interface CauseCardsProps {
  title: string;
  options: CauseOption[];
  selectedValue: string | null;
  onSelect: (value: any) => void;
}

const CauseCards: React.FC<CauseCardsProps> = ({
  title,
  options,
  selectedValue,
  onSelect,
}) => {
  const getIcon = (option: CauseOption) => {
    // If icon is provided, use it
    if (option.icon) return option.icon;

    // Otherwise, try to get icon from donationUtils
    if (Object.values(DonationItem).includes(option.value as DonationItem)) {
      return getDonationItemIcon(option.value as DonationItem);
    }

    return "help-circle-outline";
  };

  const getColor = (option: CauseOption) => {
    // If color is provided, use it
    if (option.color) return option.color;

    // Otherwise, try to get color from donationUtils
    if (Object.values(DonationItem).includes(option.value as DonationItem)) {
      return getDonationItemColor(option.value as DonationItem);
    }

    return COLORS.primary;
  };

  // Determine if we should show 2 cards per row (for 2 or 4 options)
  const shouldShowTwoPerRow = options.length === 2 || options.length === 4;
  const cardWidth = shouldShowTwoPerRow ? "48%" : "30%";

  return (
    <View style={styles.container}>
      <TextComponent size="large" color="black">
        {title}
      </TextComponent>
      <View
        style={[styles.causeGrid, shouldShowTwoPerRow && styles.twoPerRowGrid]}
      >
        {options.map((option, index) => {
          const icon = getIcon(option);
          const color = getColor(option);

          return (
            <TouchableOpacity
              key={index}
              style={[
                styles.causeCard,
                { width: cardWidth },
                selectedValue === option.value && styles.selectedCard,
              ]}
              onPress={() => onSelect(option.value)}
              activeOpacity={0.7}
            >
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: color + "20" },
                  selectedValue === option.value && { backgroundColor: color },
                ]}
              >
                <Ionicons
                  name={
                    icon as keyof typeof import("@expo/vector-icons").Ionicons.glyphMap
                  }
                  size={moderateScale(24)}
                  color={selectedValue === option.value ? COLORS.white : color}
                />
              </View>
              <TextComponent
                size="small"
                color={selectedValue === option.value ? "black" : "black"}
                align="center"
              >
                {option.label}
              </TextComponent>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: moderateVerticalScale(20),
    marginBottom: moderateVerticalScale(20),
  },
  causeGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: moderateScale(10),
  },
  causeCard: {
    backgroundColor: COLORS.white,
    borderRadius: moderateScale(12),
    padding: moderateScale(15),
    alignItems: "center",
    borderWidth: 2,
    borderColor: COLORS.mediumGray,
    position: "relative",
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  selectedCard: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.offWhite,
  },
  twoPerRowGrid: {
    justifyContent: "space-around",
  },
  iconContainer: {
    width: moderateScale(50),
    height: moderateScale(50),
    borderRadius: moderateScale(25),
    alignItems: "center",
    justifyContent: "center",
    marginBottom: moderateVerticalScale(10),
  },
});

export default CauseCards;
