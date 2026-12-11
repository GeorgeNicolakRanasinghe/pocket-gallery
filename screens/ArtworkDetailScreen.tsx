
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

import { Image } from "expo-image";
import { useState } from "react";

import { Artwork } from "../types/artwork";
import { colors, spacing, fontSizes } from "../theme/theme";

interface Props {
  artwork: Artwork;
  onBack: () => void;
}

export default function ArtworkDetailScreen({
  artwork,
  onBack,
}: Props) {
  const [loading, setLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  const title = artwork.title || "Untitled artwork";

  const artist =
    artwork.creators?.[0]?.description ||
    "Unknown artist";

  const imageUrl = artwork.images?.web?.url;

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.backButton}
        onPress={onBack}
        accessibilityRole="button"
        accessibilityLabel="Back to search results"
      >
        <Text style={styles.backText}>
          ← Back to search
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
