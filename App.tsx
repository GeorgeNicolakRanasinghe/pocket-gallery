import { StatusBar } from "expo-status-bar";
import { SafeAreaView, StyleSheet, Platform } from "react-native";
import { StatusBar as NativeStatusBar } from "react-native";

import SearchScreen from "./screens/SearchScreen";
import { colors } from "./theme/theme";

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <SearchScreen />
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
});