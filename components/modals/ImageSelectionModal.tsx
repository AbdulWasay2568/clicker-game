import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Modal, StyleSheet, TouchableOpacity, View } from "react-native";
import {
  moderateScale
} from "react-native-size-matters";
import { COLORS } from "../../utils/colors";
import TextComponent from "../ui/text/TextComponent";

interface ImageSelectionModalProps {
  visible: boolean;
  onClose: () => void;
  onChooseFromGallery: () => void;
  onTakePhoto: () => void;
  onRemoveImage?: () => void;
  showRemoveButton?: boolean;
}

const ImageSelectionModal: React.FC<ImageSelectionModalProps> = ({
  visible,
  onClose,
  onChooseFromGallery,
  onTakePhoto,
  onRemoveImage,
  showRemoveButton = false,
}) => {
  return (
    <Modal
      transparent
      visible={visible}
      onRequestClose={onClose}
      animationType="slide"
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <TextComponent size="large" color="black" weight="bold">
              Select Image
            </TextComponent>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons name="close" size={24} color={COLORS.primary} />
            </TouchableOpacity>
          </View>

          <View style={styles.modalButtons}>
            <TouchableOpacity
              style={styles.modalButton}
              onPress={onChooseFromGallery}
            >
              <Ionicons
                name="images-outline"
                size={24}
                color={COLORS.primary}
              />
              <TextComponent size="medium" color="blue" underline>
                Choose from Gallery
              </TextComponent>
            </TouchableOpacity>

            <TouchableOpacity style={styles.modalButton} onPress={onTakePhoto}>
              <Ionicons
                name="camera-outline"
                size={24}
                color={COLORS.primary}
              />
              <TextComponent size="medium" color="blue" underline>
                Take Photo
              </TextComponent>
            </TouchableOpacity>

            {showRemoveButton && onRemoveImage && (
              <TouchableOpacity
                style={[styles.modalButton, styles.removeButton]}
                onPress={onRemoveImage}
              >
                <Ionicons
                  name="trash-outline"
                  size={24}
                  color={COLORS.danger}
                />
                <TextComponent size="medium" color="danger">
                  Remove Image
                </TextComponent>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: moderateScale(20),
    borderTopRightRadius: moderateScale(20),
    paddingHorizontal: moderateScale(20),
    paddingTop: moderateScale(20),
    paddingBottom: moderateScale(40),
    minHeight: moderateScale(200),
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: moderateScale(30),
  },
  closeButton: {
    padding: moderateScale(8),
    borderRadius: moderateScale(20),
    backgroundColor: COLORS.offWhite,
  },
  modalButtons: {
    gap: moderateScale(15),
  },
  modalButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.offWhite,
    paddingVertical: moderateScale(18),
    paddingHorizontal: moderateScale(20),
    borderRadius: moderateScale(15),
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  removeButton: {
    borderColor: COLORS.danger,
  },
});

export default ImageSelectionModal;
