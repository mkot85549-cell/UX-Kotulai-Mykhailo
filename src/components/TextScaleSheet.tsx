import { useEffect, useRef } from 'react';
import ActionButton from './ActionButton';
import { TEXT_SCALE_OPTIONS, type TextScale } from '../data/parcels';

interface TextScaleSheetProps {
  isOpen: boolean;
  textScale: TextScale;
  onSelectScale: (scale: TextScale) => void;
  onClose: () => void;
}

export default function TextScaleSheet({
  isOpen,
  textScale,
  onSelectScale,
  onClose,
}: TextScaleSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Fallback light-dismiss for browsers without native <dialog closedby="any"> (e.g., Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  const closedByAttr = { closedby: 'any' } as Record<string, unknown>;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="text-scale-sheet-title"
      onClose={onClose}
      className="text-scale-sheet"
      {...closedByAttr}
    >
      {/* Visual drag handle */}
      <div className="mb-3 flex justify-center" aria-hidden="true">
        <span className="h-1.5 w-11 rounded-full bg-[var(--md-sys-color-outline-variant)]" />
      </div>

      {/* Sheet Header */}
      <div className="mb-2 flex items-center justify-between gap-3">
        <h1
          id="text-scale-sheet-title"
          className="type-title text-[var(--md-sys-color-on-surface)]"
        >
          Veľkosť písma
        </h1>

        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Zavrieť výber veľkosti písma"
          className="inline-flex min-h-[48px] min-w-[48px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-transparent text-[var(--md-sys-color-on-surface)] transition-colors hover:bg-[var(--md-sys-color-surface-container)] active:bg-[var(--md-sys-color-surface-container-high)]"
        >
          <span aria-hidden="true" className="text-xl leading-none font-semibold">
            ✕
          </span>
        </button>
      </div>

      <p className="type-small mb-4 break-words text-[var(--md-sys-color-on-surface-variant)]">
        Vyberte veľkosť textu pre pohodlnejšie čítanie (WCAG 2.2).
      </p>

      {/* Scale Options */}
      <div
        role="radiogroup"
        aria-labelledby="text-scale-sheet-title"
        className="text-scale-options mb-4"
      >
        {TEXT_SCALE_OPTIONS.map((option) => {
          const isSelected = option.scale === textScale;
          return (
            <button
              key={option.scale}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelectScale(option.scale)}
              className={`flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-3 rounded-[14px] border-2 border-solid px-4 py-2.5 text-left transition-colors active:scale-[0.99] ${
                isSelected
                  ? 'border-[var(--md-sys-color-primary)] bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-surface)]'
                  : 'border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-bright)] text-[var(--md-sys-color-on-surface)] hover:border-[var(--md-sys-color-outline)] hover:bg-[var(--md-sys-color-surface-container)]'
              }`}
            >
              <span className="flex min-w-0 flex-1 items-center gap-3">
                <span
                  className={`inline-flex min-w-[54px] shrink-0 items-center justify-center rounded-full px-2.5 py-1 text-sm font-semibold ${
                    isSelected
                      ? 'bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)]'
                      : 'bg-[var(--md-sys-color-surface-container)] text-[var(--md-sys-color-on-surface)]'
                  }`}
                >
                  {option.scale} %
                </span>
                <span
                  className={`min-w-0 break-words ${
                    isSelected ? 'type-body-semibold' : 'type-body'
                  }`}
                >
                  {option.label}
                </span>
              </span>
              {isSelected && (
                <span
                  aria-hidden="true"
                  className="shrink-0 text-lg font-semibold text-[var(--md-sys-color-primary)]"
                >
                  ✓
                </span>
              )}
            </button>
          );
        })}
      </div>

      <ActionButton
        variant="primary"
        onClick={() => dialogRef.current?.close()}
      >
        Hotovo
      </ActionButton>
    </dialog>
  );
}
