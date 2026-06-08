import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, View, ViewStyle } from "react-native";
import {
    moderateScale,
    moderateVerticalScale,
} from "react-native-size-matters";
import { COLORS } from "../../utils/colors";
import TextComponent from "../ui/text/TextComponent";

export interface LeaderboardCardProps {
  rank: number;
  firstName?: string | null;
  lastName?: string | null;
  profileImage?: string | null;
  totalDonated: number;
  donationCount: number;
  isHighlighted?: boolean;
  rankIconColor?: string;
  rankIconName?: string;
  customStyle?: ViewStyle;
  showRank?: boolean;
}

const LeaderboardCard: React.FC<LeaderboardCardProps> = ({
  rank,
  firstName,
  lastName,
  profileImage,
  totalDonated,
  donationCount,
  isHighlighted = false,
  rankIconColor = COLORS.primary,
  rankIconName = "ribbon",
  customStyle,
  showRank = true,
}) => {
  const getRankBadgeStyle = () => {
    if (rank <= 3) return styles.topThreeBadge;
    if (rank <= 10) return styles.topTenBadge;
    return styles.regularBadge;
  };

  return (
    <View
      style={[
        styles.leaderboardCard,
        getRankBadgeStyle(),
        isHighlighted && styles.myCard,
        customStyle,
      ]}
    >
      {/* Rank Container */}
      {showRank && (
        <View style={styles.rankContainer}>
          <View style={styles.rankBadge}>
            <Ionicons
              name={rankIconName as any}
              size={20}
              color={rankIconColor}
            />
            <TextComponent size="xs" color="grey">
              #{rank}
            </TextComponent>
          </View>
        </View>
      )}

      {/* Avatar Container */}
      <View style={styles.avatarContainer}>
        {profileImage ? (
          <Image source={{ uri: profileImage }} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.avatarPlaceholder]}>
            <Ionicons name="person" size={25} color={COLORS.primary} />
          </View>
        )}
      </View>

      {/* User Info */}
      <View style={styles.userInfo}>
        <View style={styles.userDetails}>
          <TextComponent size="medium" color="black" weight="semi-bold">
            {`${firstName} ${lastName}`.trim() || "Anonymous"}
            {isHighlighted && " (You)"}
          </TextComponent>
          <TextComponent size="xs" color="grey">
            Rs. {totalDonated.toLocaleString()} • {donationCount} donation
            {donationCount !== 1 ? "s" : ""}
          </TextComponent>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  leaderboardCard: {
    backgroundColor: COLORS.white,
    borderRadius: moderateScale(15),
    padding: moderateScale(20),
    flexDirection: "row",
    alignItems: "center",
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  topThreeBadge: {
    borderLeftWidth: 4,
    borderLeftColor: COLORS.yellow,
  },
  topTenBadge: {
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  regularBadge: {
    borderLeftWidth: 4,
    borderLeftColor: COLORS.mediumGray,
  },
  myCard: {
    backgroundColor: COLORS.skyblue,
    borderLeftWidth: 5,
    borderLeftColor: COLORS.blue,
    borderRadius: moderateScale(15),
    borderWidth: 2,
    borderColor: COLORS.blue,
    shadowColor: COLORS.blue,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  rankContainer: {
    marginRight: moderateScale(15),
  },
  rankBadge: {
    alignItems: "center",
    justifyContent: "center",
    gap: moderateVerticalScale(4),
  },
  avatarContainer: {
    marginRight: moderateScale(15),
  },
  avatar: {
    width: moderateScale(50),
    height: moderateScale(50),
    borderRadius: moderateScale(25),
  },
  avatarPlaceholder: {
    backgroundColor: COLORS.border,
    justifyContent: "center",
    alignItems: "center",
  },
  userInfo: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(15),
  },
  userDetails: {
    flex: 1,
    gap: moderateVerticalScale(4),
  },
});

export default LeaderboardCard;
