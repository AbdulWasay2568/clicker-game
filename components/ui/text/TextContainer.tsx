import React from "react";
import { StyleSheet, View } from "react-native";
import { moderateVerticalScale } from "react-native-size-matters";
import TextComponent, { TextComponentProps } from "./TextComponent";

export interface TextItem extends Omit<TextComponentProps, "children"> {
  value: string | number;
  key?: string;
}

interface TextContainerProps {
  items: TextItem[];
}

const TextContainer: React.FC<TextContainerProps> = ({ items }) => {
  const gap = moderateVerticalScale(1);
  return (
    <View style={styles.defaultContainer}>
      {items.map((item, index) => {
        const { value, key, ...textProps } = item;
        return (
          <View
            key={key || index.toString()}
            style={index > 0 ? { marginTop: gap } : {}}
          >
            <TextComponent {...textProps}>{value}</TextComponent>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  defaultContainer: {
    flex: 1,
    justifyContent: "center",
  },
});

export default TextContainer;
