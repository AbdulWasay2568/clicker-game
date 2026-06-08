import {
    FontAwesome5,
    Ionicons,
    MaterialCommunityIcons,
} from "@expo/vector-icons";
import React from "react";
import {
    Image,
    SafeAreaView,
    StyleSheet,
    TouchableOpacity,
    View,
} from "react-native";
import {
    moderateScale,
    moderateVerticalScale,
} from "react-native-size-matters";
import TextComponent from "../ui/text/TextComponent";

interface GameHeaderProps {
  balance?: number;
}

const GameHeader: React.FC<GameHeaderProps> = ({ balance = 20698000 }) => {
  const formatBalance = (val: number) => {
    if (val >= 1000000) {
      return (val / 1000000).toFixed(3);
    }
    return val.toLocaleString();
  };

  const unit = balance >= 1000000 ? "million" : "";

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Left: Avatar */}
        <View style={styles.avatarContainer}>
          <Image
            source={{
              uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzR_e7aAn36M_o6t8_gD9W9-zW_D_Xy_X_XA&s",
            }}
            style={styles.avatar}
          />
        </View>

        {/* Center: Money and Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.moneyRow}>
            <TextComponent size="xl" color="white" weight="extra-bold">
              $
            </TextComponent>
            <View style={styles.moneyValueContainer}>
              <TextComponent size="xl" color="white" weight="extra-bold">
                {formatBalance(balance)}
              </TextComponent>
              {unit ? (
                <TextComponent size="xxs" color="white" weight="bold">
                  {unit}
                </TextComponent>
              ) : null}
            </View>
          </View>

          <View style={styles.itemsRow}>
            <View style={styles.statItem}>
              <View style={[styles.itemIcon, { backgroundColor: "#FFA726" }]}>
                <MaterialCommunityIcons
                  name="hexagon"
                  size={10}
                  color="black"
                />
              </View>
              <TextComponent size="xxs" color="white" weight="bold">
                5
              </TextComponent>
            </View>
            <View style={styles.statItem}>
              <View style={[styles.itemIcon, { backgroundColor: "#9575CD" }]}>
                <FontAwesome5 name="bitcoin" size={10} color="white" />
              </View>
              <TextComponent size="xxs" color="white" weight="bold">
                0
              </TextComponent>
            </View>
            <View style={styles.statItem}>
              <View style={[styles.itemIcon, { backgroundColor: "#4FC3F7" }]}>
                <Ionicons name="flash" size={10} color="white" />
              </View>
              <TextComponent size="xxs" color="white" weight="bold">
                13.113 million
              </TextComponent>
            </View>
          </View>
        </View>

        {/* Right: Menu */}
        <View style={styles.rightActions}>
          <TouchableOpacity style={styles.menuButton}>
            <Ionicons name="menu" size={32} color="white" />
          </TouchableOpacity>
        </View>

        {/* Floating Tag */}
        <View style={styles.floatingTag}>
          <View style={styles.tagArrow} />
          <View style={styles.tagBody}>
            <TextComponent size="small" color="black" weight="extra-bold">
              MAX
            </TextComponent>
            <TextComponent size="xxs" color="black" weight="bold">
              purchase
            </TextComponent>
          </View>
          <View style={styles.tagDot} />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#111827",
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: moderateScale(15),
    paddingVertical: moderateVerticalScale(10),
    position: "relative",
    height: moderateVerticalScale(100),
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.05)",
  },
  avatarContainer: {
    width: moderateScale(70),
    height: moderateScale(70),
    borderRadius: moderateScale(15),
    overflow: "hidden",
    backgroundColor: "#374151",
    borderWidth: 2,
    borderColor: "#4B5563",
  },
  avatar: {
    width: "100%",
    height: "100%",
  },
  statsContainer: {
    flex: 1,
    marginLeft: moderateScale(15),
    justifyContent: "center",
  },
  moneyRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  moneyValueContainer: {
    marginLeft: moderateScale(4),
  },
  itemsRow: {
    flexDirection: "row",
    gap: moderateScale(10),
    marginTop: moderateVerticalScale(5),
    alignItems: "center",
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  itemIcon: {
    width: moderateScale(16),
    height: moderateScale(16),
    borderRadius: moderateScale(4),
    justifyContent: "center",
    alignItems: "center",
    marginRight: moderateScale(4),
  },
  rightActions: {
    justifyContent: "center",
    height: "100%",
  },
  menuButton: {
    marginBottom: moderateVerticalScale(30),
  },
  floatingTag: {
    flexDirection: "row",
    alignItems: "center",
    position: "absolute",
    top: moderateVerticalScale(55),
    right: -moderateScale(5),
  },
  tagArrow: {
    width: 0,
    height: 0,
    backgroundColor: "transparent",
    borderStyle: "solid",
    borderRightWidth: moderateScale(10),
    borderTopWidth: moderateScale(12),
    borderBottomWidth: moderateScale(12),
    borderRightColor: "#00BCD4",
    borderTopColor: "transparent",
    borderBottomColor: "transparent",
  },
  tagBody: {
    backgroundColor: "#00BCD4",
    paddingHorizontal: moderateScale(8),
    paddingVertical: moderateVerticalScale(2),
    height: moderateVerticalScale(24),
    justifyContent: "center",
    alignItems: "center",
    borderTopRightRadius: moderateScale(4),
    borderBottomRightRadius: moderateScale(4),
  },
  tagDot: {
    width: moderateScale(6),
    height: moderateScale(6),
    borderRadius: moderateScale(3),
    backgroundColor: "black",
    position: "absolute",
    left: moderateScale(5),
  },
  tagTextContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  tagIcon: {
    position: "absolute",
    left: -15,
  },
});

export default GameHeader;
