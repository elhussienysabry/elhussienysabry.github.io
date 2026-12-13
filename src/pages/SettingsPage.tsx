import React from 'react';
import { Moon, RotateCcw, Sun, Volume2 } from 'lucide-react';
import { PageHeader, PageShell } from '@/components/layout/PageShell';
import { useTheme } from '@/lib/theme';
import { useSettings, type ReadingFont } from '@/lib/settings';
import { playSound, playVoice, type ToneVoice } from '@/lib/tone';

const voices: { value: ToneVoice; label: string; hint: string }[] = [
  { value: 'page-flip', label: 'Page flip', hint: 'Paper sweep' },
  { value: 'marimba', label: 'Marimba', hint: 'Three warm notes' },
  { value: 'bell', label: 'Bell', hint: 'Soft chime' },
  { value: 'tap', label: 'Tap', hint: 'Wooden click' },
];

function Switch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={`set-switch${checked ? ' is-on' : ''}`}
      onClick={() => onChange(!checked)}
    >
      <span className="set-switch-dot" aria-hidden="true" />
    </button>
  );
}

function Row({
  title,
  note,
  children,
}: {
  title: string;
  note?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="set-row">
      <div className="set-row-copy">
        <b>{title}</b>
        {note && <span>{note}</span>}
      </div>
      {children}
    </div>
  );
}

export function SettingsPage() {
  const { mode, setMode } = useTheme();
  const { settings, update, reset, preview, soundLabel } = useSettings();

  const chooseTheme = (next: 'light' | 'dark') => {
    setMode(next);
    if (settings.soundOn) {
      playSound(next === 'dark' ? 'theme-dark' : 'theme-light', settings.volume);
    }
  };

  const pickVoice = (voice: ToneVoice) => {
    update({ voice });
    // Hear the new voice right away.
    if (settings.soundOn) playVoice(voice, settings.volume);
  };

  const resetAll = () => {
    reset();
    setMode('light');
  };

  return (
    <PageShell className="settings-page">
      <PageHeader
        kicker="site preferences"
        title={
          <>
            Make it <em>yours.</em>
          </>
        }
        lede="Choose the theme, the reading font and the sound the sketchbook makes. Every choice is saved in this browser only, so it stays after a reload."
        meta={
          <>
            Saved locally
            <br />
            {soundLabel}
            <br />
            Page tone {settings.pageTone ? 'on' : 'off'}
          </>
        }
      />

      <div className="set-grid">
        <section className="set-panel" aria-labelledby="set-theme">
          <h2 id="set-theme" className="set-title">
            Theme
          </h2>
          <p className="set-sub">Greenboard in the day, slate at night.</p>
          <div className="set-swatches" role="group" aria-label="Colour theme">
            <button
              type="button"
              className={`set-swatch${mode === 'light' ? ' is-active' : ''}`}
              aria-pressed={mode === 'light'}
              onClick={() => chooseTheme('light')}
            >
              <span className="set-swatch-chip set-swatch-chip--light" aria-hidden="true" />
              <span className="set-swatch-name">
                <Sun size={13} aria-hidden="true" /> Light
              </span>
              <span className="set-swatch-hint">Chalk on greenboard</span>
            </button>
            <button
              type="button"
              className={`set-swatch${mode === 'dark' ? ' is-active' : ''}`}
              aria-pressed={mode === 'dark'}
              onClick={() => chooseTheme('dark')}
            >
              <span className="set-swatch-chip set-swatch-chip--dark" aria-hidden="true" />
              <span className="set-swatch-name">
                <Moon size={13} aria-hidden="true" /> Dark
              </span>
              <span className="set-swatch-hint">Slate and dim chalk</span>
            </button>
          </div>
        </section>

        <section className="set-panel" aria-labelledby="set-sound">
          <h2 id="set-sound" className="set-title">
            Sound and touch
          </h2>
          <p className="set-sub">
            A small tone marks each new page. The notes are marimba and bell in D major pentatonic;
            the paper and wood sounds are shaped noise. No audio file is downloaded.
          </p>

          <Row title="Sound" note="All tones on the site.">
            <Switch
              checked={settings.soundOn}
              onChange={(soundOn) => update({ soundOn })}
              label="Turn sound on or off"
            />
          </Row>

          <Row title="Page tone" note="Play a tone when any page opens.">
            <Switch
              checked={settings.pageTone}
              onChange={(pageTone) => update({ pageTone })}
              label="Turn the page tone on or off"
            />
          </Row>

          <div className="set-field">
            <span className="set-field-label">Tone</span>
            <div className="set-voices" role="group" aria-label="Page tone sound">
              {voices.map((voice) => (
                <button
                  key={voice.value}
                  type="button"
                  className={`set-voice${settings.voice === voice.value ? ' is-active' : ''}`}
                  aria-pressed={settings.voice === voice.value}
                  onClick={() => pickVoice(voice.value)}
                >
                  <b>{voice.label}</b>
                  <span>{voice.hint}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="set-field">
            <label className="set-field-label" htmlFor="set-volume">
              Master volume <b>{settings.volume}%</b>
            </label>
            <div className="set-volume">
              <Volume2 size={14} aria-hidden="true" />
              <input
                id="set-volume"
                type="range"
                min={0}
                max={100}
                step={5}
                value={settings.volume}
                disabled={!settings.soundOn}
                onChange={(event) => update({ volume: Number(event.target.value) })}
              />
            </div>
          </div>

          <div className="set-actions">
            <button type="button" className="set-btn" onClick={preview} disabled={!settings.soundOn}>
              Play the page tone
            </button>
            <p className="set-hint">
              Browsers block audio before the first click. The first page you load stays silent.
            </p>
          </div>
        </section>

        <section className="set-panel" aria-labelledby="set-reading">
          <h2 id="set-reading" className="set-title">
            Reading
          </h2>
          <p className="set-sub">Pick the font for paragraphs. Headings stay handwritten.</p>
          <div className="set-read-choices" role="group" aria-label="Reading font">
            {(
              [
                { value: 'read', label: 'Clean', hint: 'Atkinson Hyperlegible' },
                { value: 'hand', label: 'Handwritten', hint: 'Patrick Hand' },
              ] as { value: ReadingFont; label: string; hint: string }[]
            ).map((option) => (
              <button
                key={option.value}
                type="button"
                className={`set-read${settings.readingFont === option.value ? ' is-active' : ''}`}
                aria-pressed={settings.readingFont === option.value}
                onClick={() => update({ readingFont: option.value })}
              >
                <b className={option.value === 'hand' ? 'set-read-hand' : 'set-read-clean'}>
                  {option.label}
                </b>
                <span>{option.hint}</span>
              </button>
            ))}
          </div>
          <p className={`set-sample${settings.readingFont === 'hand' ? ' is-hand' : ''}`}>
            A pipeline is only useful when its output answers a real question, with the right grain
            and the right latency.
          </p>
        </section>

        <section className="set-panel set-panel--reset" aria-labelledby="set-reset">
          <div>
            <h2 id="set-reset" className="set-title">
              Reset
            </h2>
            <p className="set-sub">Back to light theme, page-flip tone at 60% and the clean font.</p>
          </div>
          <button type="button" className="set-btn" onClick={resetAll}>
            <RotateCcw size={13} aria-hidden="true" />
            Reset all settings
          </button>
        </section>
      </div>
    </PageShell>
  );
}
