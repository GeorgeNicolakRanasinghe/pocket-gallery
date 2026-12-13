
export interface UserSettings {
  largeText: boolean;
  highContrast: boolean;
  dataSaver: boolean;
}

export const defaultSettings: UserSettings = {
  largeText: false,
  highContrast: false,
  dataSaver: false,
};
