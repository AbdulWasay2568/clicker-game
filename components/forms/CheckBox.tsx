import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import {
  moderateScale,
  moderateVerticalScale,
} from "react-native-size-matters";
import { COLORS } from "../../utils/colors";
import TextComponent from "../ui/text/TextComponent";

interface CheckBoxProps {
  checked: boolean;
  onPress: () => void;
  text?: string;
  textColor?: "white" | "grey" | "black" | "warning" | "danger" | "blue";
  checkboxColor?: string;
  size?: "small" | "medium" | "large";
}

const CheckBox: React.FC<CheckBoxProps> = ({
  checked,
  onPress,
  text,
  textColor = "black",
  checkboxColor = COLORS.primary,
  size = "medium",
}) => {
  const sizeMap = {
    small: 18,
    medium: 24,
    large: 32,
  };

  const checkboxSize = sizeMap[size];
  const iconSize = checkboxSize * 0.6;

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View
        style={[
          styles.checkbox,
          {
            width: moderateScale(checkboxSize),
            height: moderateScale(checkboxSize),
            borderRadius: moderateScale(6),
            borderColor: checkboxColor,
            backgroundColor: checked ? checkboxColor : COLORS.white,
          },
        ]}
      >
        {checked && (
          <Ionicons name="checkmark" size={iconSize} color={COLORS.white} />
        )}
      </View>

      {text && (
        <TextComponent size="small" color={textColor}>
          {text}
        </TextComponent>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(12),
    paddingVertical: moderateVerticalScale(8),
  },
  checkbox: {
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default CheckBox;
