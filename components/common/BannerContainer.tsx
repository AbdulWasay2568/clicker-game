import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import {
    moderateScale
} from "react-native-size-matters";
import { COLORS } from "../../utils/colors";
import FullScreenImageModal from "../modals/FullScreenImageModal";
import TextComponent from "../ui/text/TextComponent";

interface BannerContainerProps {
  imageUri?: string | null;
  placeholderUri?: string;
  isEditMode?: boolean;
  onUploadPress?: () => void;
  height?: number;
  showUploadButton?: boolean;
  placeholderText?: string;
}

const BannerContainer: React.FC<BannerContainerProps> = ({
  imageUri,
  placeholderUri,
  isEditMode = false,
  onUploadPress,
  height = 120,
  showUploadButton = true,
  placeholderText = "Upload Banner Image",
}) => {
  const [isFullScreenVisible, setIsFullScreenVisible] = useState(false);

  // Handle image press logic internally
  const handleImagePress = () => {
    if (isEditMode) {
      // In edit mode, image press should open upload modal
      onUploadPress?.();
    } else if (imageUri) {
      // In view mode with image, show full screen preview
      setIsFullScreenVisible(true);
    }
    // If no image and not in edit mode, do nothing
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.bannerContainer, { height }]}
        onPress={handleImagePress}
        activeOpacity={0.8}
      >
        {imageUri ? (
          <Image
            source={{ uri: imageUri }}
            style={[styles.bannerImage, { height }]}
            resizeMode="cover"
          />
        ) : (
          <View style={[styles.bannerPlaceholder, { height }]}>
            <Ionicons name="image-outline" size={40} color={COLORS.gray} />
            <TextComponent size="small" color="grey" align="center">
              {placeholderText}
            </TextComponent>
          </View>
        )}

        {isEditMode && showUploadButton && (
          <TouchableOpacity
            style={styles.uploadOverlay}
            onPress={onUploadPress}
          >
            <View style={styles.uploadButton}>
              <Ionicons name="camera" size={24} color="white" />
            </View>
          </TouchableOpacity>
        )}
      </TouchableOpacity>

      {/* Full Screen Image Modal */}
      <FullScreenImageModal
        visible={isFullScreenVisible}
        imageUri={imageUri || ""}
        onClose={() => setIsFullScreenVisible(false)}
        showRemoveButton={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  bannerContainer: {
    width: "100%",
    borderRadius: moderateScale(12),
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.mediumGray,
    backgroundColor: COLORS.offWhite,
    position: "relative",
  },
  bannerImage: {
    width: "100%",
    height: "100%",
  },
  bannerPlaceholder: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.offWhite,
    borderStyle: "dashed",
    borderColor: COLORS.lightBorder,
  },
  uploadOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  uploadButton: {
    backgroundColor: COLORS.primary,
    borderRadius: moderateScale(25),
    padding: moderateScale(12),
    shadowColor: COLORS.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});

export default BannerContainer;
