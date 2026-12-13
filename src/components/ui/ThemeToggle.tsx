import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme, type ThemeMode } from '@/lib/theme';
import { useSettings } from '@/lib/settings';
import { playSound } from '@/lib/tone';

const options: { value: ThemeMode; label: string; icon: typeof Sun }[] = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
];

export function ThemeToggle() {
  const { resolved, toggle } = useTheme();
  const { settings } = useSettings();
  const next = resolved === 'dark' ? 'light' : 'dark';
  const label = resolved === 'dark' ? 'Dark' : 'Light';

  return (
    <button
      type="button"
      onClick={() => {
        if (settings.soundOn) {
          playSound(next === 'dark' ? 'theme-dark' : 'theme-light', settings.volume);
        }
        toggle();
      }}
      aria-label={`Theme: ${label}. Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className="nav-icon"
    >
      <span className="relative grid h-[15px] w-[15px] place-items-center">
        <Sun
          size={15}
          aria-hidden="true"
          className={`absolute transition-all duration-200 ${
            resolved === 'light' ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-50 opacity-0'
          }`}
        />
        <Moon
          size={15}
          aria-hidden="true"
          className={`absolute transition-all duration-200 ${
            resolved === 'dark' ? 'rotate-0 scale-100 opacity-100' : 'rotate-90 scale-50 opacity-0'
          }`}
        />
      </span>
    </button>
  );
}

export function ThemeSwitcher({ className = '' }: { className?: string }) {
  const { mode, setMode } = useTheme();

  return (
    <div
      role="group"
      aria-label="Colour theme"
      className={`grid grid-cols-2 gap-px border border-line bg-line ${className}`}
    >
      {options.map((option) => {
        const Icon = option.icon;
        const checked = option.value === mode;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => setMode(option.value)}
            aria-pressed={checked}
            className={`inline-flex items-center justify-center gap-2 bg-paper px-3 py-2 font-mono text-[9px] uppercase tracking-[0.16em] transition-colors ${
              checked ? 'text-ink' : 'text-muted hover:text-ink'
            }`}
          >
            <Icon size={12} aria-hidden="true" />
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
