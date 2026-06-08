import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import {
    moderateScale,
    moderateVerticalScale,
} from "react-native-size-matters";
import { COLORS } from "../../utils/colors";
import TextComponent from "../ui/text/TextComponent";

interface Option {
  label: string;
  value: string;
}

interface OptionSelectorProps {
  title: string;
  options: Option[];
  selectedValue: string;
  onSelect: (value: string) => void;
}

const OptionSelector: React.FC<OptionSelectorProps> = ({
  title,
  options,
  selectedValue,
  onSelect,
}) => {
  return (
    <View style={styles.container}>
      <TextComponent size="large" color="black">
        {title}
      </TextComponent>
      <View style={styles.optionsContainer}>
        {options.map((option) => (
          <TouchableOpacity
            key={option.value}
            style={[
              styles.optionButton,
              selectedValue === option.value && styles.selectedOption,
            ]}
            onPress={() => onSelect(option.value)}
            activeOpacity={0.7}
          >
            <TextComponent
              size="small"
              color={selectedValue === option.value ? "black" : "grey"}
            >
              {option.label}
            </TextComponent>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: moderateVerticalScale(15),
  },
  optionsContainer: {
    flexDirection: "row",
    gap: moderateScale(10),
  },
  optionButton: {
    flex: 1,
    backgroundColor: COLORS.lightGray,
    borderRadius: moderateScale(12),
    paddingVertical: moderateVerticalScale(15),
    paddingHorizontal: moderateScale(10),
    alignItems: "center",
    borderWidth: 2,
    borderColor: "transparent",
  },
  selectedOption: {
    borderColor: COLORS.primary,
    backgroundColor: "rgba(102, 126, 234, 0.1)",
  },
});

export default OptionSelector;
