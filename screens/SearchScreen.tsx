import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from "react-native";

import ArtworkCard from "../components/ArtworkCard";
import { useArtworkSearch } from "../hooks/useArtworkSearch";
import { colors, spacing, fontSizes } from "../theme/theme";

export default function SearchScreen() {
  const {
    query,
    setQuery,
    artworks,
    loading,
    error,
    searched,
    hasMore,
    search,
    loadMore,
  } = useArtworkSearch();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        Pocket Gallery
      </Text>

      <View style={styles.searchRow}>
        <TextInput
          style={styles.input}
          placeholder="Search artworks..."
          placeholderTextColor={colors.secondaryText}
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={search}
          returnKeyType="search"
          accessibilityLabel="Artwork search"
        />

        <Pressable
          style={styles.button}
          onPress={search}
          accessibilityRole="button"
        >
          <Text style={styles.buttonText}>
            Search
          </Text>
        </Pressable>
      </View>

      <Text style={styles.source}>
        Source: Cleveland Museum of Art
      </Text>

      {error && (
        <View style={styles.message}>
          <Text
            style={styles.error}
            accessibilityLiveRegion="polite"
          >
            {error}
          </Text>

          <Pressable
            style={styles.button}
            onPress={search}
            accessibilityRole="button"
          >
            <Text style={styles.buttonText}>
              Retry
            </Text>
          </Pressable>
        </View>
      )}

      {loading && artworks.length === 0 && (
        <View style={styles.message}>
          <ActivityIndicator
            size="large"
            color={colors.primary}
          />
          <Text>Loading artworks...</Text>
        </View>
      )}

      {!searched && !error && (
        <Text style={styles.messageText}>
          Discover artworks by entering a search keyword.
        </Text>
      )}

      {searched &&
        !loading &&
        !error &&
        artworks.length === 0 && (
          <Text style={styles.messageText}>
            No artworks found. Try another keyword.
          </Text>
        )}

      <FlatList
        data={artworks}
        keyExtractor={item => item.id.toString()}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <ArtworkCard
            artwork={item}
            onPress={() =>
              Alert.alert(
                item.title,
                item.creators?.[0]?.description ||
                  "Unknown artist"
              )
            }
          />
        )}
        ListFooterComponent={
          loading && artworks.length > 0 ? (
            <ActivityIndicator
              size="large"
              color={colors.primary}
            />
          ) : hasMore && !error ? (
            <Pressable
              style={styles.button}
              onPress={loadMore}
              accessibilityRole="button"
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
    flexDirection: "row",
    gap: 8,
    marginBottom: spacing.medium,
  },
  input: {
    flex: 1,
    minHeight: 48,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: fontSizes.body,
    color: colors.text,
  },
  button: {
    backgroundColor: colors.primary,
    minHeight: 48,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: fontSizes.body,
    fontWeight: "bold",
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
  error: {
    color: colors.error,
    textAlign: "center",
    fontSize: fontSizes.body,
  },
});