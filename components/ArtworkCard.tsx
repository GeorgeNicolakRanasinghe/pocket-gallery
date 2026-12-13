import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

import { Image } from "expo-image";
import { useState } from "react";

import { Artwork } from "../types/artwork";
import { useAppTheme } from "../hooks/useAppTheme";
import { useSettings } from "../context/SettingsContext";

interface Props {
  artwork: Artwork;
  onPress: () => void;
}

export default function ArtworkCard({
  artwork,
  onPress,
}: Props) {
  const {
    colors,
    spacing,
    fontSizes,
    largeText,
    highContrast,
    successText,
    successBackground,
    successBorder,
  } = useAppTheme();

  const artist =
    artwork.creators?.[0]?.description ||
    "Unknown artist";

  const title = artwork.title || "Untitled artwork";

  const { settings, loading: settingsLoading } = useSettings();
  const remoteUrl = artwork.images?.web?.url;
  const hideRemote = settingsLoading || settings.dataSaver;
  const imageUrl = artwork.localImageUri || (hideRemote ? undefined : remoteUrl);

  const availableOffline = !!artwork.localImageUri;

  const [loading, setLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  const [previousUrl, setPreviousUrl] = useState(imageUrl);
  if (previousUrl !== imageUrl) {
    setPreviousUrl(imageUrl);
    setLoading(true);
    setImageError(false);
  }

  const styles = StyleSheet.create({
    card: {
      flexDirection: largeText ? "column" : "row",
      alignItems: largeText ? "stretch" : "center",
      backgroundColor: colors.surface,
      padding: spacing.small,
      marginBottom: spacing.medium,
      borderRadius: 10,
      borderWidth: highContrast ? 2 : 1,
      borderColor: colors.border,
      minHeight: 120,
    },

    imageContainer: {
      width: largeText ? "100%" : 100,
      height: largeText ? 180 : 110,
      borderRadius: 6,
      overflow: "hidden",
      backgroundColor: colors.background,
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
    },

    placeholder: {
      width: largeText ? "100%" : 100,
      minHeight: largeText ? 180 : 110,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 6,
      padding: spacing.small,
    },

    placeholderText: {
      fontSize: fontSizes.small,
      color: colors.text,
      textAlign: "center",
    },

    information: {
      flex: largeText ? 0 : 1,
      marginLeft: largeText ? 0 : spacing.medium,
      marginTop: largeText ? spacing.medium : 0,
    },

    title: {
      fontSize: fontSizes.subtitle,
      fontWeight: "bold",
      color: colors.text,
      marginBottom: 6,
    },

    artist: {
      fontSize: fontSizes.small,
      color: colors.secondaryText,
      marginBottom: 4,
    },

    offlineBadge: {
      alignSelf: "flex-start",
      maxWidth: "100%",
      backgroundColor: successBackground,
      borderColor: successBorder,
      borderWidth: 1,
      borderRadius: 6,
      paddingHorizontal: 8,
      paddingVertical: 5,
      marginTop: 6,
    },

    offlineText: {
      color: successText,
      fontSize: fontSizes.small,
      fontWeight: "bold",
    },
  });

  return (
    <Pressable
      style={styles.card}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${artist}${
        availableOffline && !imageError
          ? ", image available offline"
          : ""
      }`}
      accessibilityHint="Opens artwork details"
    >
      {imageUrl && !imageError ? (
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: imageUrl }}
            style={styles.image}
            contentFit="contain"
            cachePolicy="memory-disk"
            transition={200}
            recyclingKey={`${artwork.id}-${imageUrl}`}
            accessible={false}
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
                size="small"
                color={colors.text}
              />
            </View>
          )}
        </View>
      ) : (
        <View style={styles.placeholder}>
          <Text style={styles.placeholderText}>
            {imageError
              ? "Image unavailable"
              : remoteUrl
                ? "Data saver · Open details to load image"
                : "No image"}
          </Text>
        </View>
      )}

      <View style={styles.information}>
        <Text style={styles.title}>
          {title}
        </Text>

        <Text style={styles.artist}>
          {artist}
        </Text>

        <Text style={styles.artist}>
          {artwork.creation_date || "Date unknown"}
        </Text>

        {availableOffline && !imageError && (
          <View style={styles.offlineBadge}>
            <Text style={styles.offlineText}>
              ✓ Image available offline
            </Text>
          </View>
        )}
      </View>
    </Pressable>
  );
}
