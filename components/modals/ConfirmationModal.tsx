import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Dimensions, Modal, StyleSheet, View } from "react-native";
import {
    moderateScale,
    moderateVerticalScale,
} from "react-native-size-matters";
import { COLORS } from "../../utils/colors";

// Components
import ButtonComponent from "../ui/button/ButtonComponent";
import TextComponent from "../ui/text/TextComponent";

interface ButtonConfig {
  label: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "danger" | "success";
}

interface ConfirmationModalProps {
  visible: boolean;
  onClose: () => void;
  icon: string;
  iconColor?: string;
  title: string;
  titleColor?: "white" | "grey" | "black" | "warning" | "danger" | "blue";
  text: string;
  textColor?: "white" | "grey" | "black" | "warning" | "danger" | "blue";
  buttons: ButtonConfig[];
}

const { width } = Dimensions.get("window");

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  visible,
  onClose,
  icon,
  iconColor = COLORS.danger,
  title,
  titleColor = "black",
  text,
  textColor = "grey",
  buttons,
}) => {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          {/* Icon */}
          <View style={styles.modalIconContainer}>
            <Ionicons
              name={icon as any}
              size={moderateScale(50)}
              color={iconColor}
            />
          </View>

          {/* Title */}
          <TextComponent size="xl" color={titleColor} align="center">
            {title}
          </TextComponent>

          {/* Description Text */}
          <TextComponent size="small" color={textColor} align="center">
            {text}
          </TextComponent>

          {/* Buttons */}
          <View style={styles.modalButtons}>
            {buttons.map((button, index) => (
              <ButtonComponent
                key={`button-${index}`}
                onPress={button.onPress}
                buttonText={button.label}
                variant={button.variant || "secondary"}
                size={buttons.length > 1 ? "small" : "medium"}
              />
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    backgroundColor: COLORS.white,
    padding: moderateScale(30),
    borderRadius: moderateScale(20),
    width: width * 0.85,
    alignItems: "center",
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
    gap: moderateVerticalScale(15),
  },
  modalIconContainer: {
    marginBottom: moderateVerticalScale(5),
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: moderateVerticalScale(10),
  },
});

export default ConfirmationModal;
