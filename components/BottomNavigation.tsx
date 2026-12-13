
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from "react-native";

import { colors, spacing, fontSizes } from "../theme/theme";

export type Tab = "search" | "saved";

interface Props {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export default function BottomNavigation({
  activeTab,
  onTabChange,
}: Props) {
  return (
    <View style={styles.container}>
      <Pressable
        style={[
          styles.tab,
          activeTab === "search" && styles.activeTab,
        ]}
        onPress={() => onTabChange("search")}
        accessibilityRole="tab"
        accessibilityLabel="Search artworks"
        accessibilityState={{
          selected: activeTab === "search",
        }}
      >
        <Text
          accessible={false}
          style={[
            styles.icon,
            activeTab === "search" && styles.activeText,
          ]}
        >
          ⌕
        </Text>

        <Text
          style={[
            styles.label,
            activeTab === "search" && styles.activeText,
          ]}
        >
          Search
        </Text>
      </Pressable>

      <Pressable
        style={[
          styles.tab,
          activeTab === "saved" && styles.activeTab,
        ]}
        onPress={() => onTabChange("saved")}
        accessibilityRole="tab"
        accessibilityLabel="Saved artworks"
        accessibilityState={{
          selected: activeTab === "saved",
        }}
      >
        <Text
          accessible={false}
          style={[
            styles.icon,
            activeTab === "saved" && styles.activeText,
          ]}
        >
          ♥
        </Text>

        <Text
          style={[
            styles.label,
            activeTab === "saved" && styles.activeText,
          ]}
        >
          Saved
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    padding: spacing.small,
    gap: 8,
  },

  tab: {
    flex: 1,
    minHeight: 64,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.small,
  },

  activeTab: {
    backgroundColor: colors.primary,
  },

  icon: {
    fontSize: 26,
    color: colors.secondaryText,
  },

  label: {
    fontSize: fontSizes.body,
    color: colors.text,
    fontWeight: "bold",
    textAlign: "center",
  },

  activeText: {
    color: "#FFFFFF",
  },
});
