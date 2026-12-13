
import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  UserSettings,
  defaultSettings,
} from "../types/settings";

const SETTINGS_KEY = "@pocket_gallery/settings";

export async function loadSettings(): Promise<UserSettings> {
  const storedSettings = await AsyncStorage.getItem(
    SETTINGS_KEY
  );

  if (!storedSettings) {
    return { ...defaultSettings };
  }

  const parsed = JSON.parse(storedSettings);

  return {
    largeText:
      typeof parsed?.largeText === "boolean"
        ? parsed.largeText
        : defaultSettings.largeText,

    highContrast:
      typeof parsed?.highContrast === "boolean"
        ? parsed.highContrast
        : defaultSettings.highContrast,

    dataSaver:
      typeof parsed?.dataSaver === "boolean"
        ? parsed.dataSaver
        : defaultSettings.dataSaver,
  };
}

export async function saveSettings(
  settings: UserSettings
): Promise<void> {
  await AsyncStorage.setItem(
    SETTINGS_KEY,
    JSON.stringify(settings)
  );
}

export async function resetSettings(): Promise<void> {
  await AsyncStorage.removeItem(SETTINGS_KEY);
}
