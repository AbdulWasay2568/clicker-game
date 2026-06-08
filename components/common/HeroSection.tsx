import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";
import {
    moderateScale,
    moderateVerticalScale,
} from "react-native-size-matters";
import { COLORS } from "../../utils/colors";
import TextComponent from "../ui/text/TextComponent";

type TextColor = "white" | "grey" | "black" | "warning" | "danger" | "blue";

interface HeroSectionProps {
  icon?: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  title: string;
  titleColor?: TextColor;
  subtitle: string;
  subtitleColor?: TextColor;
}

const HeroSection: React.FC<HeroSectionProps> = ({
  icon,
  iconColor = COLORS.primary,
  title,
  titleColor = "black",
  subtitle,
  subtitleColor = "grey",
}) => {
  return (
    <View style={styles.heroSection}>
      {icon && (
        <View style={styles.heroIconContainer}>
          <Ionicons name={icon} size={moderateScale(40)} color={iconColor} />
        </View>
      )}
      <TextComponent size="xl" color={titleColor} align="center">
        {title}
      </TextComponent>
      <TextComponent size="small" color={subtitleColor} align="center">
        {subtitle}
      </TextComponent>
    </View>
  );
};

const styles = StyleSheet.create({
  heroSection: {
    alignItems: "center",
    marginBottom: moderateVerticalScale(30),
    paddingVertical: moderateVerticalScale(20),
    gap: moderateVerticalScale(8),
  },
  heroIconContainer: {
    width: moderateScale(80),
    height: moderateScale(80),
    borderRadius: moderateScale(40),
    backgroundColor: COLORS.overlay,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: moderateVerticalScale(15),
  },
});

export default HeroSection;
