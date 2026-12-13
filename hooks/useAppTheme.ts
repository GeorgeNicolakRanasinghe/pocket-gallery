import { useMemo } from "react";
import { useSettings } from "../context/SettingsContext";
import { colors, spacing, fontSizes } from "../theme/theme";

export function useAppTheme() {
  const { settings } = useSettings();

  return useMemo(() => {
    const activeColors = settings.highContrast
      ? {
          ...colors,
          background: "#000000",
          surface: "#000000",
          text: "#FFFFFF",
          secondaryText: "#FFFFFF",
          primary: "#FFFF00",
          bronze: "#FFFF00",
          walnut: "#000000",
          gold: "#FFFF00",
          border: "#FFFFFF",
          error: "#FF8080",
        }
      : { ...colors };

    const textScale = settings.largeText ? 1.3 : 1;

    const activeFontSizes = {
      ...fontSizes,
      title: Math.round(fontSizes.title * textScale),
      subtitle: Math.round(fontSizes.subtitle * textScale),
      body: Math.round(fontSizes.body * textScale),
      small: Math.round(fontSizes.small * textScale),
    };

    return {
      colors: activeColors,
      spacing,
      fontSizes: activeFontSizes,

      buttonText: settings.highContrast
        ? "#000000"
        : "#FFFFFF",

      successText: settings.highContrast
        ? "#90EE90"
        : "#364C32",

      warningText: settings.highContrast
        ? "#FFFF00"
        : "#92400E",

      successBackground: settings.highContrast
        ? "#000000"
        : "#EDF0DF",

      successBorder: settings.highContrast
        ? "#90EE90"
        : "#99A480",

      largeText: settings.largeText,
      highContrast: settings.highContrast,
    };
  }, [
    settings.largeText,
    settings.highContrast,
  ]);
}
