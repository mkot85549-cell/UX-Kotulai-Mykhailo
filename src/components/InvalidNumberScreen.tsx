import type { FormEvent, RefObject } from 'react';
import { SAMPLE_TRACKING_NUMBER } from '../data/parcels';

const assetPathPrefix = '/assets';
const imgAlertTriangle48 = `${assetPathPrefix}/0a6225cdd7e29df7.svg`;
const imgAlertTriangle20 = `${assetPathPrefix}/ccdef9ca1887d2d1.svg`;
const imgTrashLight = `${assetPathPrefix}/985cd16f88d42460.svg`;
const imgClipboard = `${assetPathPrefix}/7fb0a96f0c16b6ba.svg`;

interface InvalidNumberScreenProps {
  invalidValue: string;
  onChangeInvalidValue: (value: string) => void;
  onRetryWithEditedValue: () => void;
  onClearAndRestart: () => void;
  onInsertSampleNumber: () => void;
  headingRef: RefObject<HTMLHeadingElement | null>;
}

export default function InvalidNumberScreen({
  invalidValue,
  onChangeInvalidValue,
  onRetryWithEditedValue,
  onClearAndRestart,
  onInsertSampleNumber,
  headingRef,
}: InvalidNumberScreenProps) {
  const isEmpty = invalidValue.trim().length === 0;

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    onRetryWithEditedValue();
  };

  return (
    <div className="app-screen-enter flex w-full flex-col gap-4">
      {/* Validation Hero */}
      <section className="flex flex-col items-center gap-2.5 pt-1 text-center">
        <div
          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[var(--md-sys-color-warning-container)]"
          aria-hidden="true"
        >
          <img
            src={imgAlertTriangle48}
            alt=""
            width={48}
            height={48}
            className="block shrink-0"
          />
        </div>

        <h1
          ref={headingRef}
          tabIndex={-1}
          className="w-full break-words tracking-[-0.02em] text-[var(--md-sys-color-on-surface)] outline-none"
          style={{
            fontFamily: 'var(--app-font-semibold)',
            fontWeight: 600,
            fontSize: 'var(--fs-headline)',
            lineHeight: 'var(--lh-tight)',
          }}
        >
          Skontrolujte číslo zásielky
        </h1>
      </section>

      {/* Error Input Field (editable + error state) */}
      <form onSubmit={handleFormSubmit} noValidate className="flex w-full flex-col gap-2">
        <label
          htmlFor="invalid-tracking-input"
          className="w-full break-words text-[var(--md-sys-color-on-surface)]"
          style={{
            fontFamily: 'var(--app-font-semibold)',
            fontWeight: 600,
            fontSize: 'var(--fs-label)',
            lineHeight: 'var(--lh-body)',
          }}
        >
          Číslo zásielky
        </label>

        <input
          id="invalid-tracking-input"
          type="text"
          enterKeyHint="search"
          autoCapitalize="characters"
          autoComplete="off"
          spellCheck={false}
          value={invalidValue}
          onChange={(e) => onChangeInvalidValue(e.target.value)}
          placeholder="Nezadané číslo (napr. Z 3209367876)"
          aria-invalid="true"
          aria-describedby="invalid-tracking-error invalid-tracking-hint"
          className="min-h-[50px] w-full min-w-0 rounded-[12px] border-2 border-[var(--md-sys-color-error-border)] bg-[var(--md-sys-color-surface-bright)] px-3.5 py-3 text-[var(--md-sys-color-on-surface)] placeholder:text-[#5f6672] transition-colors"
          style={{
            fontFamily: 'var(--app-font-regular)',
            fontSize: 'var(--fs-body)',
            lineHeight: 1.35,
          }}
        />

        <p
          id="invalid-tracking-error"
          role="alert"
          className="w-full break-words text-[var(--md-sys-color-on-error-container)]"
          style={{
            fontFamily: 'var(--app-font-semibold)',
            fontWeight: 600,
            fontSize: 'var(--fs-body)',
            lineHeight: 'var(--lh-body)',
          }}
        >
          {isEmpty
            ? 'Pole je prázdne. Očakáva sa formát Z + 10 číslic (spolu 11 znakov).'
            : 'Neplatný formát (očakáva sa Z + 10 číslic).'}
        </p>
      </form>

      {/* Format Guidance Notification */}
      <div
        id="invalid-tracking-hint"
        className="flex w-full items-start gap-3 rounded-[16px] border-2 border-[var(--md-sys-color-error-border)] bg-[var(--md-sys-color-error-container)] p-4"
      >
        <img
          src={imgAlertTriangle20}
          alt=""
          aria-hidden="true"
          width={20}
          height={20}
          className="mt-0.5 block shrink-0"
        />
        <div className="flex min-w-0 flex-1 flex-col gap-1 text-[var(--md-sys-color-on-error-container)]">
          <p
            className="break-words"
            style={{
              fontFamily: 'var(--app-font-semibold)',
              fontWeight: 600,
              fontSize: 'var(--fs-body)',
              lineHeight: 'var(--lh-body)',
            }}
          >
            Kde nájsť správne číslo?
          </p>
          <p
            className="break-words"
            style={{
              fontFamily: 'var(--app-font-regular)',
              fontSize: 'var(--fs-body)',
              lineHeight: 'var(--lh-body)',
            }}
          >
            Číslo nájdete v potvrdzovacej SMS (písmeno Z a 10 číslic, spolu 11
            znakov).
          </p>
        </div>
      </div>

      {/* Primary & Secondary Recovery Buttons */}
      <div className="flex w-full flex-col gap-2.5">
        <button
          type="button"
          onClick={onClearAndRestart}
          className="md3-btn-elevated inline-flex min-h-[54px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-[14px] border border-[var(--md-sys-color-primary)] bg-[var(--md-sys-color-primary)] px-5 py-3.5 text-center text-[var(--md-sys-color-on-primary)] transition-all hover:bg-[var(--md-sys-color-primary-hover)] active:scale-[0.985] active:bg-[var(--md-sys-color-primary-active)]"
          style={{
            fontFamily: 'var(--app-font-semibold)',
            fontWeight: 600,
            fontSize: 'var(--fs-body)',
            lineHeight: 1.25,
          }}
        >
          <img
            src={imgTrashLight}
            alt=""
            aria-hidden="true"
            width={16}
            height={16}
            className="block shrink-0"
          />
          <span className="break-words">Vymazať a zadať znova</span>
        </button>

        <button
          type="button"
          onClick={onInsertSampleNumber}
          className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-[14px] border border-[var(--md-sys-color-outline)] bg-[var(--md-sys-color-secondary-container)] px-5 py-3.5 text-center text-[var(--md-sys-color-on-secondary-container)] transition-all hover:bg-[var(--md-sys-color-secondary-container-hover)] active:scale-[0.985] active:bg-[#cbd4e1]"
          style={{
            fontFamily: 'var(--app-font-semibold)',
            fontWeight: 600,
            fontSize: 'var(--fs-body)',
            lineHeight: 1.25,
          }}
        >
          <img
            src={imgClipboard}
            alt=""
            aria-hidden="true"
            width={16}
            height={16}
            className="block shrink-0"
          />
          <span className="break-words">
            Vložiť ukážkové číslo ({SAMPLE_TRACKING_NUMBER})
          </span>
        </button>
      </div>
    </div>
  );
}
