import React from 'react';
import { Modal, View, Image, TouchableOpacity, StyleSheet, Dimensions, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { moderateScale, moderateVerticalScale } from 'react-native-size-matters';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../utils/colors';

interface FullScreenImageModalProps {
  visible: boolean;
  imageUri: string;
  onClose: () => void;
  onRemove?: () => void;
  showRemoveButton?: boolean;
}

const { width, height } = Dimensions.get('window');

const FullScreenImageModal: React.FC<FullScreenImageModalProps> = ({
  visible,
  imageUri,
  onClose,
  onRemove,
  showRemoveButton = false,
}) => {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <StatusBar hidden />
      <View style={styles.modalContainer}>
        <SafeAreaView style={styles.safeArea}>
          {/* Header with close button */}
          <View style={styles.header}>
            {showRemoveButton && onRemove && (
              <TouchableOpacity onPress={onRemove} style={styles.removeButton}>
                <Ionicons name="trash-outline" size={30} color={COLORS.danger} />
              </TouchableOpacity>
            )}
            
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons name="close" size={30} color="white" />
            </TouchableOpacity>
          </View>

          {/* Full screen image */}
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: imageUri }}
              style={styles.fullScreenImage}
              resizeMode="contain"
            />
          </View>
        </SafeAreaView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.95)',
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: moderateScale(20),
    paddingVertical: moderateVerticalScale(10),
    zIndex: 1,
    gap: moderateScale(10),
  },
  closeButton: {
    padding: moderateScale(10),
    borderRadius: moderateScale(25),
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  removeButton: {
    padding: moderateScale(10),
    borderRadius: moderateScale(25),
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  imageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: moderateScale(20),
  },
  fullScreenImage: {
    width: width - moderateScale(40),
    height: height * 0.8,
  },
});

export default FullScreenImageModal;
