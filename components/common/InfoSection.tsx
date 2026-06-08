import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";
import {
    moderateScale,
    moderateVerticalScale,
} from "react-native-size-matters";
import { COLORS } from "../../utils/colors";

// Components
import TextComponent from "../ui/text/TextComponent";

interface InfoSectionProps {
  icon: string;
  iconColor?: string;
  backgroundColor?: string;
  title?: string;
  titleColor?: "white" | "grey" | "black" | "warning" | "danger" | "blue";
  textColor?: "white" | "grey" | "black" | "warning" | "danger" | "blue";
  text: string;
  borderLeftColor?: string; // If not provided, uses iconColor
}

const InfoSection: React.FC<InfoSectionProps> = ({
  icon,
  iconColor = COLORS.success,
  backgroundColor = COLORS.successLight,
  title,
  titleColor = "black",
  textColor = "grey",
  text,
  borderLeftColor,
}) => {
  const finalBorderLeftColor = borderLeftColor || iconColor;

  return (
    <View style={[styles.infoContainer]}>
      <View
        style={[
          styles.infoCard,
          { backgroundColor },
          { borderLeftColor: finalBorderLeftColor },
        ]}
      >
        <Ionicons name={icon as any} size={24} color={iconColor} />
        <View style={styles.contentContainer}>
          {title && (
            <TextComponent size="small" color={titleColor}>
              {title}
            </TextComponent>
          )}
          <TextComponent size="xs" color={textColor}>
            {text}
          </TextComponent>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  infoContainer: {
    backgroundColor: "transparent",
    marginBottom: moderateVerticalScale(10),
  },
  infoCard: {
    flexDirection: "row",
    padding: moderateScale(16),
    borderRadius: moderateScale(12),
    gap: moderateScale(12),
    alignItems: "flex-start",
    backgroundColor: COLORS.successLight,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderLeftWidth: 4,
  },
  contentContainer: {
    flex: 1,
    gap: moderateVerticalScale(4),
  },
});

export default InfoSection;
