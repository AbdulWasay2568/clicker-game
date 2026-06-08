import React from "react";
import { ActivityIndicator, Modal, StyleSheet, View } from "react-native";
import {
  moderateScale,
  moderateVerticalScale,
} from "react-native-size-matters";
import TextComponent from "./ui/text/TextComponent";

interface LoaderProps {
  visible?: boolean;
  message?: string;
  transparent?: boolean;
}

const Loader: React.FC<LoaderProps> = ({
  visible = true,
  message,
  transparent = false,
}) => {
  if (!transparent) {
    // Full screen loader with modal (similar to GlobalLoader)
    return (
      <Modal
        transparent={true}
        animationType="fade"
        visible={visible}
        statusBarTranslucent
      >
        <View style={styles.overlay}>
          <View style={styles.loaderContainer}>
            <ActivityIndicator size="large" color="#667eea" />
            {message && (
              <TextComponent size="medium" color="black" align="center">
                {message}
              </TextComponent>
            )}
          </View>
        </View>
      </Modal>
    );
  }

  // Transparent overlay version (full flex)
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#667eea" />
      {message && (
        <TextComponent size="medium" color="black" align="center">
          {message}
        </TextComponent>
      )}
    </View>
  );
};

export default Loader;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    gap: moderateVerticalScale(15),
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  loaderContainer: {
    backgroundColor: "white",
    borderRadius: moderateScale(15),
    padding: moderateScale(30),
    alignItems: "center",
    gap: moderateVerticalScale(15),
    minWidth: moderateScale(150),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});
