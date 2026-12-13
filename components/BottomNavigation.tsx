import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from "react-native";

import { useAppTheme } from "../hooks/useAppTheme";
import { serif } from "../theme/theme";

export type Tab = "search" | "saved" | "settings";

interface Props {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const tabs: {
  id: Tab;
  label: string;
  icon: string;
}[] = [
  {
    id: "search",
    label: "Search",
    icon: "⌕",
  },
  {
    id: "saved",
    label: "Saved",
    icon: "♥",
  },
  {
    id: "settings",
    label: "Settings",
    icon: "⚙",
  },
];

export default function BottomNavigation({
  activeTab,
  onTabChange,
}: Props) {
  const {
    colors,
    spacing,
    fontSizes,
    highContrast,
    largeText,
  } = useAppTheme();

  const styles = StyleSheet.create({
    container: {
      flexDirection: "row",
      backgroundColor: colors.walnut,
      borderTopWidth: 1,
      borderTopColor: colors.gold,
      paddingHorizontal: spacing.small,
      paddingVertical: spacing.small,
      gap: 6,
    },

    tab: {
      flex: 1,
      minHeight: largeText ? 76 : 64,
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: 8,
      paddingHorizontal: 4,
      borderRadius: 20,
    },

    selectedTab: {
      backgroundColor: colors.gold,
    },

    icon: {
      fontSize: largeText ? 32 : 26,
      color: colors.gold,
      marginBottom: 4,
    },

    label: {
      fontFamily: serif,
      fontSize: fontSizes.body,
      fontWeight: "bold",
      color: highContrast ? colors.text : colors.background,
      textAlign: "center",
    },

    selectedText: {
      color: highContrast ? colors.background : colors.primary,
    },
  });

  return (
    <View
      style={styles.container}
      accessibilityRole="tablist"
    >
      {tabs.map((tab) => {
        const selected = activeTab === tab.id;

        return (
          <Pressable
            key={tab.id}
            style={[
              styles.tab,
              selected && styles.selectedTab,
            ]}
            onPress={() => onTabChange(tab.id)}
            accessibilityRole="tab"
            accessibilityLabel={tab.label}
            accessibilityState={{
              selected: selected,
            }}
          >
            <Text
              accessible={false}
              style={[
                styles.icon,
                selected && styles.selectedText,
              ]}
            >
              {tab.icon}
            </Text>

            <Text
              style={[
                styles.label,
                selected && styles.selectedText,
              ]}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
