import { type ComponentRef, useRef } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { useAppTheme } from "../hooks/useAppTheme";

interface Props {
  value: string;
  onChangeText: (value: string) => void;
  onClear: () => void;
  onSubmit?: () => void;
  label: string;
  placeholder: string;
  expand?: boolean;
}

export default function SearchField({
  value, onChangeText, onClear, onSubmit, label, placeholder, expand,
}: Props) {
  const input = useRef<ComponentRef<typeof TextInput>>(null);
  const { colors, fontSizes, largeText, highContrast } = useAppTheme();
  const size = largeText ? 60 : 48;

  return (
    <View style={{
      flex: expand ? 1 : undefined,
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.surface,
      borderColor: colors.bronze,
      borderWidth: highContrast ? 2 : 1,
      borderRadius: 16,
    }}>
      <TextInput
        ref={input}
        style={{ flex: 1, minHeight: size, padding: 12, fontSize: fontSizes.body, color: colors.text }}
        accessibilityLabel={label}
        placeholder={placeholder}
        placeholderTextColor={colors.secondaryText}
        selectionColor={colors.primary}
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmit}
        returnKeyType={onSubmit ? "search" : "done"}
      />
      {value.length > 0 && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={onSubmit ? "Clear search and results" : "Clear saved artwork filter"}
          style={{ minWidth: size, minHeight: size, alignItems: "center", justifyContent: "center" }}
          onPress={() => {
            onClear();
            input.current?.focus();
          }}
        >
          <Text style={{ color: colors.primary, fontSize: fontSizes.title }}>×</Text>
        </Pressable>
      )}
    </View>
  );
}
