import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import {
    moderateScale,
    moderateVerticalScale,
} from "react-native-size-matters";
import { COLORS } from "../../utils/colors";

// Components
import TextComponent from "../ui/text/TextComponent";

// Utils
import { DonationItem } from "../../interfaces";
import { formatDateLong } from "../../utils/dateUtils";
import { getDonationItemIcon } from "../../utils/donationUtils";

interface SubscriptionCardProps {
  id: number;
  ngoName: string;
  donationItem: DonationItem | string;
  donationFrequency: string;
  amount: number;
  createdAt: string;
  onUnsubscribe: (id: number) => void;
}

const SubscriptionCard = ({
  id,
  ngoName,
  donationItem,
  donationFrequency,
  amount,
  createdAt,
  onUnsubscribe,
}: SubscriptionCardProps) => {
  return (
    <View style={styles.subscriptionCard}>
      <View style={styles.subscriptionHeader}>
        <View style={styles.iconContainer}>
          <Ionicons
            name={getDonationItemIcon(donationItem as DonationItem)}
            size={moderateScale(24)}
            color={COLORS.primary}
          />
        </View>
        <View style={styles.subscriptionInfo}>
          <TextComponent size="medium" color="black">
            {ngoName || "Unknown NGO"}
          </TextComponent>
          <TextComponent size="small" color="grey">
            {donationItem} • {donationFrequency}
          </TextComponent>
        </View>
        <View style={styles.amountContainer}>
          <TextComponent size="small" color="black">
            Rs. {amount}
          </TextComponent>
        </View>
      </View>

      <View style={styles.subscriptionFooter}>
        <View style={styles.dateContainer}>
          <Ionicons
            name="calendar-outline"
            size={moderateScale(14)}
            color={COLORS.gray}
          />
          <TextComponent size="xs" color="grey">
            Since {formatDateLong(createdAt)}
          </TextComponent>
        </View>
        <TouchableOpacity
          style={styles.unsubscribeButton}
          onPress={() => onUnsubscribe(id)}
        >
          <TextComponent size="small" color="white">
            Unsubscribe
          </TextComponent>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  subscriptionCard: {
    backgroundColor: COLORS.white,
    borderRadius: moderateScale(15),
    padding: moderateScale(20),
    marginBottom: moderateVerticalScale(15),
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  subscriptionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: moderateVerticalScale(15),
  },
  iconContainer: {
    width: moderateScale(50),
    height: moderateScale(50),
    borderRadius: moderateScale(25),
    backgroundColor: COLORS.offWhite,
    justifyContent: "center",
    alignItems: "center",
    marginRight: moderateScale(15),
  },
  subscriptionInfo: {
    flex: 1,
    gap: moderateVerticalScale(4),
  },
  amountContainer: {
    alignItems: "flex-end",
  },
  subscriptionFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: moderateVerticalScale(15),
    borderTopWidth: 1,
    borderTopColor: COLORS.lightGray,
  },
  dateContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(6),
  },
  unsubscribeButton: {
    backgroundColor: COLORS.danger,
    paddingHorizontal: moderateScale(15),
    paddingVertical: moderateVerticalScale(8),
    borderRadius: moderateScale(20),
    alignItems: "center",
    justifyContent: "center",
  },
});

export default SubscriptionCard;
