import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import {
    moderateScale,
    moderateVerticalScale,
} from "react-native-size-matters";
import { COLORS } from "../../utils/colors";
import TextComponent from "../ui/text/TextComponent";

export interface MenuItem {
  icon: string;
  label: string;
  description: string;
  onPress: () => void;
  color: string;
}

interface MenuItemsProps {
  items: MenuItem[];
}

const MenuItems: React.FC<MenuItemsProps> = ({ items }) => {
  return (
    <View style={styles.menuContainer}>
      {items.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={styles.menuItem}
          onPress={item.onPress}
          activeOpacity={0.7}
        >
          <View
            style={[
              styles.iconContainer,
              { backgroundColor: `${item.color}15` },
            ]}
          >
            <Ionicons name={item.icon as any} size={24} color={item.color} />
          </View>
          <View style={styles.menuTextContainer}>
            <TextComponent size="medium">{item.label}</TextComponent>
            <TextComponent size="xs" color="grey">
              {item.description}
            </TextComponent>
          </View>
          <Ionicons name="chevron-forward" size={20} color={COLORS.gray} />
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  menuContainer: {
    backgroundColor: COLORS.white,
    borderRadius: moderateScale(15),
    overflow: "hidden",
    marginBottom: moderateVerticalScale(20),
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: moderateScale(15),
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  iconContainer: {
    width: moderateScale(50),
    height: moderateScale(50),
    borderRadius: moderateScale(25),
    alignItems: "center",
    justifyContent: "center",
    marginRight: moderateScale(15),
  },
  menuTextContainer: {
    flex: 1,
  },
});

export default MenuItems;
