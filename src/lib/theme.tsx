import React from 'react';

/**
 * Single source of truth for the portfolio colour theme.
 * There are two themes: light and dark. The choice is stored under `es-theme`.
 * On a first visit (no stored choice) the system preference picks the starting
 * theme, and `index.html` applies the same rule before paint so the first frame
 * never shows the wrong theme.
 */

export type ThemeMode = 'light' | 'dark';

const STORAGE_KEY = 'es-theme';
const DARK_QUERY = '(prefers-color-scheme: dark)';
const THEME_COLOR: Record<ThemeMode, string> = {
  light: '#f7f4ec',
  dark: '#101116',
};

interface ThemeContextValue {
  mode: ThemeMode;
  resolved: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  toggle: () => void;
}

const ThemeContext = React.createContext<ThemeContextValue | null>(null);

function readSystemTheme(): ThemeMode {
  return window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light';
}

function readInitialMode(): ThemeMode {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    if (value === 'light' || value === 'dark') return value;
  } catch {
    // Storage can be unavailable in private modes.
  }
  return readSystemTheme();
}

let transitionTimer: number | undefined;

function applyTheme(mode: ThemeMode, animate: boolean): void {
  const root = document.documentElement;
  if (animate) {
    root.classList.add('theme-switching');
    window.clearTimeout(transitionTimer);
    transitionTimer = window.setTimeout(() => root.classList.remove('theme-switching'), 260);
  }
  root.dataset.theme = mode;
  root.style.colorScheme = mode;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', THEME_COLOR[mode]);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = React.useState<ThemeMode>(readInitialMode);
  const resolved: ThemeMode = mode;

  const firstApply = React.useRef(true);

  React.useEffect(() => {
    // The inline script in index.html already painted this theme: do not animate it.
    applyTheme(resolved, !firstApply.current);
    firstApply.current = false;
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
