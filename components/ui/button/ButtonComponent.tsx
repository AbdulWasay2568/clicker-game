import { Ionicons } from "@expo/vector-icons";
import {
    ActivityIndicator,
    FlexAlignType,
    StyleSheet,
    TouchableOpacity,
    View,
} from "react-native";
import {
    moderateScale,
    moderateVerticalScale,
} from "react-native-size-matters";
import { COLORS } from "../../../utils/colors";
import TextComponent from "../text/TextComponent";

interface ButtonComponentProps {
  onPress: () => void;
  buttonText: string;
  variant?: "primary" | "secondary" | "success" | "danger" | "warning";
  size?: "xs" | "small" | "medium" | "large";
  icon?: string;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  floating?: boolean;
  alignSelf?: FlexAlignType;
}

const ButtonComponent: React.FC<ButtonComponentProps> = ({
  onPress,
  buttonText,
  variant = "primary",
  size = "medium",
  icon,
  loading = false,
  disabled = false,
  fullWidth = false,
  floating = false,
  alignSelf: alignSelfProp,
}) => {
  const getButtonStyle = () => {
    const baseStyle = [styles.button];

    // Variant styles
    switch (variant) {
      case "primary":
        baseStyle.push(styles.primaryButton);
        break;
      case "secondary":
        baseStyle.push(styles.secondaryButton);
        break;
      case "success":
        baseStyle.push(styles.successButton);
        break;
      case "danger":
        baseStyle.push(styles.dangerButton);
        break;
      case "warning":
        baseStyle.push(styles.warningButton);
        break;
    }

    // Size styles
    switch (size) {
      case "xs":
        baseStyle.push(styles.xsButton);
        break;
      case "small":
        baseStyle.push(styles.smallButton);
        break;
      case "medium":
        baseStyle.push(styles.mediumButton);
        break;
      case "large":
        baseStyle.push(styles.largeButton);
        break;
    }

    // Full width
    if (fullWidth) {
      baseStyle.push(styles.fullWidthButton);
    }

    // Floating
    if (floating) {
      baseStyle.push(styles.floatingButton);
    }

    // Disabled state
    if (disabled || loading) {
      baseStyle.push(styles.disabledButton);
    }

    // Custom alignSelf if provided
    if (alignSelfProp) {
      baseStyle.push({ alignSelf: alignSelfProp } as any);
    }

    return baseStyle;
  };

  const getTextColor = (): "white" | "black" => {
    if (variant === "secondary") {
      return "black";
    }
    return "white";
  };

  const getTextSize = (): "xxs" | "xs" | "small" | "medium" | "large" => {
    switch (size) {
      case "xs":
        return "xs";
      case "small":
        return "small";
      case "medium":
        return "medium";
      case "large":
        return "large";
      default:
        return "medium";
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      style={getButtonStyle()}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      <View style={styles.buttonContent}>
        {loading ? (
          <ActivityIndicator
            size="small"
            color={variant === "secondary" ? COLORS.primary : COLORS.white}
            style={styles.loadingIndicator}
          />
        ) : icon ? (
          <Ionicons
            name={icon as any}
            size={
              size === "xs"
                ? 12
                : size === "small"
                  ? 16
                  : size === "large"
                    ? 24
                    : 20
            }
            color={variant === "secondary" ? COLORS.primary : COLORS.white}
            style={styles.buttonIcon}
          />
        ) : null}
        <TextComponent
          color={getTextColor()}
          size={getTextSize()}
          align="center"
        >
          {buttonText}
        </TextComponent>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: moderateScale(15),
    alignItems: "center",
    justifyContent: "center",
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: moderateScale(8),
  },
  buttonIcon: {
    // Icon margin handled by gap in buttonContent
  },
  loadingIndicator: {
    // Loading margin handled by gap in buttonContent
  },

  // Variant styles
  primaryButton: {
    backgroundColor: COLORS.primary,
  } as any,
  secondaryButton: {
    backgroundColor: COLORS.white,
    borderWidth: 2,
    borderColor: COLORS.primary,
  } as any,
  successButton: {
    backgroundColor: COLORS.success,
  } as any,
  dangerButton: {
    backgroundColor: COLORS.danger,
  } as any,
  warningButton: {
    backgroundColor: COLORS.warning,
  } as any,

  // Size styles
  xsButton: {
    paddingVertical: moderateVerticalScale(6),
    paddingHorizontal: moderateScale(8),
    minWidth: moderateScale(70),
  } as any,
  smallButton: {
    paddingVertical: moderateVerticalScale(8),
    paddingHorizontal: moderateScale(12),
    minWidth: moderateScale(110),
  } as any,
  mediumButton: {
    paddingVertical: moderateVerticalScale(15),
    paddingHorizontal: moderateScale(30),
    minWidth: moderateScale(150),
  } as any,
  largeButton: {
    paddingVertical: moderateVerticalScale(18),
    paddingHorizontal: moderateScale(40),
    minWidth: moderateScale(200),
  } as any,

  // Full width
  fullWidthButton: {
    width: "100%",
    alignSelf: "stretch",
  } as any,

  // Floating button
  floatingButton: {
    position: "absolute",
    bottom: moderateVerticalScale(30),
    left: moderateScale(20),
    right: moderateScale(20),
  } as any,

  // Disabled state
  disabledButton: {
    opacity: 0.6,
    shadowOpacity: 0.05,
    elevation: 1,
  } as any,

  // Text styles
  buttonText: {
    fontWeight: "700",
    textAlign: "center",
  },
  primaryText: {
    color: COLORS.white,
  } as any,
  secondaryText: {
    color: COLORS.primary,
  } as any,
  successText: {
    color: "white",
  } as any,
  dangerText: {
    color: "white",
  } as any,

  // Size text styles
  smallText: {
    fontSize: moderateScale(14),
  } as any,
  mediumText: {
    fontSize: moderateScale(16),
  } as any,
  largeText: {
    fontSize: moderateScale(18),
  } as any,

  // Disabled text
  disabledText: {
    opacity: 0.7,
  } as any,
});

export default ButtonComponent;
