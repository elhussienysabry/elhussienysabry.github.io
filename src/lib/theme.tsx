import React from 'react';

/**
 * Single source of truth for the portfolio colour theme.
 * There are two themes: light and dark. The choice is stored under `es-theme`.
 * Light is the default. On a first visit (no stored choice) the site starts in
 * light mode, and `index.html` applies the same rule before paint so the first
 * frame never shows the wrong theme.
 */

export type ThemeMode = 'light' | 'dark';

const STORAGE_KEY = 'es-theme';
const THEME_COLOR: Record<ThemeMode, string> = {
  light: '#efeae0',
  dark: '#12120c',
};

interface ThemeContextValue {
  mode: ThemeMode;
  resolved: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  toggle: () => void;
}

const ThemeContext = React.createContext<ThemeContextValue | null>(null);

function readInitialMode(): ThemeMode {
  try {
    if (window.localStorage.getItem(STORAGE_KEY) === 'dark') return 'dark';
  } catch {
    // Storage can be unavailable in private modes.
  }
  return 'light';
}

function applyTheme(mode: ThemeMode): void {
  const root = document.documentElement;
  root.dataset.theme = mode;
  root.style.colorScheme = mode;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', THEME_COLOR[mode]);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = React.useState<ThemeMode>(readInitialMode);
  const resolved: ThemeMode = mode;

  React.useEffect(() => {
    // The inline script in index.html already painted this theme on first load.
    applyTheme(resolved);
  }, [resolved]);

  const setMode = React.useCallback((next: ThemeMode) => {
    setModeState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Persisting is best effort.
    }
  }, []);

  const toggle = React.useCallback(() => {
    setMode(resolved === 'dark' ? 'light' : 'dark');
  }, [resolved, setMode]);

  const value = React.useMemo<ThemeContextValue>(
    () => ({ mode, resolved, setMode, toggle }),
    [mode, resolved, setMode, toggle],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = React.useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside ThemeProvider');
  return context;
}
