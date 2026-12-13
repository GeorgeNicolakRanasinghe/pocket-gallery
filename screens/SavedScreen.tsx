import {
  View,
  Text,
  FlatList,
  Pressable,
  ActivityIndicator,
  StyleSheet,
  ScrollView,
} from "react-native";

import ArtworkCard from "../components/ArtworkCard";
import { useFavorites } from "../hooks/useFavorites";
import { Artwork } from "../types/artwork";
import { useAppTheme } from "../hooks/useAppTheme";

interface Props {
  active: boolean;
  onArtworkPress: (artwork: Artwork) => void;
  onSearchPress: () => void;
}

export default function SavedScreen({
  active,
  onArtworkPress,
  onSearchPress,
}: Props) {
  const {
    colors,
    spacing,
    fontSizes,
    buttonText,
    largeText,
    highContrast,
  } = useAppTheme();

  const {
    artworks,
    loading,
    error,
    loadFavorites,
  } = useFavorites(active);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      padding: spacing.medium,
    },

    heading: {
      fontSize: fontSizes.title,
      fontWeight: "bold",
      color: colors.primary,
      marginBottom: spacing.small,
    },

    subtitle: {
      fontSize: fontSizes.body,
      color: colors.secondaryText,
      marginBottom: spacing.medium,
    },

    count: {
      fontSize: fontSizes.body,
      color: colors.text,
      marginBottom: spacing.medium,
    },

    messageScroll: {
      flex: 1,
    },

    messageContainer: {
      flexGrow: 1,
      justifyContent: "center",
      alignItems: "center",
      padding: spacing.medium,
      gap: 12,
    },

    emptyIcon: {
      fontSize: largeText ? 76 : 64,
      color: colors.primary,
    },

    emptyTitle: {
      fontSize: fontSizes.subtitle,
      fontWeight: "bold",
      color: colors.text,
      textAlign: "center",
    },

    message: {
      fontSize: fontSizes.body,
      color: colors.secondaryText,
      textAlign: "center",
    },

    error: {
      fontSize: fontSizes.body,
      color: colors.error,
      textAlign: "center",
    },

    errorContainer: {
      width: "100%",
      borderWidth: highContrast ? 2 : 1,
      borderColor: colors.error,
      borderRadius: 8,
      padding: spacing.medium,
      alignItems: "center",
      gap: 12,
    },

    button: {
      backgroundColor: colors.primary,
      minHeight: largeText ? 60 : 48,
      borderRadius: 8,
      paddingHorizontal: 20,
      paddingVertical: 12,
      alignItems: "center",
      justifyContent: "center",
      maxWidth: "100%",
    },

    buttonText: {
      color: buttonText,
      fontSize: fontSizes.body,
      fontWeight: "bold",
      textAlign: "center",
    },

    listContent: {
      paddingBottom: spacing.medium,
    },
  });

  return (
    <View style={styles.container}>
      <Text
        style={styles.heading}
        accessibilityRole="header"
      >
        Saved artworks
      </Text>

      <Text style={styles.subtitle}>
        Your personal artwork collection
      </Text>

      {/* Loading state */}

      {loading && artworks.length === 0 ? (
        <ScrollView
          style={styles.messageScroll}
          contentContainerStyle={styles.messageContainer}
        >
          <ActivityIndicator
            size="large"
            color={colors.primary}
          />

          <Text
            style={styles.message}
            accessibilityLiveRegion="polite"
          >
            Loading saved artworks...
          </Text>
        </ScrollView>
      ) : error ? (

        /* Error state and recovery */

        <ScrollView
          style={styles.messageScroll}
          contentContainerStyle={styles.messageContainer}
        >
          <View style={styles.errorContainer}>
            <Text
              style={styles.error}
              accessibilityLiveRegion="polite"
            >
              {error}
            </Text>

            <Pressable
              style={styles.button}
              onPress={loadFavorites}
              accessibilityRole="button"
              accessibilityLabel="Retry loading saved artworks"
            >
              <Text style={styles.buttonText}>
                Retry
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      ) : artworks.length === 0 ? (

        /* Empty collection state */

        <ScrollView
          style={styles.messageScroll}
          contentContainerStyle={styles.messageContainer}
        >
          <Text
            style={styles.emptyIcon}
            accessible={false}
          >
            {"\u2661"}
          </Text>

          <Text
            style={styles.emptyTitle}
            accessibilityRole="header"
          >
            No saved artworks yet
          </Text>

          <Text style={styles.message}>
            Save your favourite artworks to build
            your personal collection.
          </Text>

          <Pressable
            style={styles.button}
            onPress={onSearchPress}
            accessibilityRole="button"
            accessibilityLabel="Explore artworks"
            accessibilityHint="Opens the artwork search screen"
          >
            <Text style={styles.buttonText}>
              Explore artworks
            </Text>
          </Pressable>
        </ScrollView>
      ) : (

        /* Successfully loaded collection */

        <>
          <Text
            style={styles.count}
            accessibilityLiveRegion="polite"
          >
            {artworks.length}{" "}
            {artworks.length === 1
              ? "saved artwork"
              : "saved artworks"}
          </Text>

          <FlatList
            data={artworks}
            keyExtractor={(item) => String(item.id)}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => (
              <ArtworkCard
                artwork={item}
                onPress={() => onArtworkPress(item)}
              />
            )}
            refreshing={loading}
            onRefresh={loadFavorites}
            showsVerticalScrollIndicator={true}
          />
        </>
      )}
    </View>
  );
}