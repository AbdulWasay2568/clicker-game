import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import {
  moderateScale,
  moderateVerticalScale,
} from "react-native-size-matters";
import { COLORS } from "../../utils/colors";
import FullScreenImageModal from "../modals/FullScreenImageModal";
import TextComponent from "../ui/text/TextComponent";

interface ImageItem {
  id: number;
  documentUrl: string;
}

interface ImageGalleryProps {
  title?: string;
  images: ImageItem[];
  onImagePress: (imageUrl: string) => void;
  onRemoveImage?: (index: number) => void;
  showRemoveButton?: boolean;
}

const ImageGallery: React.FC<ImageGalleryProps> = ({
  title,
  images,
  onImagePress,
  onRemoveImage,
  showRemoveButton = false,
}) => {
  const [fullscreenVisible, setFullscreenVisible] = useState(false);
  const [selectedImageUri, setSelectedImageUri] = useState("");

  const handleImagePress = (imageUrl: string) => {
    setSelectedImageUri(imageUrl);
    setFullscreenVisible(true);
    onImagePress(imageUrl);
  };

  const handleCloseModal = () => {
    setFullscreenVisible(false);
    setSelectedImageUri("");
  };
  return (
    <View style={styles.imagePreviewContainer}>
      {title && (
        <View style={styles.titleContainer}>
          <TextComponent size="small" color="black">
            {title} ({images.length})
          </TextComponent>
        </View>
      )}

      {images.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="image-outline" size={40} color={COLORS.border} />
          <View style={styles.emptyTextContainer}>
            <TextComponent size="small" color="grey">
              No images available
            </TextComponent>
          </View>
        </View>
      ) : (
        <View style={styles.imageGridContainer}>
          {images.map((item, index) => (
            <View key={`${item.id}-${index}`} style={styles.imagePreviewItem}>
              <TouchableOpacity
                onPress={() => handleImagePress(item.documentUrl)}
              >
                <Image
                  source={{ uri: item.documentUrl }}
                  style={styles.previewImage}
                  resizeMode="cover"
                />
              </TouchableOpacity>
              {showRemoveButton && onRemoveImage && (
                <TouchableOpacity
                  style={styles.removeImageButton}
                  onPress={() => onRemoveImage(index)}
                >
                  <Ionicons
                    name="close-circle"
                    size={20}
                    color={COLORS.danger}
                  />
                </TouchableOpacity>
              )}
            </View>
          ))}
        </View>
      )}

      <FullScreenImageModal
        visible={fullscreenVisible}
        imageUri={selectedImageUri}
        onClose={handleCloseModal}
        showRemoveButton={showRemoveButton}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  imagePreviewContainer: {
    marginTop: moderateVerticalScale(10),
  },
  titleContainer: {
    marginBottom: moderateVerticalScale(10),
  },
  imageGridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: moderateScale(8),
  },
  imagePreviewItem: {
    position: "relative",
    width: "31%",
    aspectRatio: 1,
  },
  previewImage: {
    width: "100%",
    height: "100%",
    borderRadius: moderateScale(8),
    backgroundColor: COLORS.border,
  },
  removeImageButton: {
    position: "absolute",
    top: -5,
    right: -5,
    backgroundColor: COLORS.white,
    borderRadius: moderateScale(10),
  },
  emptyContainer: {
    alignItems: "center",
    paddingVertical: moderateVerticalScale(40),
    paddingHorizontal: moderateScale(20),
    backgroundColor: COLORS.offWhite,
    borderRadius: moderateScale(12),
  },
  emptyTextContainer: {
    marginTop: moderateVerticalScale(10),
  },
});

export default ImageGallery;
