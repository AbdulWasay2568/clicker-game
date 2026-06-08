import React from "react";
import { StyleSheet, View } from "react-native";
import {
    moderateScale,
    moderateVerticalScale,
} from "react-native-size-matters";
import ButtonComponent from "../ButtonComponent";

interface ButtonConfig {
  buttonText: string;
  onPress: () => void;
  icon: string;
  variant: "primary" | "secondary" | "danger" | "success";
  size: "small" | "medium" | "large";
  floating?: boolean;
}

interface ButtonsContainerProps {
  buttons: ButtonConfig[];
  gap?: number;
  paddingHorizontal?: number;
  paddingVertical?: number;
  orientation?: "horizontal" | "vertical";
  floating?: boolean;
}

const ButtonsContainer: React.FC<ButtonsContainerProps> = ({
  buttons,
  gap = moderateScale(4),
  paddingHorizontal = moderateScale(10),
  paddingVertical = moderateVerticalScale(10),
  orientation = "horizontal",
  floating = false,
}) => {
  const flexDir = orientation === "horizontal" ? "row" : "column";

  return (
    <View
      style={[
        styles.container,
        {
          gap,
          paddingHorizontal,
          paddingVertical,
          flexDirection: flexDir,
        },
        floating && styles.floatingContainer,
      ]}
    >
      {buttons.map((button, index) => (
        <ButtonComponent
          key={index}
          buttonText={button.buttonText}
          onPress={button.onPress}
          icon={button.icon}
          variant={button.variant}
          size={button.size}
          floating={false}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
  },
  floatingContainer: {
    position: "absolute",
    bottom: moderateVerticalScale(50),
    // left: moderateScale(20),
    // right: moderateScale(20),
    padding: moderateScale(10),
  } as any,
});

export default ButtonsContainer;
