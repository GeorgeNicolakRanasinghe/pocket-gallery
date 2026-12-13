
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useRef,
  ReactNode,
} from "react";

import {
  UserSettings,
  defaultSettings,
} from "../types/settings";

import {
  loadSettings,
  saveSettings,
  resetSettings as clearStoredSettings,
} from "../services/settingsStorage";

interface SettingsContextType {
  settings: UserSettings;
  loading: boolean;
  saving: boolean;
  error: string | null;

  updateSetting: (
    key: keyof UserSettings,
    value: boolean
  ) => Promise<void>;

  resetSettings: () => Promise<void>;
  reloadSettings: () => Promise<void>;
}

const SettingsContext =
  createContext<SettingsContextType | undefined>(
    undefined
  );

interface SettingsProviderProps {
  children: ReactNode;
}

export function SettingsProvider({
  children,
}: SettingsProviderProps) {
  const [settings, setSettings] =
    useState<UserSettings>({ ...defaultSettings });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const actionLock = useRef(false);

  function reloadSettings() {
    if (actionLock.current) return Promise.resolve();
    setLoading(true);
    setError(null);
    return readSettings();
  }

  function readSettings() {
    actionLock.current = true;
    return loadSettings()
      .then(setSettings)
      .catch(() => {
        setError("Unable to load preferences. Please retry or reset settings.");
      })
      .finally(() => {
        actionLock.current = false;
        setLoading(false);
      });
  }

  useEffect(() => {
    if (!actionLock.current) void readSettings();
  }, []);

  async function updateSetting(
    key: keyof UserSettings,
    value: boolean
  ) {
    if (actionLock.current || loading) return;

    actionLock.current = true;

    setSaving(true);
    setError(null);

    const updatedSettings: UserSettings = {
      ...settings,
      [key]: value,
    };

    try {
      await saveSettings(updatedSettings);

      setSettings(updatedSettings);
    } catch {
      setError(
        "Unable to save preferences. Please try again."
      );
    } finally {
      actionLock.current = false;
      setSaving(false);
    }
  }

  async function resetSettings() {
    if (actionLock.current || loading) return;

    actionLock.current = true;

    setSaving(true);
    setError(null);

    try {
      await clearStoredSettings();

      setSettings({ ...defaultSettings });
    } catch {
      setError(
        "Unable to reset preferences. Please try again."
      );
    } finally {
      actionLock.current = false;
      setSaving(false);
    }
  }

  return (
    <SettingsContext.Provider
      value={{
        settings,
        loading,
        saving,
        error,
        updateSetting,
        resetSettings,
        reloadSettings,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);

  if (!context) {
    throw new Error(
      "useSettings must be used within SettingsProvider."
    );
  }

  return context;
}
