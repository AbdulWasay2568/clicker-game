import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";
import {
  moderateScale,
  moderateVerticalScale,
} from "react-native-size-matters";
import { COLORS } from "../../utils/colors";
import TextComponent from "../ui/text/TextComponent";

interface ContactSectionProps {
  title?: string;
  iconColor?: string;
}

const ContactSection: React.FC<ContactSectionProps> = () => {
  const contactInfo = [
    {
      icon: "mail-outline",
      iconColor: COLORS.primary,
      text: "support@givio.com",
    },
    {
      icon: "call-outline",
      iconColor: COLORS.primary,
      text: "+1 (555) 123-4567",
    },
    {
      icon: "time-outline",
      iconColor: COLORS.primary,
      text: "Mon-Fri: 9:00 AM - 6:00 PM",
    },
  ];
  return (
    <View style={styles.contactContainer}>
      <TextComponent size="medium">Other Ways to Reach Us</TextComponent>
      {contactInfo.map((item, index) => (
        <View key={index} style={styles.contactItem}>
          <Ionicons name={item.icon as any} size={20} color={item.iconColor} />
          <TextComponent size="small" color="grey">
            {item.text}
          </TextComponent>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  contactContainer: {
    backgroundColor: COLORS.white,
    borderRadius: moderateScale(15),
    padding: moderateScale(20),
    marginVertical: moderateVerticalScale(20),
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: moderateVerticalScale(10),
    gap: moderateScale(10),
  },
});

export default ContactSection;
