import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import {
    moderateScale,
    moderateVerticalScale,
} from "react-native-size-matters";
import { COLORS } from "../../utils/colors";
import TextComponent from "../ui/text/TextComponent";

interface DateInputProps {
  label: string;
  value: string | null;
  placeholder?: string;
  onPress: () => void;
  icon?: keyof typeof import("@expo/vector-icons").Ionicons.glyphMap;
  iconColor?: string;
}

const DateInput: React.FC<DateInputProps> = ({
  label,
  value,
  placeholder = "Select date",
  onPress,
  icon = "calendar-outline",
  iconColor = COLORS.gray,
}) => {
  return (
    <View style={styles.container}>
      <TextComponent size="medium" color="black">
        {label}
      </TextComponent>
      <TouchableOpacity style={styles.dateContainer} onPress={onPress}>
        <Ionicons
          name={icon}
          size={20}
          color={iconColor}
          style={styles.dateIcon}
        />
        <TextComponent size="xs" color={value ? "black" : "grey"}>
          {value || placeholder}
        </TextComponent>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: moderateVerticalScale(20),
  },
  dateContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.offWhite,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: moderateScale(8),
    paddingHorizontal: moderateScale(15),
    paddingVertical: moderateVerticalScale(12),
    minHeight: moderateVerticalScale(50),
  },
  dateIcon: {
    marginRight: moderateScale(10),
  },
});

export default DateInput;
