import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  useWindowDimensions,
} from "react-native";

import ArtworkCard from "../components/ArtworkCard";
import { useArtworkSearch } from "../hooks/useArtworkSearch";
import { useAppTheme } from "../hooks/useAppTheme";
import { Artwork } from "../types/artwork";

interface Props {
  onArtworkPress: (artwork: Artwork) => void;
}

export default function SearchScreen({
  onArtworkPress,
}: Props) {
  const {
    colors,
    spacing,
    fontSizes,
    buttonText,
    largeText,
    highContrast,
  } = useAppTheme();

  const { fontScale } = useWindowDimensions();

  const stackedLayout = largeText || fontScale >= 1.5;

  const {
    query,
    dataSaver,
    setQuery,
    artworks,
    loading,
    error,
    searched,
    hasMore,
    search,
    retry,
    loadMore,
  } = useArtworkSearch();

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
      marginBottom: spacing.medium,
    },

    searchRow: {
      flexDirection: stackedLayout ? "column" : "row",
      gap: 8,
      marginBottom: spacing.medium,
    },

    input: {
      flex: stackedLayout ? 0 : 1,
      minHeight: largeText ? 60 : 48,
      backgroundColor: colors.surface,
      borderWidth: highContrast ? 2 : 1,
      borderColor: colors.border,
      borderRadius: 8,
      paddingHorizontal: 12,
      paddingVertical: 12,
      fontSize: fontSizes.body,
      color: colors.text,
    },

    button: {
      backgroundColor: colors.primary,
      minHeight: largeText ? 60 : 48,
      borderRadius: 8,
      paddingHorizontal: 16,
      paddingVertical: 12,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 4,
    },

    buttonText: {
      color: buttonText,
      fontSize: fontSizes.body,
      fontWeight: "bold",
      textAlign: "center",
    },

    source: {
      color: colors.secondaryText,
      fontSize: fontSizes.small,
      marginBottom: spacing.medium,
    },

    message: {
      alignItems: "center",
      padding: spacing.medium,
      gap: 12,
    },

    messageText: {
      textAlign: "center",
      color: colors.secondaryText,
      padding: spacing.large,
      fontSize: fontSizes.body,
    },

    loadingText: {
      color: colors.text,
      fontSize: fontSizes.body,
      textAlign: "center",
    },

    error: {
      color: colors.error,
      textAlign: "center",
      fontSize: fontSizes.body,
    },

    errorContainer: {
      borderWidth: highContrast ? 2 : 1,
      borderColor: colors.error,
      borderRadius: 8,
      marginBottom: spacing.medium,
    },

    footer: {
      paddingVertical: spacing.medium,
      gap: 8,
      alignItems: "center",
    },

    resultsCount: {
      fontSize: fontSizes.small,
      color: colors.secondaryText,
      marginBottom: spacing.small,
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
        Pocket Gallery
      </Text>

      {/* Search controls */}

      <View style={styles.searchRow}>
        <TextInput
          style={styles.input}
          placeholder="Search artworks..."
          placeholderTextColor={colors.secondaryText}
          selectionColor={colors.primary}
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={search}
          returnKeyType="search"
          accessibilityLabel="Artwork search"
          accessibilityHint="Enter an artwork, artist or search keyword"
        />

        <Pressable
          style={styles.button}
          onPress={search}
          accessibilityRole="button"
          accessibilityLabel="Search artworks"
        >
          <Text style={styles.buttonText}>
            Search
          </Text>
        </Pressable>
      </View>

      {/* Museum source */}

      <Text style={styles.source}>
        Source: Cleveland Museum of Art
      </Text>

      {/* Error feedback and recovery */}

      {error && (
        <View
          style={[
            styles.message,
            styles.errorContainer,
          ]}
        >
          <Text
            style={styles.error}
            accessibilityLiveRegion="polite"
          >
            {error}
          </Text>

          <Pressable
            style={styles.button}
            onPress={retry}
            accessibilityRole="button"
            accessibilityLabel="Retry artwork search"
          >
            <Text style={styles.buttonText}>
              Retry
            </Text>
          </Pressable>
        </View>
      )}

      {/* Initial loading state */}

      {loading && artworks.length === 0 && (
        <View style={styles.message}>
          <ActivityIndicator
            size="large"
            color={colors.primary}
          />

          <Text
            style={styles.loadingText}
            accessibilityLiveRegion="polite"
          >
            Loading artworks...
          </Text>
        </View>
      )}

      {/* Initial search guidance */}

      {!searched && !error && !loading && (
        <Text style={styles.messageText}>
          Discover artworks by entering a search keyword.
        </Text>
      )}

      {/* Empty results */}

      {searched &&
        !loading &&
        !error &&
        artworks.length === 0 && (
          <Text
            style={styles.messageText}
            accessibilityLiveRegion="polite"
          >
            No artworks found. Try another keyword.
          </Text>
        )}

      {/* Search result count */}

      {artworks.length > 0 && (
        <Text
          style={styles.resultsCount}
          accessibilityLiveRegion="polite"
        >
          {artworks.length}{" "}
          {artworks.length === 1
            ? "artwork"
            : "artworks"}{" "}
          loaded
          {dataSaver ? " · Data saver on" : ""}
        </Text>
      )}

      {/* Artwork results */}

      <FlatList
        data={artworks}
        keyExtractor={(item) => item.id.toString()}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <ArtworkCard
            artwork={item}
            onPress={() => onArtworkPress(item)}
          />
        )}
        ListFooterComponent={
          loading && artworks.length > 0 ? (
            <View style={styles.footer}>
              <ActivityIndicator
                size="large"
                color={colors.primary}
              />

              <Text
                style={styles.loadingText}
                accessibilityLiveRegion="polite"
              >
                Loading more artworks...
              </Text>
            </View>
          ) : hasMore && !error ? (
            <Pressable
              style={styles.button}
              onPress={loadMore}
              accessibilityRole="button"
              accessibilityLabel="Load more artworks"
            >
              <Text style={styles.buttonText}>
                Load more
              </Text>
            </Pressable>
          ) : undefined
        }
      />
    </View>
  );
}
