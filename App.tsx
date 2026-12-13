import { useState, useEffect } from "react";

import {
  StyleSheet,
  Text,
  View,
  BackHandler,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import { StatusBar } from "expo-status-bar";
import { NetworkStateType, useNetworkState } from "expo-network";

import SearchScreen from "./screens/SearchScreen";
import SavedScreen from "./screens/SavedScreen";
import SettingsScreen from "./screens/SettingsScreen";
import ArtworkDetailScreen from "./screens/ArtworkDetailScreen";

import BottomNavigation, {
  Tab,
} from "./components/BottomNavigation";

import { SettingsProvider } from "./context/SettingsContext";
import { useAppTheme } from "./hooks/useAppTheme";
import { Artwork } from "./types/artwork";

function GalleryApp() {
  const { colors, highContrast, fontSizes, warningText } = useAppTheme();
  const network = useNetworkState();
  const offline = network.type === NetworkStateType.NONE ||
    (network.type !== NetworkStateType.UNKNOWN &&
      (network.isConnected === false || network.isInternetReachable === false));

  const [activeTab, setActiveTab] =
    useState<Tab>("search");

  const [selectedArtwork, setSelectedArtwork] =
    useState<Artwork | null>(null);

  const searchVisible =
    activeTab === "search" && !selectedArtwork;

  const savedVisible =
    activeTab === "saved" && !selectedArtwork;

  const settingsVisible =
    activeTab === "settings" && !selectedArtwork;

  useEffect(() => {
    const subscription = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        if (selectedArtwork) {
          setSelectedArtwork(null);
          return true;
        }

        if (activeTab !== "search") {
          setActiveTab("search");
          return true;
        }

        return false;
      }
    );

    return () => subscription.remove();
  }, [selectedArtwork, activeTab]);

  function handleArtworkPress(artwork: Artwork) {
    setSelectedArtwork(artwork);
  }

  function handleTabChange(tab: Tab) {
    setSelectedArtwork(null);
    setActiveTab(tab);
  }

  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
        },
      ]}
    >
      <StatusBar
        style={highContrast ? "light" : "dark"}
      />
      {offline && (
        <Text
          accessibilityRole="alert"
          accessibilityLiveRegion="polite"
          style={{
            textAlign: "center",
            padding: 8,
            color: warningText,
            backgroundColor: colors.surface,
            fontSize: fontSizes.small,
            fontWeight: "bold",
          }}
        >
          {searchVisible
            ? "Offline. Open Saved to browse favourites."
            : "Offline. Downloaded images are still available."}
        </Text>
      )}

      {/* Search screen */}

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
          onArtworkPress={handleArtworkPress}
        />
      </View>

      {/* Saved artworks screen */}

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
          onArtworkPress={handleArtworkPress}
          onSearchPress={() => {
            handleTabChange("search");
          }}
        />
      </View>

      {/* Settings screen */}

      <View
        style={[
          styles.screen,
          !settingsVisible && styles.hidden,
        ]}
        accessibilityElementsHidden={!settingsVisible}
        importantForAccessibility={
          settingsVisible
            ? "auto"
            : "no-hide-descendants"
        }
      >
        <SettingsScreen />
      </View>

      {/* Artwork details */}

      {selectedArtwork && (
        <ArtworkDetailScreen
          key={selectedArtwork.id}
          artwork={selectedArtwork}
          backLabel={
            activeTab === "saved"
              ? "Saved artworks"
              : "Search"
          }
          onBack={() => {
            setSelectedArtwork(null);
          }}
        />
      )}

      {/* Bottom navigation */}

      {!selectedArtwork && (
        <BottomNavigation
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />
      )}
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <SettingsProvider>
        <GalleryApp />
      </SettingsProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  screen: {
    flex: 1,
  },

  hidden: {
    display: "none",
  },
});
