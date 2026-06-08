import {
    FontAwesome5,
    Ionicons,
    MaterialCommunityIcons,
} from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import {
    moderateScale,
    moderateVerticalScale,
} from "react-native-size-matters";
import TextComponent from "../ui/text/TextComponent";

const Sidebar: React.FC = () => {
  const actions = [
    {
      icon: "rocket-outline",
      label: "Speed Up",
      sublabel: "x2",
      type: "ionicon",
    },
    { icon: "coins", label: "Boost x2", sublabel: "", type: "fa5" },
    {
      icon: "sale",
      label: "Deal",
      sublabel: "4h 57m",
      type: "mce",
      color: "#FFA000",
    },
    {
      icon: "reload",
      label: "Warps",
      sublabel: "",
      type: "mce",
      color: "#00BCD4",
    },
    {
      icon: "gamepad-variant",
      label: "Earn",
      sublabel: "",
      type: "mce",
      color: "#E91E63",
    },
  ];

  return (
    <View style={styles.container}>
      {actions.map((action, index) => (
        <TouchableOpacity key={index} style={styles.actionItem}>
          <View
            style={[
              styles.iconCircle,
              action.color ? { borderColor: action.color } : {},
            ]}
          >
            {action.type === "ionicon" && (
              <Ionicons name={action.icon as any} size={20} color="white" />
            )}
            {action.type === "fa5" && (
              <FontAwesome5 name={action.icon} size={18} color="white" />
            )}
            {action.type === "mce" && (
              <MaterialCommunityIcons
                name={action.icon as any}
                size={22}
                color="white"
              />
            )}

            {action.sublabel && index === 0 && (
              <View style={styles.badge}>
                <TextComponent size="xxs" color="black" weight="bold">
                  x2
                </TextComponent>
              </View>
            )}
          </View>
          <View style={styles.label}>
            <TextComponent
              size="xxs"
              color="white"
              weight="bold"
              align="center"
            >
              {action.label}
            </TextComponent>
          </View>
          {action.sublabel && index === 2 && (
            <View style={styles.timerBadge}>
              <TextComponent size="xxs" color="white" weight="bold">
                {action.sublabel}
              </TextComponent>
            </View>
          )}
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: moderateScale(65),
    alignItems: "center",
    paddingVertical: moderateVerticalScale(10),
    gap: moderateVerticalScale(15),
  },
  actionItem: {
    alignItems: "center",
    width: "100%",
  },
  iconCircle: {
    width: moderateScale(44),
    height: moderateScale(44),
    borderRadius: moderateScale(22),
    backgroundColor: "#374151",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#4B5563",
  },
  label: {
    fontSize: moderateScale(9),
    marginTop: moderateVerticalScale(2),
  },
  badge: {
    position: "absolute",
    right: -moderateScale(5),
    top: -moderateVerticalScale(2),
    backgroundColor: "#E0E0E0",
    paddingHorizontal: moderateScale(4),
    borderRadius: moderateScale(5),
  },
  timerBadge: {
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: moderateScale(4),
    borderRadius: moderateScale(4),
    position: "absolute",
    top: -moderateVerticalScale(5),
    borderWidth: 1,
    borderColor: "#4B5563",
  },
  timerText: {
    fontSize: moderateScale(7),
  },
});

export default Sidebar;
