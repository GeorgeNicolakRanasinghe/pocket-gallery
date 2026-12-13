import { Text, View } from "react-native";
import { useAppTheme } from "../hooks/useAppTheme";
import { serif } from "../theme/theme";

export default function GalleryHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  const { colors, fontSizes, spacing } = useAppTheme();
  return (
    <View style={{ marginBottom: spacing.medium, flexDirection: "row", alignItems: "center", gap: 12 }}>
      <View style={{
        width: 44, height: 54, borderTopLeftRadius: 22, borderTopRightRadius: 22,
        backgroundColor: colors.walnut, alignItems: "center", justifyContent: "flex-end",
        borderColor: colors.bronze, borderWidth: 1, paddingBottom: 8,
      }}>
        <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.gold, marginBottom: 4 }} />
        <View style={{ flexDirection: "row", gap: 4, borderColor: colors.gold, borderTopWidth: 2, borderBottomWidth: 2, padding: 2 }}>
          {[0, 1, 2, 3].map(key => (
            <View key={key} style={{ width: 2, height: 12, backgroundColor: colors.gold }} />
          ))}
        </View>
      </View>
      <View style={{ flex: 1 }}>
      <Text
        accessibilityRole="header"
        style={{
          color: colors.text,
          fontSize: fontSizes.title,
          fontFamily: serif,
          fontWeight: "bold",
          letterSpacing: -0.6,
        }}
      >
        {title}
      </Text>
      {subtitle && (
        <Text style={{ color: colors.primary, fontSize: fontSizes.small, letterSpacing: 0.6 }}>
          {subtitle}
        </Text>
      )}
      </View>
    </View>
  );
}
