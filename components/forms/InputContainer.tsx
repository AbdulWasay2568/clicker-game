import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
    StyleSheet,
    TextInput,
    TextInputProps,
    TouchableOpacity,
    View,
} from "react-native";
import { COLORS } from "../../utils/colors";
import TextComponent from "../ui/text/TextComponent";

interface InputContainerProps extends Omit<TextInputProps, "style"> {
  label: string;
  text?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  showPasswordToggle?: boolean;
  showPassword?: boolean;
  onTogglePassword?: () => void;
  showDisabledStyling?: boolean;
}

const InputContainer: React.FC<InputContainerProps> = ({
  label,
  text,
  icon,
  iconColor = COLORS.gray,
  multiline,
  showPasswordToggle = false,
  showPassword = false,
  onTogglePassword,
  editable = true,
  showDisabledStyling = false,
  ...textInputProps
}) => {
  const inputStyle = multiline
    ? [styles.input, styles.multilineInput]
    : styles.input;
  const shouldShowDisabled = showDisabledStyling && editable === false;
  const containerStyle = shouldShowDisabled
    ? [styles.inputContainer, styles.disabledContainer]
    : styles.inputContainer;
  const textStyle = shouldShowDisabled
    ? [inputStyle, styles.disabledText]
    : inputStyle;
  const iconColorFinal = shouldShowDisabled ? COLORS.mediumGray : iconColor;

  return (
    <View style={styles.inputGroup}>
      <TextComponent size="medium" color="black">
        {label}
      </TextComponent>
      <TextComponent size="xs" color="grey">
        {text}
      </TextComponent>
      <View style={containerStyle}>
        {icon && (
          <Ionicons
            name={icon}
            size={20}
            color={iconColorFinal}
            style={styles.icon}
          />
        )}
        <TextInput
          style={textStyle}
          multiline={multiline}
          editable={editable}
          {...textInputProps}
        />
        {showPasswordToggle && onTogglePassword && (
          <TouchableOpacity onPress={onTogglePassword} style={styles.eyeIcon}>
            <Ionicons
              name={showPassword ? "eye-outline" : "eye-off-outline"}
              size={20}
              color={COLORS.gray}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  inputGroup: {
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.offWhite,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 15,
    paddingVertical: 5,
  },
  disabledContainer: {
    backgroundColor: COLORS.lightGray,
    borderColor: COLORS.lightGray,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: COLORS.black,
  },
  disabledText: {
    color: COLORS.gray,
  },
  multilineInput: {
    minHeight: 80,
    textAlignVertical: "top",
    paddingTop: 15,
  },
  eyeIcon: {
    padding: 5,
  },
});

export default InputContainer;
