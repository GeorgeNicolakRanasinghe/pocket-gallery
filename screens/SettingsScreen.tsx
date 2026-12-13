import {
  View,
  Text,
  ScrollView,
  Switch,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from "react-native";

import { useSettings } from "../context/SettingsContext";
import { useAppTheme } from "../hooks/useAppTheme";

export default function SettingsScreen() {
  const {
    settings,
    loading,
    saving,
    error,
    updateSetting,
    resetSettings,
    reloadSettings,
  } = useSettings();

  const {
    colors,
    spacing,
    fontSizes,
    buttonText,
    largeText,
    highContrast,
  } = useAppTheme();

  function handleReset() {
    Alert.alert(
      "Reset settings?",
      "All preferences will return to their default values. Your saved artworks will not be removed.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Reset",
          style: "destructive",
          onPress: () => {
            void resetSettings();
          },
        },
      ]
    );
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },

    content: {
      padding: spacing.medium,
      paddingBottom: spacing.large,
    },

    title: {
      fontSize: fontSizes.title,
      fontWeight: "bold",
      color: colors.text,
      marginBottom: spacing.small,
    },

    subtitle: {
      fontSize: fontSizes.body,
      color: colors.secondaryText,
      marginBottom: spacing.large,
    },

    section: {
      backgroundColor: colors.surface,
      borderWidth: highContrast ? 2 : 1,
      borderColor: colors.border,
      borderRadius: 10,
      padding: spacing.medium,
      marginBottom: spacing.medium,
    },

    sectionTitle: {
      fontSize: fontSizes.subtitle,
      fontWeight: "bold",
      color: colors.primary,
      marginBottom: spacing.medium,
    },

    settingRow: {
      flexDirection: largeText ? "column" : "row",
      alignItems: largeText ? "flex-start" : "center",
      minHeight: 64,
      gap: 12,
    },

    settingInformation: {
      flex: largeText ? 0 : 1,
      width: largeText ? "100%" : undefined,
    },

    settingTitle: {
      fontSize: fontSizes.body,
      fontWeight: "bold",
      color: colors.text,
      marginBottom: 5,
    },

    description: {
      fontSize: fontSizes.body,
      color: colors.secondaryText,
      marginBottom: spacing.small,
    },

    divider: {
      height: highContrast ? 2 : 1,
      backgroundColor: colors.border,
      marginVertical: spacing.medium,
    },

    loadingContainer: {
      alignItems: "center",
      justifyContent: "center",
      padding: spacing.medium,
      gap: 10,
    },

    errorContainer: {
      borderWidth: highContrast ? 2 : 1,
      borderColor: colors.error,
      borderRadius: 8,
      padding: spacing.medium,
      marginBottom: spacing.medium,
    },

    errorText: {
      color: colors.error,
      fontSize: fontSizes.body,
      marginBottom: spacing.small,
    },

    primaryButton: {
      backgroundColor: colors.primary,
      borderRadius: 8,
      minHeight: largeText ? 60 : 48,
      padding: 12,
      alignItems: "center",
      justifyContent: "center",
    },

    buttonText: {
      color: buttonText,
      fontSize: fontSizes.body,
      fontWeight: "bold",
      textAlign: "center",
    },

    resetButton: {
      borderWidth: highContrast ? 2 : 1,
      borderColor: colors.error,
      borderRadius: 8,
      minHeight: largeText ? 60 : 48,
      padding: 12,
      marginTop: spacing.small,
      justifyContent: "center",
      alignItems: "center",
    },

    resetButtonText: {
      color: colors.error,
      fontSize: fontSizes.body,
      fontWeight: "bold",
      textAlign: "center",
    },

    disabledButton: {
      opacity: 0.6,
    },

    source: {
      fontSize: fontSizes.small,
      color: colors.secondaryText,
      marginTop: spacing.small,
    },

    settingStatus: {
      fontSize: fontSizes.small,
      color: colors.text,
      fontWeight: "bold",
    },

    switchContainer: {
      alignItems: "center",
      justifyContent: "center",
      minWidth: 48,
      minHeight: 48,
    },
  });

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={true}
    >
      <Text
        style={styles.title}
        accessibilityRole="header"
      >
        Settings
      </Text>

      <Text style={styles.subtitle}>
        Personalise your gallery experience
      </Text>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator
            size="large"
            color={colors.primary}
          />

          <Text style={styles.description}>
            Loading preferences...
          </Text>
        </View>
      ) : (
        <>
          {/* Accessibility settings */}

          <View style={styles.section}>
            <Text
              style={styles.sectionTitle}
              accessibilityRole="header"
            >
              Accessibility
            </Text>

            <View style={styles.settingRow}>
              <View style={styles.settingInformation}>
                <Text style={styles.settingTitle}>
                  Large text
                </Text>

                <Text style={styles.description}>
                  Make artwork information easier to read.
                </Text>
              </View>

              <View style={styles.switchContainer}>
                <Switch
                  value={settings.largeText}
                  disabled={saving}
                  onValueChange={(value) => {
                    void updateSetting("largeText", value);
                  }}
                  accessibilityLabel="Large text"
                  accessibilityHint="Increases application text size"
                  trackColor={{
                    false: highContrast
                      ? "#777777"
                      : colors.border,
                    true: colors.primary,
                  }}
                  thumbColor={
                    highContrast && settings.largeText
                      ? "#000000"
                      : "#FFFFFF"
                  }
                />

                <Text
                  style={styles.settingStatus}
                  accessible={false}
                >
                  {settings.largeText ? "On" : "Off"}
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.settingRow}>
              <View style={styles.settingInformation}>
                <Text style={styles.settingTitle}>
                  High contrast
                </Text>

                <Text style={styles.description}>
                  Improve text and interface visibility.
                </Text>
              </View>

              <View style={styles.switchContainer}>
                <Switch
                  value={settings.highContrast}
                  disabled={saving}
                  onValueChange={(value) => {
                    void updateSetting("highContrast", value);
                  }}
                  accessibilityLabel="High contrast"
                  accessibilityHint="Improves interface contrast"
                  trackColor={{
                    false: highContrast
                      ? "#777777"
                      : colors.border,
                    true: colors.primary,
                  }}
                  thumbColor={
                    highContrast && settings.highContrast
                      ? "#000000"
                      : "#FFFFFF"
                  }
                />

                <Text
                  style={styles.settingStatus}
                  accessible={false}
                >
                  {settings.highContrast ? "On" : "Off"}
                </Text>
              </View>
            </View>
          </View>

          {/* Data usage settings */}

          <View style={styles.section}>
            <Text
              style={styles.sectionTitle}
              accessibilityRole="header"
            >
              Data usage
            </Text>

            <View style={styles.settingRow}>
              <View style={styles.settingInformation}>
                <Text style={styles.settingTitle}>
                  Data saver
                </Text>

                <Text style={styles.description}>
                  Show five artworks at a time. Load online images only
                  on request. Favourites save information only.
                  Downloaded images remain available offline.
                </Text>
              </View>

              <View style={styles.switchContainer}>
                <Switch
                  value={settings.dataSaver}
                  disabled={saving}
                  onValueChange={(value) => {
                    void updateSetting("dataSaver", value);
                  }}
                  accessibilityLabel="Data saver"
                  accessibilityHint="Loads five results at a time and stops automatic image downloads"
                  trackColor={{
                    false: highContrast
                      ? "#777777"
                      : colors.border,
                    true: colors.primary,
                  }}
                  thumbColor={
                    highContrast && settings.dataSaver
                      ? "#000000"
                      : "#FFFFFF"
                  }
                />

                <Text
                  style={styles.settingStatus}
                  accessible={false}
                >
                  {settings.dataSaver ? "On" : "Off"}
                </Text>
              </View>
            </View>
          </View>

          {/* Saving feedback */}

          {saving && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator color={colors.primary} />

              <Text
                style={styles.description}
                accessibilityLiveRegion="polite"
              >
                Saving preferences...
              </Text>
            </View>
          )}

          {/* Error recovery */}

          {error && (
            <View style={styles.errorContainer}>
              <Text
                style={styles.errorText}
                accessibilityLiveRegion="polite"
              >
                {error}
              </Text>

              <Pressable
                style={styles.primaryButton}
                onPress={() => {
                  void reloadSettings();
                }}
                disabled={saving}
                accessibilityRole="button"
              >
                <Text style={styles.buttonText}>
                  Reload preferences
                </Text>
              </Pressable>
            </View>
          )}

          {/* Reset settings */}

          <View style={styles.section}>
            <Text
              style={styles.sectionTitle}
              accessibilityRole="header"
            >
              Manage preferences
            </Text>

            <Text style={styles.description}>
              Your preferences are stored on this device.
            </Text>

            <Pressable
              style={[
                styles.resetButton,
                saving && styles.disabledButton,
              ]}
              onPress={handleReset}
              disabled={saving}
              accessibilityRole="button"
              accessibilityLabel="Reset all settings"
              accessibilityState={{ disabled: saving }}
            >
              <Text style={styles.resetButtonText}>
                Reset to default settings
              </Text>
            </Pressable>
          </View>

          {/* Application information */}

          <View style={styles.section}>
            <Text
              style={styles.sectionTitle}
              accessibilityRole="header"
            >
              About Pocket Gallery
            </Text>

            <Text style={styles.description}>
              Explore, discover and save artworks from
              the Cleveland Museum of Art.
            </Text>

            <Text style={styles.source}>
              Source: Cleveland Museum of Art Open Access
              Collection
            </Text>
          </View>
        </>
      )}
    </ScrollView>
  );
}
