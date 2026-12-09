import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme, type ThemeMode } from '@/lib/theme';

const options: { value: ThemeMode; label: string; icon: typeof Sun }[] = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
];

export function ThemeToggle() {
  const { resolved, toggle } = useTheme();
  const next = resolved === 'dark' ? 'light' : 'dark';
  const label = resolved === 'dark' ? 'Dark' : 'Light';

  return (
    <div className="relative">
      <button
        type="button"
        onClick={toggle}
        aria-label={`Theme: ${label}. Switch to ${next} theme`}
        title={`Switch to ${next} theme`}
        className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-cream text-ink-soft transition-colors hover:border-line-strong hover:text-ink"
      >
        <span className="relative grid h-[17px] w-[17px] place-items-center">
          <Sun
            size={17}
            aria-hidden="true"
            className={`absolute transition-all duration-200 ${
              resolved === 'light' ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-50 opacity-0'
            }`}
          />
          <Moon
            size={17}
            aria-hidden="true"
            className={`absolute transition-all duration-200 ${
              resolved === 'dark' ? 'rotate-0 scale-100 opacity-100' : 'rotate-90 scale-50 opacity-0'
            }`}
          />
        </span>
      </button>
    </div>
  );
}

export function ThemeSwitcher({ className = '' }: { className?: string }) {
  const { mode, setMode } = useTheme();

  return (
    <div
      role="group"
      aria-label="Colour theme"
      className={`grid grid-cols-2 gap-1 rounded-xl border border-line bg-paper/70 p-1 ${className}`}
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
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-[11px] font-semibold transition-colors ${
              checked ? 'bg-cream text-ink shadow-soft' : 'text-muted hover:text-ink'
            }`}
          >
            <Icon size={13} aria-hidden="true" />
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
