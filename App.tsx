
import { useState, useEffect } from "react";
import { StatusBar } from "expo-status-bar";

import {
  SafeAreaView,
  StyleSheet,
  Platform,
  View,
  BackHandler,
  StatusBar as NativeStatusBar,
} from "react-native";

import SearchScreen from "./screens/SearchScreen";
import SavedScreen from "./screens/SavedScreen";
import ArtworkDetailScreen from "./screens/ArtworkDetailScreen";

import BottomNavigation, {
  Tab,
} from "./components/BottomNavigation";

import { Artwork } from "./types/artwork";
import { colors } from "./theme/theme";

export default function App() {
  const [activeTab, setActiveTab] =
    useState<Tab>("search");

  const [selectedArtwork, setSelectedArtwork] =
    useState<Artwork | null>(null);

  const searchVisible =
    activeTab === "search" && !selectedArtwork;

  const savedVisible =
    activeTab === "saved" && !selectedArtwork;

  useEffect(() => {
    const subscription = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        if (selectedArtwork) {
          setSelectedArtwork(null);
          return true;
        }

        if (activeTab === "saved") {
          setActiveTab("search");
          return true;
        }

        return false;
      }
    );

    return () => subscription.remove();
  }, [selectedArtwork, activeTab]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      <View
        style={[
          styles.screen,
          !searchVisible && styles.hidden,
        ]}
        accessibilityElementsHidden={!searchVisible}
        importantForAccessibility={
          searchVisible
            ? "auto"
            : "no-hide-descendants"
        }
      >
        <SearchScreen
          onArtworkPress={setSelectedArtwork}
        />
      </View>

      <View
        style={[
          styles.screen,
          !savedVisible && styles.hidden,
        ]}
        accessibilityElementsHidden={!savedVisible}
        importantForAccessibility={
          savedVisible
            ? "auto"
            : "no-hide-descendants"
        }
      >
        <SavedScreen
          active={savedVisible}
          onArtworkPress={setSelectedArtwork}
          onSearchPress={() => setActiveTab("search")}
        />
      </View>

      {selectedArtwork && (
        <ArtworkDetailScreen
          key={selectedArtwork.id}
          artwork={selectedArtwork}
          onBack={() => setSelectedArtwork(null)}
          backLabel={
            activeTab === "saved"
              ? "Saved artworks"
              : "Search"
          }
        />
      )}

      {!selectedArtwork && (
        <BottomNavigation
          activeTab={activeTab}
          onTabChange={setActiveTab}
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
