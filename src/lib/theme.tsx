import React from 'react';

/**
 * Single source of truth for the portfolio colour theme.
 * The site has two modes: dark (Deep Charcoal, the default) and light (Silver
 * Ivory). Both use the same palette. The choice is stored under `es-theme`, and
 * `index.html` paints it before the first frame so the page never flashes the
 * wrong theme.
 */

export type ThemeMode = 'light' | 'dark';

const STORAGE_KEY = 'es-theme';
const THEME_COLOR: Record<ThemeMode, string> = {
  light: '#eef1f4',
  dark: '#15191f',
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
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    // Storage can be unavailable in private modes.
  }
  return 'dark';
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
