import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";
import {
    moderateScale,
    moderateVerticalScale,
} from "react-native-size-matters";
import TextComponent from "../ui/text/TextComponent";

interface EmptyStateProps {
  icon?: keyof typeof import("@expo/vector-icons").Ionicons.glyphMap;
  iconColor?: string;
  iconSize?: number;
  title: string;
  subtitle: string;
  containerStyle?: any;
}

const EmptyState: React.FC<EmptyStateProps> = ({
  icon = "heart-outline",
  iconColor = "#ccc",
  iconSize = 60,
  title,
  subtitle,
  containerStyle,
}) => {
  return (
    <View style={[styles.container, containerStyle]}>
      <Ionicons name={icon} size={iconSize} color={iconColor} />
      <TextComponent size="large" color="black" align="center">
        {title}
      </TextComponent>
      <TextComponent size="small" color="grey" align="center">
        {subtitle}
      </TextComponent>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: moderateVerticalScale(40),
    paddingHorizontal: moderateScale(20),
    gap: moderateVerticalScale(10),
  },
});

export default EmptyState;
