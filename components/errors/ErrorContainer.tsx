import React from "react";
import { StyleSheet, View } from "react-native";
import {
    moderateScale
} from "react-native-size-matters";
import TextComponent from "../ui/text/TextComponent";

interface ErrorContainerProps {
  error: string;
}

const ErrorContainer: React.FC<ErrorContainerProps> = ({ error }) => {
  return (
    <View style={styles.container}>
      <TextComponent size="small" color="danger" align="center">
        {error}
      </TextComponent>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#ffebee",
    borderColor: "#f44336",
    borderWidth: 1,
    borderRadius: moderateScale(8),
    padding: moderateScale(12),
    margin: moderateScale(16),
  },
});

export default ErrorContainer;
