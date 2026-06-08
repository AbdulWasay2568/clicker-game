import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import {
    moderateScale,
    moderateVerticalScale,
} from "react-native-size-matters";
import { Role } from "../../interfaces/enum.interface";
import { OngoingDonation } from "../../interfaces/ongoingDonation.interface";
import { useAppSelector } from "../../redux/hooks";
import { COLORS } from "../../utils/colors";
import { formatRelativeTime } from "../../utils/dateUtils";
import {
    formatDonationItemName,
    getDonationItemColor,
    getDonationItemIcon,
} from "../../utils/donationUtils";
import ConfirmationModal from "../modals/ConfirmationModal";
import ButtonComponent from "../ui/button/ButtonComponent";
import TextComponent from "../ui/text/TextComponent";

interface OngoingDonationCardProps {
  ongoing: OngoingDonation;
  userRole: Role;
  onMarkComplete: (ongoingId: number) => void;
  onCancel: (ongoingId: number) => void;
  loading?: boolean;
  currentUserId?: number;
}

const OngoingDonationCard: React.FC<OngoingDonationCardProps> = ({
  ongoing,
  userRole,
  onMarkComplete,
  onCancel,
  loading = false,
  currentUserId,
}) => {
  // Get NGO and Donor from Redux state as fallback
  const { currentNGO } = useAppSelector((state) => state.ngo);
  const { currentDonor } = useAppSelector((state) => state.donor);

  // Use Redux data if ongoing relations are undefined
  const ngo = ongoing.ngo || currentNGO;
  const donor = ongoing.donor || currentDonor;

  // Modal state
  const [showCancelModal, setShowCancelModal] = useState(false);

  const isCompleted = ongoing.ngoCompleted && ongoing.donorCompleted;
  const userHasCompleted =
    userRole === Role.NGO ? ongoing.ngoCompleted : ongoing.donorCompleted;
  const otherHasCompleted =
    userRole === Role.NGO ? ongoing.donorCompleted : ongoing.ngoCompleted;

  const getCOmpletedStatus = () => {
    if (isCompleted) return "2/2 Completed";
    if (userHasCompleted || otherHasCompleted) return "1/2 Completed";
    return "0/2 Completed";
  };

  const handleConfirmCancel = () => {
    setShowCancelModal(false);
    onCancel(ongoing.id);
  };

  return (
    <View style={[styles.card, isCompleted && styles.cardCompleted]}>
      {/* Header with item and date */}
      <View style={styles.header}>
        <View style={styles.itemSection}>
          <View style={styles.iconContainer}>
            <Ionicons
              name={getDonationItemIcon(ongoing.donorAd.donationItem)}
              size={moderateScale(24)}
              color={getDonationItemColor(ongoing.donorAd.donationItem)}
            />
          </View>
          <View style={styles.itemInfo}>
            <TextComponent size="medium" color="black">
              {formatDonationItemName(ongoing.donorAd.donationItem)}
            </TextComponent>
            <TextComponent size="xs" color="grey">
              Qty: {ongoing.donorAd.quantity}
            </TextComponent>
          </View>
        </View>
      </View>

      {/* Location and Donor/NGO info */}
      <View style={styles.infoSection}>
        <View style={styles.locationContainer}>
          <Ionicons
            name="location"
            size={moderateScale(14)}
            color={COLORS.gray}
          />
          <TextComponent size="xs" color="grey">
            {ongoing.donorAd.society}, {ongoing.donorAd.city}
          </TextComponent>
        </View>

        {/* Counterpart info */}
        <View style={styles.partnerContainer}>
          <Ionicons
            name="person"
            size={moderateScale(14)}
            color={COLORS.primary}
          />
          <TextComponent size="xs" color="grey">
            {userRole === Role.NGO
              ? `By: ${donor?.firstName || "Donor"}`
              : `For: ${ngo?.NGOName || "NGO"}`}
          </TextComponent>
        </View>

        {/* Posted date */}
        <View style={styles.dateContainer}>
          <Ionicons
            name="calendar-outline"
            size={moderateScale(14)}
            color={COLORS.gray}
          />
          <TextComponent size="xs" color="grey">
            Posted {formatRelativeTime(ongoing.donorAd.createdAt)}
          </TextComponent>
        </View>
      </View>

      {/* Completion Status Bar */}
      <View style={styles.completionSection}>
        <View style={styles.completionBar}>
          {/* NGO Completion */}
          <View style={styles.completionItem}>
            <View
              style={[
                styles.completionDot,
                ongoing.ngoCompleted
                  ? styles.completionDotCompleted
                  : styles.completionDotPending,
              ]}
            >
              {ongoing.ngoCompleted && (
                <Ionicons
                  name="checkmark"
                  size={moderateScale(12)}
                  color="white"
                />
              )}
            </View>
            <TextComponent
              size="xs"
              color={ongoing.ngoCompleted ? "danger" : "grey"}
            >
              {ngo?.NGOName || "NGO"}
            </TextComponent>
          </View>

          {/* Separator */}
          <View style={styles.separator} />

          {/* Donor Completion */}
          <View style={styles.completionItem}>
            <View
              style={[
                styles.completionDot,
                ongoing.donorCompleted
                  ? styles.completionDotCompleted
                  : styles.completionDotPending,
              ]}
            >
              {ongoing.donorCompleted && (
                <Ionicons
                  name="checkmark"
                  size={moderateScale(12)}
                  color="white"
                />
              )}
            </View>
            <TextComponent
              size="xs"
              color={ongoing.donorCompleted ? "danger" : "grey"}
            >
              {`${donor?.firstName || ""} ${donor?.lastName || ""}`.trim() ||
                "Donor"}
            </TextComponent>
          </View>
        </View>

        {/* Progress Text */}
        <View style={styles.progressTextContainer}>
          <TextComponent size="xs" color="grey">
            {getCOmpletedStatus()}
          </TextComponent>
        </View>
      </View>

      {/* Action Buttons */}
      {!isCompleted && (
        <View style={styles.actionSection}>
          <ButtonComponent
            onPress={() => onMarkComplete(ongoing.id)}
            buttonText={userHasCompleted ? "Marked" : "Mark Complete"}
            variant="primary"
            size="small"
            icon={userHasCompleted ? "checkmark-done" : "checkmark"}
            disabled={userHasCompleted || loading}
            loading={loading}
          />

          <ButtonComponent
            onPress={() => setShowCancelModal(true)}
            buttonText="Cancel"
            variant="danger"
            size="small"
            icon="trash-outline"
            disabled={loading}
          />
        </View>
      )}

      {/* Completion Message */}
      {isCompleted && (
        <View style={styles.completedMessage}>
          <Ionicons
            name="checkmark-circle"
            size={moderateScale(20)}
            color={COLORS.success}
          />
          <TextComponent size="small" color="black">
            Donation Completed
          </TextComponent>
          <TextComponent size="xs" color="grey">
            {new Date(ongoing.completedAt || "").toLocaleDateString()}
          </TextComponent>
        </View>
      )}

      {/* Cancel Donation Confirmation Modal */}
      <ConfirmationModal
        visible={showCancelModal}
        onClose={() => setShowCancelModal(false)}
        icon="trash-outline"
        iconColor={COLORS.danger}
        title="Cancel Donation?"
        titleColor="black"
        text="Are you sure you want to cancel this donation? This action cannot be undone."
        textColor="grey"
        buttons={[
          {
            label: "Keep",
            variant: "secondary",
            onPress: () => setShowCancelModal(false),
          },
          {
            label: "Cancel Donation",
            variant: "danger",
            onPress: handleConfirmCancel,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: moderateScale(12),
    padding: moderateScale(16),
    marginVertical: moderateVerticalScale(8),
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.warning,
  },
  cardCompleted: {
    borderLeftColor: COLORS.success,
    opacity: 0.9,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: moderateVerticalScale(12),
  },
  itemSection: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  iconContainer: {
    width: moderateScale(44),
    height: moderateScale(44),
    borderRadius: moderateScale(22),
    backgroundColor: COLORS.lightGray,
    justifyContent: "center",
    alignItems: "center",
    marginRight: moderateScale(10),
  },
  itemInfo: {
    flex: 1,
  },
  statusBadge: {
    marginLeft: moderateScale(8),
  },
  infoSection: {
    marginBottom: moderateVerticalScale(12),
    gap: moderateVerticalScale(6),
  },
  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(6),
  },
  partnerContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(6),
  },
  dateContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(6),
  },
  completionSection: {
    marginVertical: moderateVerticalScale(12),
    paddingVertical: moderateVerticalScale(10),
    backgroundColor: COLORS.lightGray,
    borderRadius: moderateScale(8),
  },
  completionBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  completionItem: {
    alignItems: "center",
    gap: moderateVerticalScale(4),
  },
  completionDot: {
    width: moderateScale(28),
    height: moderateScale(28),
    borderRadius: moderateScale(14),
    borderWidth: 2,
    borderColor: COLORS.border,
    justifyContent: "center",
    alignItems: "center",
  },
  completionDotPending: {
    backgroundColor: COLORS.border,
    borderColor: COLORS.border,
  },
  completionDotCompleted: {
    backgroundColor: COLORS.success,
    borderColor: COLORS.success,
  },
  separator: {
    width: 2,
    height: moderateScale(24),
    backgroundColor: COLORS.border,
  },
  progressTextContainer: {
    marginTop: moderateVerticalScale(8),
    alignItems: "center",
  },
  actionSection: {
    flexDirection: "row",
    marginTop: moderateVerticalScale(12),
    justifyContent: "space-between",
  },
  completeButtonWrapper: {
    flex: 1,
  },
  cancelButtonWrapper: {
    flex: 1,
  },
  completedMessage: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: moderateScale(8),
    paddingVertical: moderateVerticalScale(12),
    paddingHorizontal: moderateScale(10),
    backgroundColor: COLORS.successLight,
    borderRadius: moderateScale(8),
    marginTop: moderateVerticalScale(10),
  },
});

export default OngoingDonationCard;
