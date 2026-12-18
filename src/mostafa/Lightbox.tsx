import React from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { galleryPlaceholderCaption, type GalleryItem } from './content';

interface LightboxProps {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}

/**
 * Accessible gallery lightbox rendered in a portal. Arrow keys follow RTL
 * reading order (left = next, right = previous), Escape closes, and Tab is
 * trapped inside the dialog.
 */
export function Lightbox({ items, index, onClose, onIndexChange }: LightboxProps) {
  const total = items.length;
  const item = items[index];
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const dialogRef = React.useRef<HTMLDivElement>(null);

  const goPrev = React.useCallback(() => {
    onIndexChange((index - 1 + total) % total);
  }, [index, total, onIndexChange]);

  const goNext = React.useCallback(() => {
    onIndexChange((index + 1) % total);
  }, [index, total, onIndexChange]);

  React.useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      if (previousFocus && document.contains(previousFocus)) {
        previousFocus.focus();
      }
    };
  }, []);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goNext();
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        goPrev();
        return;
      }
      if (event.key === 'Tab') {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const focusable = Array.from(
          dialog.querySelectorAll<HTMLElement>('button:not([disabled])'),
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;
        if (!dialog.contains(active)) {
          event.preventDefault();
          first.focus();
        } else if (event.shiftKey && active === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, onClose]);

  return createPortal(
    <div
      className="alm alm-lb"
      role="dialog"
      aria-modal="true"
      aria-label={`معرض الأعمال — ${item.title}`}
      dir="rtl"
      lang="ar"
    >
      <div className="alm-lb__backdrop" onClick={onClose} aria-hidden="true" />

      <div className="alm-lb__dialog" ref={dialogRef}>
        <div className="alm-lb__top">
          <span className="alm-lb__count" dir="ltr">
            {index + 1} / {total}
          </span>
          <button
            ref={closeRef}
            type="button"
            className="alm-lb__close"
            onClick={onClose}
            aria-label="إغلاق المعرض"
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>

        <div className="alm-lb__stage">
          <button
            type="button"
            className="alm-lb__nav alm-lb__nav--prev"
            onClick={goPrev}
            aria-label="الصورة السابقة"
          >
            <ChevronRight size={24} aria-hidden="true" />
          </button>

          <figure className="alm-lb__figure">
            <img
              className="alm-lb__img"
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              draggable={false}
            />
            <figcaption className="alm-lb__caption">
              <p className="alm-lb__title">{item.title}</p>
              <p className="alm-lb__cat">{item.category}</p>
              {item.placeholder && (
                <p className="alm-lb__note">
                  {galleryPlaceholderCaption} — ليست صورة حقيقية لأعمال المصنع
                </p>
              )}
            </figcaption>
          </figure>

          <button
            type="button"
            className="alm-lb__nav alm-lb__nav--next"
            onClick={goNext}
            aria-label="الصورة التالية"
          >
            <ChevronLeft size={24} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
