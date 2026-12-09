import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import defaultConfig, { ThemeMode } from 'config';

/** localStorage key holding the user's UI preferences. */
export const CONFIG_STORAGE_KEY = 'Digital-Twins';

interface StoredPreferences {
  mode?: ThemeMode;
}

export interface ConfigContextValue {
  fontFamily: string;
  mode: ThemeMode;
  onChangeMode: (mode: ThemeMode) => void;
}

function readPreferences(): StoredPreferences {
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredPreferences) : {};
  } catch {
    return {};
  }
}

/** Reads the stored preferences outside React (e.g. in non-component code). */
export const getContext = (): StoredPreferences => readPreferences();

export const ConfigContext = createContext<ConfigContextValue>({
  fontFamily: defaultConfig.fontFamily,
  mode: defaultConfig.mode,
  onChangeMode: () => {}
});

export function ConfigProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>(() => readPreferences().mode ?? defaultConfig.mode);

  // Keep tabs in sync when the preference changes elsewhere.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === CONFIG_STORAGE_KEY) setMode(readPreferences().mode ?? defaultConfig.mode);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const onChangeMode = useCallback((next: ThemeMode) => {
    setMode(next);
    try {
      localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify({ ...readPreferences(), mode: next }));
    } catch {
      // Storage may be unavailable (private mode); the in-memory value still applies.
    }
  }, []);

  const value = useMemo(() => ({ fontFamily: defaultConfig.fontFamily, mode, onChangeMode }), [mode, onChangeMode]);

  return <ConfigContext.Provider value={value}>{children}</ConfigContext.Provider>;
}

export default function useConfig() {
  return useContext(ConfigContext);
}
