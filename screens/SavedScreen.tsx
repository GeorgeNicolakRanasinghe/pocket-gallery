
import {
  View,
  Text,
  FlatList,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from "react-native";

import ArtworkCard from "../components/ArtworkCard";
import { useFavorites } from "../hooks/useFavorites";
import { Artwork } from "../types/artwork";
import { colors, spacing, fontSizes } from "../theme/theme";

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
    artworks,
    loading,
    error,
    loadFavorites,
  } = useFavorites(active);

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

      {loading ? (
        <View style={styles.messageContainer}>
          <ActivityIndicator
            size="large"
            color={colors.primary}
          />

          <Text style={styles.message}>
            Loading saved artworks...
          </Text>
        </View>
      ) : error ? (
        <View style={styles.messageContainer}>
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
      ) : artworks.length === 0 ? (
        <View style={styles.messageContainer}>
          <Text
            style={styles.emptyIcon}
            accessible={false}
          >
            ♡
          </Text>

          <Text style={styles.emptyTitle}>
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
          >
            <Text style={styles.buttonText}>
              Explore artworks
            </Text>
          </Pressable>
        </View>
      ) : (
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
            keyExtractor={item => String(item.id)}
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

  messageContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: spacing.large,
    gap: 12,
  },

  emptyIcon: {
    fontSize: 64,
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

  button: {
    backgroundColor: colors.primary,
    minHeight: 48,
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: fontSizes.body,
    fontWeight: "bold",
    textAlign: "center",
  },
});
