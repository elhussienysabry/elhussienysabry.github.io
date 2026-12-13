import React from 'react';
import { playVoice, unlockAudio, TONE_VOICES, type ToneVoice } from '@/lib/tone';

/**
 * Site preferences: sound, the page tone, and the reading font.
 * The colour theme keeps its own store in `lib/theme.tsx`.
 * Everything is saved under `es-settings-v1` in localStorage.
 */

export type ReadingFont = 'read' | 'hand';

export interface SiteSettings {
  /** Master sound switch. */
  soundOn: boolean;
  /** Play a short tone when a new page opens. */
  pageTone: boolean;
  /** Master volume, 0–100. */
  volume: number;
  /** Which sound the page tone uses. */
  voice: ToneVoice;
  /** Paragraph font: clean sans or handwritten. */
  readingFont: ReadingFont;
}

export const defaultSettings: SiteSettings = {
  soundOn: true,
  pageTone: true,
  volume: 60,
  voice: 'page-flip',
  readingFont: 'read',
};

const STORAGE_KEY = 'es-settings-v1';

/** Names from the first version of this page, kept so old saves still work. */
const OLD_VOICES: Record<string, ToneVoice> = {
  chalk: 'marimba',
  paper: 'page-flip',
  wood: 'tap',
  bell: 'bell',
};

function readVoice(value: unknown): ToneVoice {
  if (typeof value === 'string') {
    if (TONE_VOICES.includes(value as ToneVoice)) return value as ToneVoice;
    return OLD_VOICES[value] ?? defaultSettings.voice;
  }
  return defaultSettings.voice;
}

function readSettings(): SiteSettings {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultSettings;
    const parsed = JSON.parse(raw) as Partial<SiteSettings>;
    const volume = typeof parsed.volume === 'number' ? parsed.volume : defaultSettings.volume;
    return {
      soundOn: typeof parsed.soundOn === 'boolean' ? parsed.soundOn : defaultSettings.soundOn,
      pageTone: typeof parsed.pageTone === 'boolean' ? parsed.pageTone : defaultSettings.pageTone,
      volume: Math.min(100, Math.max(0, Math.round(volume))),
      voice: readVoice(parsed.voice),
      readingFont: parsed.readingFont === 'hand' ? 'hand' : 'read',
    };
  } catch {
    return defaultSettings;
  }
}

function applySettings(settings: SiteSettings): void {
  const root = document.documentElement;
  root.dataset.readingFont = settings.readingFont;
}

interface SettingsContextValue {
  settings: SiteSettings;
  update: (patch: Partial<SiteSettings>) => void;
  reset: () => void;
  /** Play the current setting tone once. */
  preview: () => void;
  soundLabel: string;
}

const SettingsContext = React.createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = React.useState<SiteSettings>(readSettings);

  React.useEffect(() => {
    applySettings(settings);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Saving is best effort.
    }
  }, [settings]);

  React.useEffect(() => {
    // Audio starts only after a gesture. Warm the audio context on the first one.
    const unlock = () => unlockAudio();
    window.addEventListener('pointerdown', unlock, { once: true, passive: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  const update = React.useCallback((patch: Partial<SiteSettings>) => {
    setSettings((current) => ({ ...current, ...patch }));
  }, []);

  const reset = React.useCallback(() => setSettings(defaultSettings), []);

  const preview = React.useCallback(() => {
    if (!settings.soundOn) return;
    playVoice(settings.voice, settings.volume);
  }, [settings.soundOn, settings.voice, settings.volume]);

  const value = React.useMemo<SettingsContextValue>(
    () => ({
      settings,
      update,
      reset,
      preview,
      soundLabel: settings.soundOn ? 'Sound on' : 'Sound off',
    }),
    [preview, reset, settings, update],
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): SettingsContextValue {
  const context = React.useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used inside SettingsProvider');
  return context;
}

/**
 * Plays the page tone once for each new path. The first load stays silent
 * because the browser has not seen a gesture yet.
 */
export function usePageTone(pathname: string): void {
  const { settings } = useSettings();
  const latest = React.useRef(settings);
  latest.current = settings;
  const seen = React.useRef<string | null>(null);

  React.useEffect(() => {
    const first = seen.current === null;
    if (seen.current === pathname) return;
    seen.current = pathname;
    if (first) return;
    const current = latest.current;
    if (!current.soundOn || !current.pageTone) return;
    playVoice(current.voice, current.volume);
  }, [pathname]);
}
