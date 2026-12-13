import { Platform } from "react-native";

export const serif = Platform.select({
  ios: "Georgia",
  default: "serif",
});

export const colors = {
  background: "#FFF9F0",
  surface: "#FFFFFF",
  primary: "#842341",
  text: "#271523",
  secondaryText: "#65535A",
  border: "#DECBC3",
  error: "#942D25",
  bronze: "#99502C",
  walnut: "#301224",
  gold: "#FFD58A",
};

export const spacing = {
  small: 8,
  medium: 16,
  large: 24,
};

export const fontSizes = {
  small: 14,
  body: 16,
  subtitle: 20,
  title: 32,
};

export const touchTarget = 48;
