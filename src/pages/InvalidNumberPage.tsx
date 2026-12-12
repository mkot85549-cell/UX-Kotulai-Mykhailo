import type { FormEvent, RefObject } from 'react';
import ActionButton from '../components/ActionButton';
import AlertBanner from '../components/AlertBanner';
import { SAMPLE_TRACKING_NUMBER } from '../data/parcels';

const assetPathPrefix = '/assets';
const imgAlertTriangle48 = `${assetPathPrefix}/0a6225cdd7e29df7.svg`;
const imgAlertTriangle20 = `${assetPathPrefix}/ccdef9ca1887d2d1.svg`;
const imgTrashLight = `${assetPathPrefix}/985cd16f88d42460.svg`;
const imgClipboard = `${assetPathPrefix}/7fb0a96f0c16b6ba.svg`;

interface InvalidNumberPageProps {
  invalidValue: string;
  onChangeInvalidValue: (value: string) => void;
  onRetryWithEditedValue: () => void;
  onClearAndRestart: () => void;
  onInsertSampleNumber: () => void;
  headingRef: RefObject<HTMLHeadingElement | null>;
}

export default function InvalidNumberPage({
  invalidValue,
  onChangeInvalidValue,
  onRetryWithEditedValue,
  onClearAndRestart,
  onInsertSampleNumber,
  headingRef,
}: InvalidNumberPageProps) {
  const isEmpty = invalidValue.trim().length === 0;

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    onRetryWithEditedValue();
  };

  return (
    <div className="app-screen-enter orientation-page-container orientation-two-col">
      <div className="flex w-full flex-col gap-4">
        <section className="orientation-compact-hero">
          <div
            className="orientation-compact-hero-icon flex shrink-0 items-center justify-center rounded-full bg-[var(--md-sys-color-warning-container)]"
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
            className="type-headline w-full break-words tracking-[-0.02em] text-[var(--md-sys-color-on-surface)]"
          >
            Skontrolujte číslo zásielky
          </h1>
        </section>

        <form
          onSubmit={handleFormSubmit}
          noValidate
          className="flex w-full flex-col gap-2.5"
        >
          <label
            htmlFor="invalid-tracking-input"
            className="type-label w-full break-words text-[var(--md-sys-color-on-surface)]"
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
            className="type-body min-h-[50px] w-full min-w-0 rounded-[12px] border-2 border-[var(--md-sys-color-error-border)] bg-[var(--md-sys-color-surface-bright)] px-3.5 py-3 text-[var(--md-sys-color-on-surface)] placeholder:text-[#5f6672] transition-colors"
          />

          <p
            id="invalid-tracking-error"
            role="alert"
            className="type-body-semibold w-full break-words text-[var(--md-sys-color-on-error-container)]"
          >
            {isEmpty
              ? 'Pole je prázdne. Očakáva sa formát Z + 10 číslic (spolu 11 znakov).'
              : 'Neplatný formát (očakáva sa Z + 10 číslic).'}
          </p>

          <ActionButton type="submit" variant="surface">
            Overiť upravené číslo
          </ActionButton>
        </form>
      </div>

      <div className="flex w-full flex-col gap-4">
        <AlertBanner
          id="invalid-tracking-hint"
          iconSrc={imgAlertTriangle20}
          title="Kde nájsť správne číslo?"
          body="Číslo nájdete v potvrdzovacej SMS (písmeno Z a 10 číslic, spolu 11 znakov)."
        />

        <div className="flex w-full flex-col gap-2.5">
          <ActionButton
            variant="primary"
            iconSrc={imgTrashLight}
            onClick={onClearAndRestart}
          >
            Vymazať a zadať znova
          </ActionButton>

          <ActionButton
            variant="secondary"
            iconSrc={imgClipboard}
            onClick={onInsertSampleNumber}
          >
            Vložiť zo schránky ({SAMPLE_TRACKING_NUMBER})
          </ActionButton>
        </div>
      </div>
    </div>
  );
}
