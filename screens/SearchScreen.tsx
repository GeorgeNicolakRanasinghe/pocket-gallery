import {
  View,
  Text,
  Pressable,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  useWindowDimensions,
} from "react-native";

import ArtworkCard from "../components/ArtworkCard";
import GalleryHeading from "../components/GalleryHeading";
import { Image } from "expo-image";
import { serif } from "../theme/theme";
import SearchField from "../components/SearchField";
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
    clearSearch,
    retry,
    loadMore,
  } = useArtworkSearch();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      padding: spacing.medium,
    },

    searchRow: {
      flexDirection: stackedLayout ? "column" : "row",
      gap: 8,
      marginBottom: spacing.medium,
    },

    button: {
      backgroundColor: colors.primary,
      minHeight: largeText ? 60 : 48,
      borderRadius: 16,
      paddingHorizontal: 16,
      paddingVertical: 12,
      alignItems: "center",
      justifyContent: "center",
    },

    buttonText: {
      color: buttonText,
      fontSize: fontSizes.body,
      fontWeight: "bold",
      textAlign: "center",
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
      <GalleryHeading title="Pocket Gallery" subtitle="Cleveland Museum of Art" />

      {/* Search controls */}

      <View style={styles.searchRow}>
        <SearchField
          expand={!stackedLayout}
          placeholder="Artist, title or subject"
          value={query}
          onChangeText={setQuery}
          onSubmit={search}
          onClear={clearSearch}
          label="Search by artwork, artist or keyword"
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
        ListEmptyComponent={!searched && !error && !loading ? (
          <View style={{
            backgroundColor: colors.walnut, borderRadius: 22, overflow: "hidden",
            borderColor: colors.border, borderWidth: highContrast ? 2 : 0,
          }}>
            <View>
              <Image
                source={require("../assets/twilight.jpg")}
                style={{ width: "100%", aspectRatio: 1.18, maxHeight: 450 }}
                contentFit="cover"
                accessible
                accessibilityLabel="A red sunset above forested mountains and a lake"
              />
              <Text style={{
                position: "absolute", top: 16, left: 16,
                color: colors.walnut, backgroundColor: colors.gold,
                fontSize: fontSizes.small, fontWeight: "bold", letterSpacing: 1,
                paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16,
              }}>1860</Text>
            </View>
            <View style={{ padding: 20, gap: 8 }}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                <View style={{ height: 1, width: 30, backgroundColor: colors.gold }} />
                <Text style={{ color: colors.gold, fontSize: fontSizes.small, letterSpacing: 2, flexShrink: 1 }}>
                  COLLECTION HIGHLIGHT
                </Text>
              </View>
              <Text style={{ fontFamily: serif, fontSize: fontSizes.title, color: "#FFFFFF" }}>
                Twilight in the <Text style={{ fontStyle: "italic" }}>Wilderness</Text>
              </Text>
              <Text style={{ color: colors.gold, fontSize: fontSizes.body }}>
                Frederic Edwin Church
              </Text>
            </View>
          </View>
        ) : undefined}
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
