
import { useState } from "react";
import { StatusBar } from "expo-status-bar";

import {
  SafeAreaView,
  StyleSheet,
  Platform,
  View,
  BackHandler,
} from "react-native";

import { useEffect } from "react";
import { StatusBar as NativeStatusBar } from "react-native";

import SearchScreen from "./screens/SearchScreen";
import ArtworkDetailScreen from "./screens/ArtworkDetailScreen";

import { Artwork } from "./types/artwork";
import { colors } from "./theme/theme";

export default function App() {
  const [selectedArtwork, setSelectedArtwork] =
    useState<Artwork | null>(null);

  useEffect(() => {
    const subscription = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        if (selectedArtwork) {
          setSelectedArtwork(null);
          return true;
        }

        return false;
      }
    );

    return () => subscription.remove();
  }, [selectedArtwork]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      <View
        style={[
          styles.screen,
          selectedArtwork ? styles.hidden : null,
        ]}
        accessibilityElementsHidden={!!selectedArtwork}
        importantForAccessibility={
          selectedArtwork
            ? "no-hide-descendants"
            : "auto"
        }
      >
        <SearchScreen
          onArtworkPress={setSelectedArtwork}
        />
      </View>

      {selectedArtwork && (
        <ArtworkDetailScreen
          key={selectedArtwork.id}
          artwork={selectedArtwork}
          onBack={() => setSelectedArtwork(null)}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop:
      Platform.OS === "android"
        ? NativeStatusBar.currentHeight || 0
        : 0,
  },

  screen: {
    flex: 1,
  },

  hidden: {
    display: "none",
  },
});
