import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
    Image,
    StyleSheet,
    TouchableOpacity,
    View,
    ViewStyle,
} from "react-native";
import { moderateScale } from "react-native-size-matters";
import { COLORS } from "../../utils/colors";
import TextComponent from "../ui/text/TextComponent";

interface StatsCardProps {
  icon?: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  iconSize?: number;
  imageUrl?: string;
  value: string | number;
  label: string;
  onPress?: () => void;
  style?: ViewStyle;
  showVerifiedBadge?: boolean;
}

const StatsCard: React.FC<StatsCardProps> = ({
  icon,
  iconColor,
  iconSize = 24,
  imageUrl,
  value,
  label,
  onPress,
  style,
  showVerifiedBadge = false,
}) => {
  const renderContent = () => (
    <>
      {imageUrl ? (
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: imageUrl }}
            style={styles.image}
            resizeMode="cover"
          />
          {showVerifiedBadge && (
            <Ionicons
              name="checkmark-circle"
              size={20}
              color={COLORS.success}
              style={styles.verifiedBadge}
            />
          )}
        </View>
      ) : icon ? (
        <Ionicons name={icon} size={iconSize} color={iconColor} />
      ) : null}
      <TextComponent size="medium" color="black" align="center">
        {value}
      </TextComponent>
      <TextComponent size="xs" color="grey" align="center">
        {label}
      </TextComponent>
    </>
  );

  if (onPress) {
    return (
      <TouchableOpacity style={[styles.card, style]} onPress={onPress}>
        {renderContent()}
      </TouchableOpacity>
    );
  }

  return <View style={[styles.card, style]}>{renderContent()}</View>;
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: 20,
    marginHorizontal: 5,
    alignItems: "center",
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  imageContainer: {
    position: "relative",
    marginBottom: 10,
  },
  image: {
    width: moderateScale(60),
    height: moderateScale(60),
    borderRadius: moderateScale(30),
    backgroundColor: COLORS.border,
  },
  verifiedBadge: {
    position: "absolute",
    top: -2,
    right: -2,
    backgroundColor: COLORS.white,
    borderRadius: 10,
  },
});

export default StatsCard;
