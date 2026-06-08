import GameHeader from "@/components/miner/GameHeader";
import MinerCard from "@/components/miner/MinerCard";
import Sidebar from "@/components/miner/Sidebar";
import { ScrollView, StatusBar, StyleSheet, View } from "react-native";
import {
  moderateScale,
  moderateVerticalScale,
} from "react-native-size-matters";

import { useState } from "react";

interface Miner {
  id: string;
  name: string;
  count?: number;
  total?: number;
  progress?: number;
  income?: string;
  level?: number;
  cost: string;
  costValue: number;
  iconName: any;
  iconColor: string;
  variant: "standard" | "simple";
  unlocked: boolean;
}

const INITIAL_MINER_DATA: Miner[] = [
  {
    id: "1",
    name: "Mining farm",
    count: 51,
    total: 100,
    progress: 0.9,
    income: "93,571",
    level: 13,
    cost: "18.443 million",
    costValue: 18443000,
    iconName: "server-outline",
    iconColor: "#627EEA",
    variant: "standard",
    unlocked: true,
  },
  {
    id: "2",
    name: "Crypto wallet",
    count: 28,
    total: 50,
    progress: 0.4,
    income: "410,979",
    level: 19,
    cost: "18.726 million",
    costValue: 18726000,
    iconName: "wallet-outline",
    iconColor: "#00BCD4",
    variant: "standard",
    unlocked: true,
  },
  {
    id: "3",
    name: "Smart contracts",
    count: 47,
    total: 50,
    progress: 0.1,
    income: "2.759 million",
    level: 1,
    cost: "21.328 million",
    costValue: 21328000,
    iconName: "document-text-outline",
    iconColor: "#4CAF50",
    variant: "standard",
    unlocked: true,
  },
  {
    id: "4",
    name: "Blockchain",
    count: 4,
    total: 25,
    progress: 0.2,
    income: "2.818 million",
    level: 7,
    cost: "18.478 million",
    costValue: 18478000,
    iconName: "cube-outline",
    iconColor: "#03A9F4",
    variant: "standard",
    unlocked: true,
  },
  {
    id: "5",
    name: "Crypto exchange",
    count: 5,
    total: 25,
    progress: 0.05,
    income: "42.272 million",
    level: 1,
    cost: "24.045 million",
    costValue: 24045000,
    iconName: "stats-chart-outline",
    iconColor: "#3F51B5",
    variant: "standard",
    unlocked: true,
  },
  {
    id: "6",
    name: "Bored Monkey Yacht Club",
    cost: "195.283 million",
    costValue: 195283000,
    level: 1,
    iconName: "skull-outline",
    iconColor: "#FFFFFF",
    variant: "simple",
    unlocked: true,
  },
  {
    id: "7",
    name: "Crypto game",
    cost: "2.15 billion",
    costValue: 2150000000,
    level: 1,
    iconName: "game-controller-outline",
    iconColor: "#6B7280",
    variant: "simple",
    unlocked: false,
  },
  {
    id: "8",
    name: "Own ICO",
    cost: "25.799 billion",
    costValue: 25799000000,
    level: 1,
    iconName: "rocket-outline",
    iconColor: "#6B7280",
    variant: "simple",
    unlocked: false,
  },
];

export default function TabOneScreen() {
  const [balance, setBalance] = useState(20698000);
  const [miners, setMiners] = useState<Miner[]>(INITIAL_MINER_DATA);

  const handleUpgrade = (id: string, cost: number) => {
    if (balance >= cost) {
      setBalance((prev) => prev - cost);
      setMiners((prev) =>
        prev.map((m) => {
          if (m.id === id) {
            const newCount = m.count !== undefined ? m.count + 1 : undefined;
            return {
              ...m,
              level: (m.level ?? 0) + 1,
              count: newCount,
            };
          }
          return m;
        }),
      );
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <GameHeader balance={balance} />

      <View style={styles.mainLayout}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          {miners.map((miner) => (
            <MinerCard
              key={miner.id}
              name={miner.name}
              count={String(miner.count)}
              total={String(miner.total)}
              progress={miner.progress}
              income={miner.income}
              level={miner.level}
              cost={miner.cost}
              iconName={miner.iconName}
              iconColor={miner.iconColor}
              variant={miner.variant}
              disabled={!miner.unlocked}
              canAfford={balance >= (miner.costValue ?? 0)}
              onUpgrade={() => handleUpgrade(miner.id, miner.costValue ?? 0)}
            />
          ))}
        </ScrollView>
        <Sidebar />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111827",
  },
  mainLayout: {
    flex: 1,
    flexDirection: "row",
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: moderateScale(15),
    paddingBottom: moderateVerticalScale(100),
  },
});
