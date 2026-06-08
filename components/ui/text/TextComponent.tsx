import React from "react";
import { StyleSheet, Text, TextProps } from "react-native";
import { moderateScale } from "react-native-size-matters";
import { COLORS } from "../../../utils/colors";

export type TextSize =
  | "xxs"
  | "xs"
  | "small"
  | "medium"
  | "large"
  | "xl"
  | "2xl";
export type TextColor =
  | "white"
  | "grey"
  | "black"
  | "warning"
  | "danger"
  | "blue";
export type TextAlign = "left" | "center" | "right" | "justify";
export type FontWeight =
  | "light"
  | "normal"
  | "semi-bold"
  | "bold"
  | "extra-bold";

// Map descriptive weights to numeric values
const fontWeightMap: Record<
  FontWeight,
  "300" | "400" | "500" | "600" | "700" | "800" | "900"
> = {
  light: "300",
  normal: "400",
  "semi-bold": "600",
  bold: "700",
  "extra-bold": "800",
};

export interface TextComponentProps extends Omit<TextProps, "style"> {
  children?: React.ReactNode;
  size?: TextSize;
  color?: TextColor;
  align?: TextAlign;
  underline?: boolean;
  weight?: FontWeight;
  onPress?: () => void;
}

const TextComponent: React.FC<TextComponentProps> = ({
  children,
  size = "medium",
  color = "black",
  align = "left",
  underline = false,
  weight,
  onPress,
  ...textProps
}) => {
  const textStyle: any = [
    styles.baseText,
    styles[size],
    styles[`color_${color}`],
    styles[`align_${align}`],
  ];

  // Add underline if specified
  if (underline) {
    textStyle.push({ textDecorationLine: "underline" });
  }

  // Add font weight if specified
  if (weight) {
    textStyle.push({ fontWeight: fontWeightMap[weight] });
  }

  return (
    <Text style={textStyle.filter(Boolean)} onPress={onPress} {...textProps}>
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  baseText: {
    fontFamily: "System",
  },
  // Size styles with automatic font weights
  xxs: {
    fontSize: moderateScale(10),
    fontWeight: "400",
  },
  xs: {
    fontSize: moderateScale(12),
    fontWeight: "400",
  },
  small: {
    fontSize: moderateScale(14),
    fontWeight: "400",
  },
  medium: {
    fontSize: moderateScale(16),
    fontWeight: "700",
  },
  large: {
    fontSize: moderateScale(18),
    fontWeight: "700",
  },
  xl: {
    fontSize: moderateScale(24),
    fontWeight: "700",
  },
  "2xl": {
    fontSize: moderateScale(32),
    fontWeight: "800",
  },
  // Color styles
  color_white: {
    color: COLORS.white,
  },
  color_grey: {
    color: COLORS.gray,
  },
  color_black: {
    color: COLORS.black,
  },
  color_warning: {
    color: COLORS.deepOrange,
  },
  color_danger: {
    color: COLORS.danger,
  },
  color_blue: {
    color: COLORS.primary,
  },
  // Alignment styles
  align_left: {
    textAlign: "left",
  },
  align_center: {
    textAlign: "center",
  },
  align_right: {
    textAlign: "right",
  },
  align_justify: {
    textAlign: "justify",
  },
});

export default TextComponent;
