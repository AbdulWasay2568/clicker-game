import React from "react";
import { Image, StyleSheet, View } from "react-native";
import {
    moderateScale,
    moderateVerticalScale,
} from "react-native-size-matters";
import ButtonComponent from "../ui/button/ButtonComponent";
import TextContainer, { TextItem } from "../ui/text/TextContainer";

interface ManagerCardProps {
  name: string;
  role: string;
  cost: string;
  imageUrl?: string;
  locked?: boolean;
  onCall: () => void;
}

const ManagerCard: React.FC<ManagerCardProps> = ({
  name,
  role,
  cost,
  imageUrl,
  locked = false,
  onCall,
}) => {
  const infoItems: TextItem[] = [
    {
      value: name,
      size: "medium",
      color: locked ? ("#9CA3AF" as any) : "black",
      weight: "extra-bold",
    },
    {
      value: role,
      size: "xxs",
      color: locked ? ("#6B7280" as any) : ("#374151" as any),
      weight: "bold",
    },
    {
      value: cost,
      size: "small",
      color: locked ? ("#6B7280" as any) : "black",
      weight: "extra-bold",
    },
  ];

  return (
    <View style={[styles.container, locked && styles.lockedContainer]}>
      {/* Avatar Section */}
      <View style={styles.avatarWrapper}>
        <View style={[styles.avatarContainer, locked && styles.lockedAvatar]}>
          <Image
            source={{
              uri:
                imageUrl ||
                (locked
                  ? "https://cdn-icons-png.flaticon.com/512/1077/1077114.png"
                  : "https://xsgames.co/randomusers/avatar.php?g=pixel"),
            }}
            style={styles.avatar}
          />
        </View>
      </View>

      {/* Info Section */}
      <TextContainer items={infoItems} />

      {/* Action Button */}
      <ButtonComponent
        buttonText={locked ? "LOCKED" : "CALL ON"}
        onPress={onCall}
        disabled={locked}
        variant={locked ? "secondary" : "warning"}
        size="small"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFC107",
    borderRadius: moderateScale(15),
    paddingHorizontal: moderateScale(15),
    paddingVertical: moderateScale(10),
    flexDirection: "row",
    alignItems: "center",
    marginBottom: moderateVerticalScale(12),
    height: moderateVerticalScale(95),
    borderBottomWidth: 4,
    borderBottomColor: "#FFA000",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 8,
  },
  lockedContainer: {
    backgroundColor: "#374151",
    borderBottomColor: "#1F2937",
  },
  avatarWrapper: {
    marginRight: moderateScale(12),
  },
  avatarContainer: {
    width: moderateScale(70),
    height: moderateScale(70),
    borderRadius: moderateScale(12),
    backgroundColor: "#1F2937",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.2)",
    overflow: "hidden",
  },
  avatar: {
    width: "100%",
    height: "100%",
  },
  lockedAvatar: {
    opacity: 0.3,
  },
});

export default ManagerCard;
