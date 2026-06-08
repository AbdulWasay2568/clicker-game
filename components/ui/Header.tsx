import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React from "react";
import {
    Image,
    StatusBar,
    StyleSheet,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
    moderateScale,
    moderateVerticalScale,
} from "react-native-size-matters";
import { DonorStackNavigationProp } from "../../navigation/types";
import { COLORS } from "../../utils/colors";
import TextComponent from "./text/TextComponent";

interface HeaderProps {
  title?: string;
  subtitle?: string;
  isTyping?: boolean;
  isOnline?: boolean;
  showBackButton?: boolean;
  showCloseButton?: boolean;
  showMessagesButton?: boolean;
  showEditButton?: boolean;
  showSearchButton?: boolean;
  showCallButton?: boolean;
  showMenuButton?: boolean;
  showNotificationsButton?: boolean;
  isEditMode?: boolean;
  avatar?: string;
  showLogo?: boolean;
  onBackPress?: () => void;
  onClosePress?: () => void;
  onMessagesPress?: () => void;
  onEditPress?: () => void;
  onSearchPress?: () => void;
  onCallPress?: () => void;
  onMenuPress?: () => void;
  onNotificationsPress?: () => void;
}

const Header: React.FC<HeaderProps> = ({
  title,
  subtitle,
  isTyping = false,
  isOnline = false,
  showBackButton = false,
  showCloseButton = false,
  showMessagesButton = false,
  showEditButton = false,
  showSearchButton = false,
  showCallButton = false,
  showMenuButton = false,
  showNotificationsButton = false,
  isEditMode = false,
  avatar,
  showLogo = false,
  onBackPress,
  onClosePress,
  onMessagesPress,
  onEditPress,
  onSearchPress,
  onCallPress,
  onMenuPress,
  onNotificationsPress,
}) => {
  const navigation = useNavigation<DonorStackNavigationProp>();

  const handleBackPress = () => {
    if (onBackPress) {
      onBackPress();
    } else {
      navigation.goBack();
    }
  };

  const handleClosePress = () => {
    if (onClosePress) {
      onClosePress();
    }
  };

  const handleMessagesPress = () => {
    if (onMessagesPress) {
      onMessagesPress();
    } else {
      navigation.navigate("MessagesList");
    }
  };

  const handleEditPress = () => {
    if (onEditPress) {
      onEditPress();
    }
  };

  const handleSearchPress = () => {
    if (onSearchPress) {
      onSearchPress();
    }
  };

  const handleCallPress = () => {
    if (onCallPress) {
      onCallPress();
    }
  };

  const handleMenuPress = () => {
    if (onMenuPress) {
      onMenuPress();
    }
  };

  const handleNotificationsPress = () => {
    if (onNotificationsPress) {
      onNotificationsPress();
    }
  };

  return (
    <SafeAreaView style={styles.headerContainer} edges={["top"]}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <View style={styles.header}>
        {/* Left Section: Back/Close Buttons */}
        <View style={styles.leftSection}>
          {showBackButton && (
            <TouchableOpacity
              onPress={handleBackPress}
              style={styles.headerButton}
              activeOpacity={0.7}
            >
              <Ionicons name="arrow-back" size={24} color={COLORS.white} />
            </TouchableOpacity>
          )}
          {showCloseButton && (
            <TouchableOpacity
              onPress={handleClosePress}
              style={styles.headerButton}
              activeOpacity={0.7}
            >
              <Ionicons name="close" size={24} color={COLORS.white} />
            </TouchableOpacity>
          )}
          {showNotificationsButton && (
            <TouchableOpacity
              onPress={handleNotificationsPress}
              style={styles.headerButton}
              activeOpacity={0.7}
            >
              <Ionicons
                name="notifications-outline"
                size={24}
                color={COLORS.white}
              />
            </TouchableOpacity>
          )}
        </View>

        {/* Center: Logo or Title */}
        {showLogo ? (
          <Image
            source={require("../../../assets/images/logo4.png")}
            style={styles.headerLogo}
            resizeMode="contain"
          />
        ) : avatar ? (
          <View style={styles.chatHeaderInfo}>
            <Image source={{ uri: avatar }} style={styles.avatar} />
            <View>
              <TextComponent size="medium" color="white">
                {title}
              </TextComponent>
              {isTyping ? (
                <TextComponent size="xs" color="white">
                  typing...
                </TextComponent>
              ) : subtitle ? (
                <TextComponent size="xs" color="white">
                  {subtitle}
                </TextComponent>
              ) : null}
            </View>
          </View>
        ) : (
          <View style={styles.headerTitleContainer}>
            <TextComponent size="large" color="white" align="center">
              {title}
            </TextComponent>
            {isTyping ? (
              <TextComponent size="xs" color="white" align="center">
                typing...
              </TextComponent>
            ) : subtitle ? (
              <TextComponent size="xs" color="white" align="center">
                {subtitle}
              </TextComponent>
            ) : null}
          </View>
        )}

        {/* Right Buttons */}
        <View style={styles.rightButton}>
          {showSearchButton && (
            <TouchableOpacity
              onPress={handleSearchPress}
              style={styles.headerButton}
              activeOpacity={0.7}
            >
              <Ionicons name="search" size={24} color={COLORS.white} />
            </TouchableOpacity>
          )}

          {showCallButton && (
            <TouchableOpacity
              onPress={handleCallPress}
              style={styles.headerButton}
              activeOpacity={0.7}
            >
              <Ionicons name="call-outline" size={24} color={COLORS.white} />
            </TouchableOpacity>
          )}
          {showMenuButton && (
            <TouchableOpacity
              onPress={handleMenuPress}
              style={styles.headerButton}
              activeOpacity={0.7}
            >
              <Ionicons
                name="ellipsis-vertical"
                size={24}
                color={COLORS.white}
              />
            </TouchableOpacity>
          )}
          {showEditButton && (
            <TouchableOpacity
              onPress={handleEditPress}
              style={styles.headerButton}
              activeOpacity={0.7}
            >
              <Ionicons
                name={isEditMode ? "checkmark" : "create-outline"}
                size={28}
                color={COLORS.white}
              />
            </TouchableOpacity>
          )}
          {showMessagesButton && (
            <TouchableOpacity
              onPress={handleMessagesPress}
              style={styles.headerButton}
              activeOpacity={0.7}
            >
              <Ionicons
                name="chatbubble-ellipses-outline"
                size={28}
                color={COLORS.white}
              />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    // paddingTop: StatusBar.currentHeight || 0,
    backgroundColor: COLORS.primary,
  },
  header: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: moderateScale(16),
    paddingVertical: moderateVerticalScale(8),
    position: "relative",
    backgroundColor: COLORS.primary,
    minHeight: moderateVerticalScale(48),
  },
  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(12),
    flex: 0,
    position: "absolute",
    left: moderateScale(20),
  },
  leftButton: {
    minWidth: moderateScale(40),
    alignItems: "flex-start",
  },
  rightButton: {
    minWidth: moderateScale(40),
    alignItems: "flex-end",
    flexDirection: "row",
    gap: moderateScale(8),
    position: "absolute",
    right: moderateScale(16),
  },
  headerButton: {
    padding: moderateScale(4),
    borderRadius: moderateScale(24),
    backgroundColor: COLORS.overlayLight,
  },
  headerTitleContainer: {
    flex: 1,
    alignItems: "center",
  },
  chatHeaderInfo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    gap: moderateScale(12),
  },
  avatar: {
    width: moderateScale(36),
    height: moderateScale(36),
    borderRadius: moderateScale(18),
  },
  headerLogo: {
    width: moderateScale(100),
    height: moderateScale(60),
  },
});

export default Header;
