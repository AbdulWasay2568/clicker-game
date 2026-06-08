export const COLORS = {
  // Brand Colors
  primary: "#4F46E5", // Modern Indigo
  secondary: "#7C3AED", // Elegant Violet
  tertiary: "#0EA5E9", // Ocean Blue

  // Status Colors
  success: "#10B981", // Emerald Green
  danger: "#EF4444", // Soft Red
  warning: "#F59E0B", // Amber
  info: "#3B82F6", // Sky Blue

  // Neutral Palette
  black: "#111827", // Near Black
  white: "#FFFFFF",
  gray: "#6B7280", // Slate Gray
  mediumGray: "#9CA3AF",
  lightGray: "#F3F4F6",
  offWhite: "#F9FAFB",
  border: "#E5E7EB",

  // Additional Accents
  deepOrange: "#F97316",
  surface: "#FFFFFF",
  background: "#F9FAFB",
};

const tintColorLight = COLORS.primary;
const tintColorDark = COLORS.white;

export default {
  light: {
    text: COLORS.black,
    background: COLORS.white,
    tint: tintColorLight,
    tabIconDefault: COLORS.gray,
    tabIconSelected: tintColorLight,
    primary: COLORS.primary,
    secondary: COLORS.secondary,
    tertiary: COLORS.tertiary,
    success: COLORS.success,
    danger: COLORS.danger,
    warning: COLORS.warning,
    border: COLORS.border,
  },
  dark: {
    text: COLORS.white,
    background: COLORS.black,
    tint: tintColorDark,
    tabIconDefault: COLORS.gray,
    tabIconSelected: tintColorDark,
    primary: COLORS.primary,
    secondary: COLORS.secondary,
    tertiary: COLORS.tertiary,
    success: COLORS.success,
    danger: COLORS.danger,
    warning: COLORS.warning,
    border: "#374151",
  },
};
