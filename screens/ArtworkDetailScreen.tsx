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
import { useState } from "react";

import { Artwork } from "../types/artwork";
import { useFavorite } from "../hooks/useFavorite";
import { useAppTheme } from "../hooks/useAppTheme";
import { serif } from "../theme/theme";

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
  const {
    colors,
    spacing,
    fontSizes,
    buttonText,
    largeText,
    highContrast,
    successText,
    successBackground,
    successBorder,
    warningText,
  } = useAppTheme();

  const [loading, setLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  const [imageRequested, setImageRequested] = useState(false);

  const {
    saved,
    dataSaver,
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

  const remoteUrl = artwork.images?.web?.url;
  const imageUrl = localImageUri ||
    (!dataSaver || imageRequested ? remoteUrl : undefined);
  const canLoadImage = !imageUrl && !!remoteUrl && !checking;

  const availableOffline = !!localImageUri;

  const [previousUrl, setPreviousUrl] = useState(imageUrl);
  if (previousUrl !== imageUrl) {
    setPreviousUrl(imageUrl);
    setLoading(true);
    setImageError(false);
  }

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
      alignSelf: "flex-start",
      backgroundColor: colors.primary,
      minHeight: largeText ? 60 : 48,
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderRadius: 18,
      justifyContent: "center",
      alignItems: "center",
      marginBottom: spacing.medium,
    },

    backText: {
      color: buttonText,
      fontSize: fontSizes.body,
      fontWeight: "bold",
      textAlign: "center",
    },

    title: {
      fontFamily: serif,
      textAlign: "center",
      fontSize: fontSizes.title,
      fontWeight: "bold",
      color: colors.text,
      marginBottom: spacing.small,
    },

    artist: {
      textAlign: "center",
      fontFamily: serif,
      fontStyle: "italic",
      fontSize: fontSizes.subtitle,
      color: colors.primary,
      marginBottom: spacing.medium,
    },

    imageContainer: {
      width: "100%",
      height: 320,
      borderRadius: 18,
      overflow: "hidden",
      backgroundColor: colors.walnut,
      marginBottom: spacing.medium,
      borderWidth: highContrast ? 2 : 0,
      borderColor: colors.bronze,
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
      backgroundColor: colors.surface,
      padding: spacing.medium,
      gap: 8,
    },

    loadingText: {
      color: colors.text,
      fontSize: fontSizes.body,
      textAlign: "center",
    },

    placeholder: {
      minHeight: 200,
      backgroundColor: colors.surface,
      borderRadius: 10,
      borderWidth: highContrast ? 2 : 1,
      borderColor: colors.border,
      justifyContent: "center",
      alignItems: "center",
      padding: spacing.medium,
      marginBottom: spacing.medium,
      gap: 8,
    },

    offlineSection: {
      backgroundColor: successBackground,
      borderColor: successBorder,
      borderWidth: highContrast ? 2 : 1,
      borderRadius: 10,
      padding: spacing.medium,
      marginBottom: spacing.medium,
    },

    offlineTitle: {
      fontSize: fontSizes.subtitle,
      fontWeight: "bold",
      color: successText,
      marginBottom: spacing.small,
    },

    offlineText: {
      color: successText,
      fontSize: fontSizes.body,
      marginBottom: 4,
    },

    offlineWarning: {
      color: warningText,
      fontSize: fontSizes.body,
      marginTop: 4,
    },

    favoriteSection: {
      marginBottom: spacing.medium,
    },

    favoriteButton: {
      backgroundColor: colors.primary,
      minHeight: largeText ? 64 : 52,
      borderRadius: 16,
      paddingHorizontal: 16,
      paddingVertical: 14,
      justifyContent: "center",
      alignItems: "center",
    },

    removeButton: {
      backgroundColor: highContrast
        ? colors.surface
        : colors.error,
      borderWidth: highContrast ? 2 : 0,
      borderColor: colors.primary,
    },

    disabledButton: {
      opacity: 0.6,
    },

    favoriteButtonText: {
      color: buttonText,
      fontSize: fontSizes.body,
      fontWeight: "bold",
      textAlign: "center",
    },

    removeButtonText: {
      color: highContrast
        ? colors.primary
        : "#FFFFFF",
    },

    busyContainer: {
      flexDirection: largeText ? "column" : "row",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      width: "100%",
    },

    favoriteLoading: {
      alignItems: "center",
      padding: spacing.medium,
      gap: 8,
    },

    successMessage: {
      color: successText,
      fontSize: fontSizes.body,
      textAlign: "center",
      marginTop: spacing.small,
      padding: spacing.small,
      borderRadius: 8,
      backgroundColor: successBackground,
      borderWidth: 1,
      borderColor: successBorder,
    },

    errorMessage: {
      color: colors.error,
      fontSize: fontSizes.body,
      textAlign: "center",
      marginTop: spacing.small,
      padding: spacing.small,
      borderWidth: highContrast ? 2 : 1,
      borderColor: colors.error,
      borderRadius: 8,
    },

    section: {
      backgroundColor: colors.surface,
      padding: spacing.medium,
      borderRadius: 16,
      borderWidth: highContrast ? 2 : 1,
      borderColor: colors.border,
      marginBottom: spacing.medium,
    },

    sectionTitle: {
      fontFamily: serif,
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
      lineHeight: Math.round(fontSizes.body * 1.5),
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

  return (
    <View style={styles.container}>

      {/* Back navigation */}

      <Pressable
        style={[
          styles.backButton,
          busy && styles.disabledButton,
        ]}
        onPress={onBack}
        disabled={busy}
        accessibilityRole="button"
        accessibilityLabel={`Back to ${backLabel}`}
        accessibilityState={{ disabled: busy }}
      >
        <Text style={styles.backText}>
          {"\u2190"} Back to {backLabel}
        </Text>
      </Pressable>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={true}
      >

        {/* Artwork title and artist */}

        <Text
          style={styles.title}
          accessibilityRole="header"
        >
          {title}
        </Text>

        <Text style={styles.artist}>
          {artist}
        </Text>

        {/* Artwork image */}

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

                <Text
                  style={styles.loadingText}
                  accessibilityLiveRegion="polite"
                >
                  Loading image...
                </Text>
              </View>
            )}
          </View>
        ) : (
          <View style={styles.placeholder}>
            <Text
              style={styles.loadingText}
              accessibilityLiveRegion="polite"
            >
              {imageError
                ? "Image unavailable. Please try again."
                : !remoteUrl
                  ? "No image available"
                  : checking
                    ? "Checking for a saved image..."
                    : "Data saver is on. Loading this image may use mobile data."}
            </Text>

            {(canLoadImage || imageError) && (
              <Pressable
                style={styles.backButton}
                accessibilityRole="button"
                accessibilityLabel={imageError ? "Retry loading artwork image" : "Load image"}
                accessibilityHint={localImageUri ? "Opens the saved image" : "May use mobile data"}
                onPress={() => {
                  if (canLoadImage) setImageRequested(true);
                  setLoading(true);
                  setImageError(false);
                }}
              >
                <Text style={styles.backText}>
                  {imageError ? "Retry image" : "Load image"}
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
              accessibilityRole="header"
            >
              Offline availability
            </Text>

            <Text style={styles.offlineText}>
              {"\u2713"} Artwork information saved offline
            </Text>

            {availableOffline && !imageError ? (
              <Text style={styles.offlineText}>
                {"\u2713"} Image available offline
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

              <Text
                style={styles.loadingText}
                accessibilityLiveRegion="polite"
              >
                Checking favourite status...
              </Text>
            </View>
          ) : error === "Unable to check favourite status." ? (
            <Pressable
              style={styles.favoriteButton}
              onPress={checkFavorite}
              accessibilityRole="button"
              accessibilityLabel="Retry checking favourite status"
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
              accessibilityHint={
                saved
                  ? "Removes the artwork after confirmation"
                  : dataSaver
                    ? "Saves artwork information without downloading the image"
                    : "Saves artwork information and downloads its image when available"
              }
              accessibilityState={{
                disabled: busy,
                busy: busy,
              }}
            >
              {busy ? (
                <View style={styles.busyContainer}>
                  <ActivityIndicator
                    color={
                      saved
                        ? highContrast
                          ? colors.primary
                          : "#FFFFFF"
                        : buttonText
                    }
                  />

                  <Text
                    style={[
                      styles.favoriteButtonText,
                      saved && styles.removeButtonText,
                    ]}
                  >
                    {saved
                      ? "Removing artwork..."
                      : "Saving artwork..."}
                  </Text>
                </View>
              ) : (
                <Text
                  style={[
                    styles.favoriteButtonText,
                    saved && styles.removeButtonText,
                  ]}
                >
                  {saved
                    ? "\u2665 Remove from favourites"
                    : "\u2661 Save to favourites"}
                </Text>
              )}
            </Pressable>
          )}

          {/* Success feedback */}

          {message && (
            <Text
              style={styles.successMessage}
              accessibilityLiveRegion="polite"
            >
              {message}
            </Text>
          )}

          {/* Error feedback */}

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
          <Text
            style={styles.sectionTitle}
            accessibilityRole="header"
          >
            Artwork information
          </Text>

          <Text style={styles.label}>
            Artist
          </Text>

          <Text style={styles.body}>
            {artist}
          </Text>

          <Text style={styles.label}>
            Creation date
          </Text>

          <Text style={styles.body}>
            {artwork.creation_date || "Date unknown"}
          </Text>

          <Text style={styles.label}>
            Artwork type
          </Text>

          <Text style={styles.body}>
            {artwork.type || "Type unknown"}
          </Text>

          <Text style={styles.label}>
            Culture
          </Text>

          <Text style={styles.body}>
            {artwork.culture?.length
              ? artwork.culture.join(", ")
              : "Culture unknown"}
          </Text>
        </View>

        {/* Artwork description */}

        <View style={styles.section}>
          <Text
            style={styles.sectionTitle}
            accessibilityRole="header"
          >
            About this artwork
          </Text>

          <Text style={styles.body}>
            {artwork.description ||
              "No description is available for this artwork."}
          </Text>
        </View>

        {/* Museum source */}

        <Text style={styles.source}>
          Source: Cleveland Museum of Art
        </Text>

      </ScrollView>
    </View>
  );
}
