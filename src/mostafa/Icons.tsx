import React from 'react';
import type { HighlightIconName, ServiceIconName } from './content';

interface IconProps {
  className?: string;
  size?: number;
}

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: '0 0 48 48',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true as const,
  focusable: false as const,
});

/** Embroidery-inspired line icons for the four service cards. */
export function ServiceIcon({
  name,
  size = 46,
  className,
}: IconProps & { name: ServiceIconName }) {
  return (
    <svg {...base(size)} className={className}>
      {name === 'logos' && (
        <>
          <circle cx="24" cy="18.5" r="9.5" />
          <circle cx="24" cy="18.5" r="6" strokeDasharray="1.5 3.4" />
          <path
            d="M24 14.4l1.25 2.55 2.8.4-2.03 1.98.48 2.8L24 20.77l-2.5 1.31.48-2.8-2.03-1.97 2.8-.41z"
            fill="currentColor"
            stroke="none"
          />
          <path d="M17.6 26.4 14.8 39l9.2-5.2 9.2 5.2-2.8-12.6" />
        </>
      )}

      {name === 'names' && (
        <>
          <path d="M34.8 8.2 17.2 28.9l-2.4 7 6.9-2.7L39.4 12.5" />
          <path d="M31.8 11.6 36 15.7" />
          <path d="M35.3 7.4c3.2-1.2 6.1 1.4 4.4 4.6" />
          <path d="M23 37.6c3 2 6.2 2 9.2 0s6.1-2 9.1 0" />
          <path d="M8 37.8c2.5 1.5 5 1.5 7.5 0" strokeDasharray="1.5 3.4" />
        </>
      )}

      {name === 'school' && (
        <>
          <path d="M17.5 11 8.5 15.7l4 8.8 4.8-2.2v12.9c0 1.1.9 2 2 2h9.4c1.1 0 2-.9 2-2V22.3l4.8 2.2 4-8.8L30.5 11c-1 3.1-3.4 4.6-6.5 4.6s-5.5-1.5-6.5-4.6Z" />
          <path d="M18.6 11.3c1 2.7 2.8 4 5.4 4s4.4-1.3 5.4-4" />
          <path d="M24 24.2v7.4M20.3 27.9h7.4" />
        </>
      )}

      {name === 'custom' && (
        <>
          <rect x="11" y="13" width="26" height="22" rx="2.5" />
          <path d="M11 8.5v4.5M8.5 13H13M37 39.5V35M35 35h4.5" />
          <path d="M24 18.2c3.4 3.4 3.4 7.6 0 11.6-3.4-4-3.4-8.2 0-11.6Z" />
          <path d="M24 29.8v2.4M29.5 24h1.8M14.7 24h1.8" />
        </>
      )}
    </svg>
  );
}

/** Minimal line icons for the compact highlights band. */
export function HighlightIcon({
  name,
  size = 34,
  className,
}: IconProps & { name: HighlightIconName }) {
  return (
    <svg {...base(size)} viewBox="0 0 40 40" className={className}>
      {name === 'quality' && (
        <>
          <circle cx="20" cy="16" r="9" />
          <path d="M16.3 16.1l2.6 2.6 4.8-5.4" />
          <path d="M14.6 23.8 13 34l7-3.8 7 3.8-1.6-10.2" />
        </>
      )}

      {name === 'precision' && (
        <>
          <circle cx="20" cy="20" r="11" />
          <circle cx="20" cy="20" r="5.4" />
          <path d="M20 4v6M20 30v6M4 20h6M30 20h6" />
          <circle cx="20" cy="20" r="1.3" fill="currentColor" stroke="none" />
        </>
      )}

      {name === 'machines' && (
        <>
          <path d="M7 32h26" />
          <path d="M11 32V15a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v5" />
          <path d="M21 20h10v8h-6" />
          <path d="M25 28v5" />
          <path d="M22.2 35.4 25 31.8l2.8 3.6" />
          <circle cx="28.5" cy="16" r="1.8" />
          <path d="M15 7.5v3.5" />
        </>
      )}

      {name === 'price' && (
        <>
          <path d="M21.2 7.5H11a3 3 0 0 0-3 3v10.2a3 3 0 0 0 .9 2.1l11.6 11.6a2.4 2.4 0 0 0 3.4 0l9.5-9.5a2.4 2.4 0 0 0 0-3.4L21.8 10.1" />
          <circle cx="15.2" cy="15.2" r="2.1" />
          <path d="M23.6 17.8l4.4 4.4M20 21.4l4.4 4.4" />
        </>
      )}

      {name === 'variety' && (
        <>
          <rect x="6.5" y="10" width="16" height="16" rx="2" />
          <rect x="17.5" y="14" width="16" height="16" rx="2" strokeDasharray="2.4 3.2" />
          <path d="M25.7 30.2l5.8 3.2v-4.4M31.5 33.4l5.8-3.2" />
          <path d="M11.5 6.8h17" strokeDasharray="2 3.4" />
        </>
      )}
    </svg>
  );
}

export function FacebookIcon({ size = 18, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M14.1 21v-7.9h2.7l.4-3.1h-3.1V8c0-.9.25-1.5 1.55-1.5h1.65V3.7c-.3-.04-1.27-.13-2.4-.13-2.38 0-4 1.45-4 4.1V10H8.2v3.1h2.7V21h3.2z" />
    </svg>
  );
}

export function WhatsAppIcon({ size = 18, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M12.04 2.5c-5.23 0-9.48 4.24-9.48 9.47 0 1.67.44 3.3 1.27 4.74L2.5 21.5l4.92-1.29a9.47 9.47 0 0 0 4.62 1.18h.01c5.22 0 9.47-4.25 9.47-9.48 0-2.53-.98-4.91-2.77-6.7a9.41 9.41 0 0 0-6.7-2.71zm0 17.34h-.01a7.87 7.87 0 0 1-4.01-1.1l-.29-.17-2.92.77.78-2.85-.19-.29a7.85 7.85 0 0 1-1.2-4.19c0-4.36 3.54-7.9 7.9-7.9 2.11 0 4.09.82 5.58 2.32a7.84 7.84 0 0 1 2.31 5.58c0 4.35-3.54 7.9-7.9 7.9zm4.33-5.92c-.24-.12-1.4-.69-1.62-.77-.22-.08-.38-.12-.54.12-.16.24-.62.77-.76.93-.14.16-.28.18-.52.06-.24-.12-1-.37-1.9-1.17-.7-.62-1.17-1.39-1.31-1.63-.14-.24-.02-.37.1-.49.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.39-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.4-.57 1.6-1.12.2-.55.2-1.02.14-1.12-.06-.1-.22-.16-.46-.28z" />
    </svg>
  );
}

export function PhoneIcon({ size = 18, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M21.5 16.9v2.6a1.9 1.9 0 0 1-2.07 1.9 18.9 18.9 0 0 1-8.24-2.93 18.6 18.6 0 0 1-5.73-5.73A18.9 18.9 0 0 1 2.53 4.45 1.9 1.9 0 0 1 4.42 2.4h2.6a1.9 1.9 0 0 1 1.9 1.63c.12.9.35 1.79.68 2.63a1.9 1.9 0 0 1-.43 2l-1.1 1.1a15.2 15.2 0 0 0 5.7 5.7l1.1-1.1a1.9 1.9 0 0 1 2-.43c.84.33 1.73.56 2.63.68a1.9 1.9 0 0 1 1.63 1.94z" />
    </svg>
  );
}
