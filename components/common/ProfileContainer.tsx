import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import {
    moderateScale,
    moderateVerticalScale,
} from "react-native-size-matters";
import { COLORS } from "../../utils/colors";
import {
    capturePhotoWithCamera,
    pickImageFromGallery,
} from "../../utils/imageAndLocationUtils";
import FullScreenImageModal from "../modals/FullScreenImageModal";
import ImageSelectionModal from "../modals/ImageSelectionModal";
import TextComponent from "../ui/text/TextComponent";

interface ProfileContainerProps {
  imageUri?: string | null;
  placeholderUri?: string;
  isEditMode?: boolean;
  onImageSelected?: (imageUri: string) => void;
  onImageRemove?: () => void;
  size?: number;
  height?: number;
  showUploadButton?: boolean;
  title?: string;
  type?: "profile" | "banner";
  placeholderText?: string;
  label?: string;
}

const ProfileContainer: React.FC<ProfileContainerProps> = ({
  imageUri,
  placeholderUri = "https://via.placeholder.com/150",
  isEditMode = false,
  onImageSelected,
  onImageRemove,
  size = 120,
  height = 120,
  showUploadButton = true,
  title,
  type = "profile",
  placeholderText = "Upload Banner Image",
  label,
}) => {
  const [isFullScreenVisible, setIsFullScreenVisible] = useState(false);
  const [isImageModalVisible, setIsImageModalVisible] = useState(false);

  const isProfileType = type === "profile";

  // Map component type to image picker type
  const imagePickerType = isProfileType ? "logo" : "banner";

  // Handle image upload from gallery
  const handleImageUpload = async () => {
    setIsImageModalVisible(false);
    const imageUri = await pickImageFromGallery(imagePickerType);
    if (imageUri) {
      onImageSelected?.(imageUri);
    }
  };

  // Handle image capture from camera
  const handleCameraCapture = async () => {
    setIsImageModalVisible(false);
    const imageUri = await capturePhotoWithCamera(imagePickerType);
    if (imageUri) {
      onImageSelected?.(imageUri);
    }
  };

  // Handle image remove
  const handleImageRemove = () => {
    setIsImageModalVisible(false);
    onImageRemove?.();
  };

  // Open image selection modal
  const openImageModal = () => {
    setIsImageModalVisible(true);
  };

  const imageContainerStyle = isProfileType
    ? {
        width: size,
        height: size,
        borderRadius: size / 2,
      }
    : {
        width: "100%",
        height: height,
      };

  const imageStyleWithSize = isProfileType
    ? {
        width: size,
        height: size,
        borderRadius: size / 2,
      }
    : {
        width: "100%",
        height: height,
      };

  const uploadButtonSize = isProfileType ? size * 0.25 : 0;

  // Handle image press logic internally
  const handleImagePress = () => {
    if (isEditMode) {
      // In edit mode, image press should open upload modal
      openImageModal();
    } else if (imageUri && imageUri !== placeholderUri) {
      // In view mode with actual image, show full screen preview
      setIsFullScreenVisible(true);
    }
    // If no image or placeholder image, do nothing
  };

  return (
    <View
      style={isProfileType ? styles.container : styles.bannerOuterContainer}
    >
      {isProfileType ? (
        // Profile Type
        <>
          <View style={[styles.imageContainer, imageContainerStyle as any]}>
            <TouchableOpacity
              onPress={handleImagePress}
              style={styles.imageTouchable}
              activeOpacity={0.8}
            >
              <Image
                source={{ uri: imageUri || placeholderUri }}
                style={[styles.profileImage, imageStyleWithSize as any]}
              />
            </TouchableOpacity>

            {isEditMode && showUploadButton && (
              <TouchableOpacity
                style={[
                  styles.uploadButton,
                  {
                    width: uploadButtonSize,
                    height: uploadButtonSize,
                    borderRadius: uploadButtonSize / 2,
                    bottom: -moderateScale(1),
                    right: -moderateScale(1),
                  },
                ]}
                onPress={openImageModal}
              >
                <Ionicons
                  name="camera"
                  size={uploadButtonSize * 0.6}
                  color="white"
                />
              </TouchableOpacity>
            )}
          </View>

          {title && (
            <TextComponent size="xl" color="black" align="center" weight="bold">
              {title}
            </TextComponent>
          )}
        </>
      ) : (
        // Banner Type
        <View style={styles.bannerOuterWrapper}>
          <View style={styles.bannerImageContainer}>
            {label && (
              <TextComponent size="medium" color="black" align="left">
                {label}
              </TextComponent>
            )}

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
                  <Ionicons
                    name="image-outline"
                    size={40}
                    color={COLORS.gray}
                  />
                  <TextComponent size="small" color="grey" align="center">
                    {placeholderText}
                  </TextComponent>
                </View>
              )}

              {isEditMode && showUploadButton && (
                <TouchableOpacity
                  style={styles.uploadOverlay}
                  onPress={openImageModal}
                >
                  <View style={styles.uploadBannerButton}>
                    <Ionicons name="camera" size={24} color="white" />
                  </View>
                </TouchableOpacity>
              )}
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Full Screen Image Modal */}
      <FullScreenImageModal
        visible={isFullScreenVisible}
        imageUri={imageUri || placeholderUri}
        onClose={() => setIsFullScreenVisible(false)}
        showRemoveButton={false}
      />

      {/* Image Selection Modal */}
      <ImageSelectionModal
        visible={isImageModalVisible}
        onClose={() => setIsImageModalVisible(false)}
        onChooseFromGallery={handleImageUpload}
        onTakePhoto={handleCameraCapture}
        onRemoveImage={handleImageRemove}
        showRemoveButton={imageUri !== placeholderUri}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    marginVertical: moderateScale(12),
    backgroundColor: COLORS.white,
    borderRadius: moderateScale(20),
    padding: moderateScale(30),
    marginBottom: moderateVerticalScale(30),
    shadowColor: COLORS.black,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: moderateScale(12),
    elevation: 5,
  },
  bannerOuterContainer: {
    width: "100%",
  },
  imageContainer: {
    position: "relative",
    overflow: "visible",
    borderWidth: moderateScale(2),
    borderColor: COLORS.lightBorder,
    borderRadius: 999,
    backgroundColor: COLORS.mediumGray,
    shadowColor: COLORS.black,
    shadowOffset: {
      width: 0,
      height: moderateScale(4),
    },
    shadowOpacity: 0.15,
    shadowRadius: moderateScale(6),
    elevation: 8,
  },
  imageTouchable: {
    width: "100%",
    height: "100%",
  },
  profileImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
    backgroundColor: COLORS.border,
  },
  uploadButton: {
    position: "absolute",
    backgroundColor: "#667eea",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: moderateScale(3),
    borderColor: COLORS.white,
    shadowColor: COLORS.black,
    shadowOffset: {
      width: 0,
      height: moderateScale(2),
    },
    shadowOpacity: 0.3,
    shadowRadius: moderateScale(3.5),
    elevation: 6,
  },
  // Banner styles
  bannerOuterWrapper: {
    width: "100%",
  },
  bannerImageContainer: {
    width: "100%",
    padding: moderateScale(10),
    borderRadius: moderateScale(12),
    overflow: "hidden",
    backgroundColor: COLORS.white,
    marginBottom: moderateVerticalScale(30),
    shadowColor: COLORS.black,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: moderateScale(12),
    elevation: 5,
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
    resizeMode: "cover",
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
    backgroundColor: COLORS.overlay,
    justifyContent: "center",
    alignItems: "center",
  },
  uploadBannerButton: {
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

export default ProfileContainer;
