import React from "react";
import { StyleSheet, View } from "react-native";
import { moderateScale } from "react-native-size-matters";
import TextComponent from "../ui/text/TextComponent";

interface WarningContainerProps {
  message: string;
}

const WarningContainer: React.FC<WarningContainerProps> = ({ message }) => {
  return (
    <View style={styles.container}>
      <TextComponent size="small" color="warning" align="center">
        {message}
      </TextComponent>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff3e0",
    borderColor: "#ff9800",
    borderWidth: 1,
    borderRadius: moderateScale(8),
    padding: moderateScale(12),
    margin: moderateScale(16),
  },
});

export default WarningContainer;
