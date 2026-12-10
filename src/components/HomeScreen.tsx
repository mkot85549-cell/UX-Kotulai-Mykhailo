import { useRef, type FormEvent, type RefObject } from 'react';
import { isValidTrackingNumber } from '../data/parcels';

const assetPathPrefix = '/assets';
const imgIconSearch = `${assetPathPrefix}/0bafe02ee5ff2329.svg`;
const imgClipboard = `${assetPathPrefix}/7fb0a96f0c16b6ba.svg`;
const imgTrashDark = `${assetPathPrefix}/5fee0e0205651f33.svg`;

interface HomeScreenProps {
  trackingInput: string;
  onChangeInput: (value: string) => void;
  onPasteSampleOrClipboard: () => void;
  onClearInput: () => void;
  onSubmitTracking: () => void;
  onSimulateConnectionError: () => void;
  onSimulateInvalidNumber: () => void;
  isLargeText: boolean;
  inputRef: RefObject<HTMLInputElement | null>;
  headingRef: RefObject<HTMLHeadingElement | null>;
}

export default function HomeScreen({
  trackingInput,
  onChangeInput,
  onPasteSampleOrClipboard,
  onClearInput,
  onSubmitTracking,
  onSimulateConnectionError,
  onSimulateInvalidNumber,
  isLargeText,
  inputRef,
  headingRef,
}: HomeScreenProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const hasValue = trackingInput.trim().length > 0;
  const isValid = isValidTrackingNumber(trackingInput);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmitTracking();
  };

  const handleCardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('input')) {
      return;
    }
    inputRef.current?.focus();
  };

  return (
    <div className="app-screen-enter flex w-full flex-col gap-4">
      {/* Hero Section */}
      <section className="flex flex-col items-center gap-2 pt-0.5 text-center">
        <div
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[var(--md-sys-color-surface-container)]"
          aria-hidden="true"
        >
          <img
            src={imgIconSearch}
            alt=""
            width={28}
            height={28}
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
          Sledovanie zásielky
        </h1>

        <p
          className="w-full break-words text-[var(--md-sys-color-on-surface-variant)]"
          style={{
            fontFamily: 'var(--app-font-regular)',
            fontSize: 'var(--fs-body)',
            lineHeight: 'var(--lh-body)',
          }}
        >
          {isValid
            ? 'Číslo je zadané. Potvrďte ho tlačidlom Vložiť číslo nižšie.'
            : 'Zadajte číslo zásielky nižšie alebo ho vložte zo schránky.'}
        </p>
      </section>

      {/* Tracking Form: Focused Input Card + Primary CTA */}
      <form onSubmit={handleSubmit} noValidate className="flex w-full flex-col gap-3.5">
        <div
          ref={cardRef}
          onClick={handleCardClick}
          className={`md3-card-focus flex w-full cursor-text flex-col gap-3 rounded-[20px] border-2 border-solid bg-[var(--md-sys-color-surface-bright)] p-4 transition-colors ${
            isValid
              ? 'border-[var(--md-sys-color-success-border)] focus-within:border-[var(--md-sys-color-focus-ring)]'
              : 'border-[var(--md-sys-color-primary)] focus-within:border-[var(--md-sys-color-focus-ring)]'
          }`}
        >
          <div className="flex w-full flex-col gap-2">
            <label
              htmlFor="tracking-number-input"
              className="block w-full cursor-pointer break-words text-[var(--md-sys-color-on-surface)]"
              style={{
                fontFamily: 'var(--app-font-semibold)',
                fontWeight: 600,
                fontSize: 'var(--fs-label)',
                lineHeight: 'var(--lh-body)',
              }}
            >
              {isValid
                ? '1. Číslo zásielky'
                : '1. Číslo zásielky (kliknite pre zadanie)'}
            </label>

            <p
              id="tracking-number-help"
              className={`w-full break-words ${
                isValid
                  ? 'text-[var(--md-sys-color-on-success-container)]'
                  : 'text-[var(--md-sys-color-on-surface-variant)]'
              }`}
              style={{
                fontFamily: isValid
                  ? 'var(--app-font-semibold)'
                  : 'var(--app-font-regular)',
                fontWeight: isValid ? 600 : 400,
                fontSize: isLargeText ? 'var(--fs-small)' : '0.9375rem',
                lineHeight: 'var(--lh-body)',
              }}
            >
              {isValid
                ? '✓ Formát Z + 10 číslic je platný (11 znakov).'
                : 'Formát: písmeno Z a 10 číslic (spolu 11 znakov). Nájdete v SMS.'}
            </p>

            <input
              ref={inputRef}
              id="tracking-number-input"
              name="trackingNumber"
              type="text"
              inputMode="text"
              enterKeyHint="search"
              autoCapitalize="characters"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              value={trackingInput}
              onChange={(e) => onChangeInput(e.target.value)}
              placeholder="Z + 10 číslic (napr. Z 3209367876)"
              aria-describedby="tracking-number-help"
              className="min-h-[50px] w-full min-w-0 rounded-[12px] border border-[var(--md-sys-color-outline)] bg-[var(--md-sys-color-surface-bright)] px-3.5 py-3 text-[var(--md-sys-color-on-surface)] placeholder:text-[#5f6672] transition-colors hover:border-[var(--md-sys-color-primary)] focus:border-[var(--md-sys-color-focus-ring)]"
              style={{
                fontFamily: 'var(--app-font-regular)',
                fontSize: 'var(--fs-body)',
                lineHeight: 1.35,
              }}
            />
          </div>

          {/* Inside-card Quick Action Button(s): Vložiť (1. Domov) / Vymazať pole (1b) */}
          {!hasValue ? (
            <button
              type="button"
              onClick={onPasteSampleOrClipboard}
              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-[var(--md-sys-color-outline)] bg-[var(--md-sys-color-secondary-container)] px-4 py-3 text-center text-[var(--md-sys-color-on-secondary-container)] transition-all hover:bg-[var(--md-sys-color-secondary-container-hover)] active:scale-[0.985] active:bg-[#cbd4e1]"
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
              <span className="break-words">Vložiť</span>
            </button>
          ) : isValid ? (
            <button
              type="button"
              onClick={onClearInput}
              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-transparent bg-[var(--md-sys-color-surface-container)] px-4 py-3 text-center text-[var(--md-sys-color-on-surface)] transition-all hover:bg-[var(--md-sys-color-surface-container-high)] active:scale-[0.985] active:bg-[#d5dde8]"
              style={{
                fontFamily: 'var(--app-font-regular)',
                fontSize: 'var(--fs-body)',
                lineHeight: 1.25,
              }}
            >
              <img
                src={imgTrashDark}
                alt=""
                aria-hidden="true"
                width={16}
                height={16}
                className="block shrink-0"
              />
              <span className="break-words">Vymazať pole</span>
            </button>
          ) : (
            <div className="flex w-full flex-col gap-2">
              <button
                type="button"
                onClick={onPasteSampleOrClipboard}
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-[var(--md-sys-color-outline)] bg-[var(--md-sys-color-secondary-container)] px-4 py-3 text-center text-[var(--md-sys-color-on-secondary-container)] transition-all hover:bg-[var(--md-sys-color-secondary-container-hover)] active:scale-[0.985]"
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
                <span className="break-words">Vložiť</span>
              </button>
              <button
                type="button"
                onClick={onClearInput}
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container)] px-4 py-3 text-center text-[var(--md-sys-color-on-surface)] transition-all hover:bg-[var(--md-sys-color-surface-container-high)] active:scale-[0.985]"
                style={{
                  fontFamily: 'var(--app-font-regular)',
                  fontSize: 'var(--fs-body)',
                  lineHeight: 1.25,
                }}
              >
                <img
                  src={imgTrashDark}
                  alt=""
                  aria-hidden="true"
                  width={16}
                  height={16}
                  className="block shrink-0"
                />
                <span className="break-words">Vymazať pole</span>
              </button>
            </div>
          )}
        </div>

        {/* Primary CTA directly below Focused Input Card (52–54 px min height) */}
        <button
          type="submit"
          className="md3-btn-elevated inline-flex min-h-[54px] w-full cursor-pointer items-center justify-center gap-2 rounded-[14px] border border-[var(--md-sys-color-primary)] bg-[var(--md-sys-color-primary)] px-5 py-3.5 text-center text-[var(--md-sys-color-on-primary)] transition-all hover:bg-[var(--md-sys-color-primary-hover)] active:scale-[0.985] active:bg-[var(--md-sys-color-primary-active)]"
          style={{
            fontFamily: 'var(--app-font-semibold)',
            fontWeight: 600,
            fontSize: 'var(--fs-body)',
            lineHeight: 1.25,
          }}
        >
          <span className="break-words">Vložiť číslo</span>
        </button>
      </form>

      {/* Prototype Test Scenarios Box */}
      <section
        aria-labelledby="simulation-heading"
        className="flex w-full flex-col gap-2 rounded-[20px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container)] p-3.5"
      >
        <h2
          id="simulation-heading"
          className="w-full break-words text-[var(--md-sys-color-on-surface-variant)]"
          style={{
            fontFamily: 'var(--app-font-semibold)',
            fontWeight: 600,
            fontSize: 'var(--fs-small)',
            lineHeight: 'var(--lh-body)',
          }}
        >
          Simulácia stavov (prototyp)
        </h2>

        <div className="flex w-full flex-col gap-2">
          <button
            type="button"
            onClick={onSimulateConnectionError}
            className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-[12px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-bright)] px-4 py-2.5 text-center text-[var(--md-sys-color-on-surface)] transition-all hover:border-[var(--md-sys-color-outline)] hover:bg-[var(--md-sys-color-surface-container-high)] active:scale-[0.985] active:bg-[#d5dde8]"
            style={{
              fontFamily: 'var(--app-font-regular)',
              fontSize: 'var(--fs-body)',
              lineHeight: 1.3,
            }}
          >
            <span className="break-words">Simulovať chybu pripojenia</span>
          </button>

          <button
            type="button"
            onClick={onSimulateInvalidNumber}
            className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-[12px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-bright)] px-4 py-2.5 text-center text-[var(--md-sys-color-on-surface)] transition-all hover:border-[var(--md-sys-color-outline)] hover:bg-[var(--md-sys-color-surface-container-high)] active:scale-[0.985] active:bg-[#d5dde8]"
            style={{
              fontFamily: 'var(--app-font-regular)',
              fontSize: 'var(--fs-body)',
              lineHeight: 1.3,
            }}
          >
            <span className="break-words">Simulovať neplatné číslo</span>
          </button>
        </div>
      </section>
    </div>
  );
}
