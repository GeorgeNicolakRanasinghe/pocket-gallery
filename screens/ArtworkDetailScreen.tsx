
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from "react-native";

import { Image } from "expo-image";
import { useState, useEffect } from "react";

import { Artwork } from "../types/artwork";
import { useFavorite } from "../hooks/useFavorite";
import { colors, spacing, fontSizes } from "../theme/theme";

interface Props {
  artwork: Artwork;
  onBack: () => void;
  backLabel?: string;
}

export default function ArtworkDetailScreen({
  artwork,
  onBack,
  backLabel = "Search",
}: Props) {
  const [loading, setLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  const {
    saved,
    checking,
    busy,
    error,
    message,
    localImageUri,
    toggleFavorite,
    checkFavorite,
  } = useFavorite(artwork);

  const title = artwork.title || "Untitled artwork";

  const artist =
    artwork.creators?.[0]?.description ||
    "Unknown artist";

  const imageUrl =
    localImageUri ||
    artwork.images?.web?.url;

  const availableOffline = !!localImageUri;

  useEffect(() => {
    setLoading(true);
    setImageError(false);
  }, [imageUrl]);

  function handleFavoritePress() {
    if (saved) {
      Alert.alert(
        "Remove favourite?",
        "This artwork and its downloaded image will be removed from your saved collection.",
        [
          {
            text: "Cancel",
            style: "cancel",
          },
          {
            text: "Remove",
            style: "destructive",
            onPress: () => {
              void toggleFavorite();
            },
          },
        ]
      );
    } else {
      void toggleFavorite();
    }
  }

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.backButton}
        onPress={onBack}
        disabled={busy}
        accessibilityRole="button"
        accessibilityLabel={`Back to ${backLabel}`}
        accessibilityState={{ disabled: busy }}
      >
        <Text style={styles.backText}>
          ← Back to {backLabel}
        </Text>
      </Pressable>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={true}
      >
        <Text
          style={styles.title}
          accessibilityRole="header"
        >
          {title}
        </Text>

        <Text style={styles.artist}>
          {artist}
        </Text>

        {imageUrl && !imageError ? (
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: imageUrl }}
              style={styles.image}
              contentFit="contain"
              cachePolicy="memory-disk"
              transition={200}
              accessible={true}
              accessibilityLabel={`Artwork: ${title}, by ${artist}`}
              onLoadStart={() => setLoading(true)}
              onLoad={() => setLoading(false)}
              onError={() => {
                setLoading(false);
                setImageError(true);
              }}
            />

            {loading && (
              <View style={styles.loadingOverlay}>
                <ActivityIndicator
                  size="large"
                  color={colors.primary}
                />

                <Text style={styles.body}>
                  Loading image...
                </Text>
              </View>
            )}
          </View>
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.body}>
              {imageError
                ? "Image unavailable"
                : "No image available"}
            </Text>

            {imageError && (
              <Pressable
                style={styles.backButton}
                accessibilityRole="button"
                onPress={() => {
                  setLoading(true);
                  setImageError(false);
                }}
              >
                <Text style={styles.backText}>
                  Retry image
                </Text>
              </Pressable>
            )}
          </View>
        )}

        {/* Offline availability */}

        {saved && (
          <View style={styles.offlineSection}>
            <Text
              style={styles.offlineTitle}
              accessibilityLiveRegion="polite"
            >
              Offline availability
            </Text>

            <Text style={styles.offlineText}>
              ✓ Artwork information saved offline
            </Text>

            {availableOffline && !imageError ? (
              <Text style={styles.offlineText}>
                ✓ Image available offline
              </Text>
            ) : (
              <Text style={styles.offlineWarning}>
                {artwork.images?.web?.url
                  ? "Image is not available offline."
                  : "This artwork has no image."}
              </Text>
            )}
          </View>
        )}

        {/* Favourite controls */}

        <View style={styles.favoriteSection}>
          {checking ? (
            <View style={styles.favoriteLoading}>
              <ActivityIndicator
                color={colors.primary}
              />

              <Text style={styles.body}>
                Checking favourite status...
              </Text>
            </View>
          ) : error === "Unable to check favourite status." ? (
            <Pressable
              style={styles.favoriteButton}
              onPress={checkFavorite}
              accessibilityRole="button"
            >
              <Text style={styles.favoriteButtonText}>
                Retry favourite status
              </Text>
            </Pressable>
          ) : (
            <Pressable
              style={[
                styles.favoriteButton,
                saved && styles.removeButton,
                busy && styles.disabledButton,
              ]}
              onPress={handleFavoritePress}
              disabled={busy}
              accessibilityRole="button"
              accessibilityLabel={
                saved
                  ? "Remove from favourites"
                  : "Save to favourites"
              }
              accessibilityState={{
                disabled: busy,
                busy: busy,
              }}
            >
              {busy ? (
                <View style={styles.busyContainer}>
                  <ActivityIndicator color="#FFFFFF" />

                  <Text style={styles.favoriteButtonText}>
                    {saved
                      ? "Removing artwork..."
                      : "Saving artwork..."}
                  </Text>
                </View>
              ) : (
                <Text style={styles.favoriteButtonText}>
                  {saved
                    ? "♥ Remove from favourites"
                    : "♡ Save to favourites"}
                </Text>
              )}
            </Pressable>
          )}

          {message && (
            <Text
              style={styles.successMessage}
              accessibilityLiveRegion="polite"
            >
              {message}
            </Text>
          )}

          {error && (
            <Text
              style={styles.errorMessage}
              accessibilityLiveRegion="polite"
            >
              {error}
            </Text>
          )}
        </View>

        {/* Artwork information */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Artwork information
          </Text>

          <Text style={styles.label}>Artist</Text>
          <Text style={styles.body}>{artist}</Text>

          <Text style={styles.label}>Creation date</Text>
          <Text style={styles.body}>
            {artwork.creation_date || "Date unknown"}
          </Text>

          <Text style={styles.label}>Artwork type</Text>
          <Text style={styles.body}>
            {artwork.type || "Type unknown"}
          </Text>

          <Text style={styles.label}>Culture</Text>
          <Text style={styles.body}>
            {artwork.culture?.length
              ? artwork.culture.join(", ")
              : "Culture unknown"}
          </Text>
        </View>

        {/* Artwork description */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            About this artwork
          </Text>

          <Text style={styles.body}>
            {artwork.description ||
              "No description is available for this artwork."}
          </Text>
        </View>

        <Text style={styles.source}>
          Source: Cleveland Museum of Art
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.medium,
  },

  content: {
    paddingBottom: spacing.large,
  },

  backButton: {
    backgroundColor: colors.primary,
    minHeight: 48,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: spacing.medium,
  },

  backText: {
    color: "#FFFFFF",
    fontSize: fontSizes.body,
    fontWeight: "bold",
    textAlign: "center",
  },

  title: {
    fontSize: fontSizes.title,
    fontWeight: "bold",
    color: colors.text,
    marginBottom: spacing.small,
  },

  artist: {
    fontSize: fontSizes.subtitle,
    color: colors.secondaryText,
    marginBottom: spacing.medium,
  },

  imageContainer: {
    width: "100%",
    height: 320,
    borderRadius: 10,
    overflow: "hidden",
    backgroundColor: colors.surface,
    marginBottom: spacing.medium,
  },

  image: {
    width: "100%",
    height: "100%",
  },

  loadingOverlay: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },

  placeholder: {
    minHeight: 200,
    backgroundColor: colors.surface,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    padding: spacing.medium,
    marginBottom: spacing.medium,
  },

  offlineSection: {
    backgroundColor: "#F0FDF4",
    borderColor: "#86EFAC",
    borderWidth: 1,
    borderRadius: 10,
    padding: spacing.medium,
    marginBottom: spacing.medium,
  },

  offlineTitle: {
    fontSize: fontSizes.subtitle,
    fontWeight: "bold",
    color: "#166534",
    marginBottom: spacing.small,
  },

  offlineText: {
    color: "#166534",
    fontSize: fontSizes.body,
    marginBottom: 4,
  },

  offlineWarning: {
    color: "#92400E",
    fontSize: fontSizes.body,
    marginTop: 4,
  },

  favoriteSection: {
    marginBottom: spacing.medium,
  },

  favoriteButton: {
    backgroundColor: colors.primary,
    minHeight: 52,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    justifyContent: "center",
    alignItems: "center",
  },

  removeButton: {
    backgroundColor: "#B91C1C",
  },

  disabledButton: {
    opacity: 0.6,
  },

  favoriteButtonText: {
    color: "#FFFFFF",
    fontSize: fontSizes.body,
    fontWeight: "bold",
    textAlign: "center",
  },

  busyContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  favoriteLoading: {
    alignItems: "center",
    padding: spacing.medium,
    gap: 8,
  },

  successMessage: {
    color: "#166534",
    fontSize: fontSizes.body,
    textAlign: "center",
    marginTop: spacing.small,
  },

  errorMessage: {
    color: colors.error,
    fontSize: fontSizes.body,
    textAlign: "center",
    marginTop: spacing.small,
  },

  section: {
    backgroundColor: colors.surface,
    padding: spacing.medium,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.medium,
  },

  sectionTitle: {
    fontSize: fontSizes.subtitle,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: spacing.medium,
  },

  label: {
    fontSize: fontSizes.body,
    fontWeight: "bold",
    color: colors.text,
    marginTop: spacing.small,
  },

  body: {
    fontSize: fontSizes.body,
    color: colors.text,
    marginBottom: spacing.small,
  },

  source: {
    fontSize: fontSizes.small,
    color: colors.secondaryText,
    textAlign: "center",
    marginTop: spacing.medium,
  },
});
