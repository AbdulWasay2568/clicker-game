import React from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import {
    moderateVerticalScale
} from "react-native-size-matters";
import TextComponent from "../ui/text/TextComponent";
import StatsCard from "./StatsCard";

interface StatsCardData {
  icon?: keyof typeof import("@expo/vector-icons").Ionicons.glyphMap;
  iconColor?: string;
  iconSize?: number;
  imageUrl?: string;
  value: string | number;
  label: string;
  onPress?: () => void;
  showVerifiedBadge?: boolean;
}

interface StatsCardsProps {
  title: string;
  cards: StatsCardData[];
  containerStyle?: ViewStyle;
  cardsContainerStyle?: ViewStyle;
}

const StatsCards: React.FC<StatsCardsProps> = ({ title, cards }) => {
  // Determine layout based on number of cards
  const useThreeColumns = cards.length > 3;

  return (
    <View style={styles.container}>
      <TextComponent size="large" color="black">
        {title}
      </TextComponent>
      <View
        style={[
          styles.statsContainer,
          useThreeColumns && styles.multiRowContainer,
        ]}
      >
        {cards.map((card, index) => (
          <View
            key={index}
            style={[
              styles.cardWrapper,
              useThreeColumns && styles.multiRowCardWrapper,
            ]}
          >
            <StatsCard
              icon={card.icon}
              iconColor={card.iconColor}
              iconSize={card.iconSize}
              imageUrl={card.imageUrl}
              value={card.value}
              label={card.label}
              onPress={card.onPress}
              showVerifiedBadge={card.showVerifiedBadge}
            />
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: moderateVerticalScale(30),
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  multiRowContainer: {
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  cardWrapper: {
    flex: 1,
  },
  multiRowCardWrapper: {
    flex: 0,
    width: "48%",
    marginBottom: moderateVerticalScale(15),
  },
});

export default StatsCards;
