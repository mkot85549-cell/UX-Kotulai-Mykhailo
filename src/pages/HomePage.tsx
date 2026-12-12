import { useRef, type FormEvent, type MouseEvent, type RefObject } from 'react';
import ActionButton from '../components/ActionButton';
import { isValidTrackingNumber, type TextScale } from '../data/parcels';

const assetPathPrefix = '/assets';
const imgIconSearch = `${assetPathPrefix}/0bafe02ee5ff2329.svg`;
const imgClipboard = `${assetPathPrefix}/7fb0a96f0c16b6ba.svg`;
const imgTrashDark = `${assetPathPrefix}/5fee0e0205651f33.svg`;

interface HomePageProps {
  trackingInput: string;
  onChangeInput: (value: string) => void;
  onPasteSampleOrClipboard: () => void;
  onClearInput: () => void;
  onSubmitTracking: () => void;
  onSimulateConnectionError: () => void;
  onSimulateInvalidNumber: () => void;
  textScale: TextScale;
  inputRef: RefObject<HTMLInputElement | null>;
  headingRef: RefObject<HTMLHeadingElement | null>;
}

export default function HomePage({
  trackingInput,
  onChangeInput,
  onPasteSampleOrClipboard,
  onClearInput,
  onSubmitTracking,
  onSimulateConnectionError,
  onSimulateInvalidNumber,
  textScale,
  inputRef,
  headingRef,
}: HomePageProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const hasValue = trackingInput.trim().length > 0;
  const isValid = isValidTrackingNumber(trackingInput);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmitTracking();
  };

  const handleCardClick = (e: MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('input')) {
      return;
    }
    inputRef.current?.focus();
  };

  return (
    <div className="app-screen-enter orientation-page-container flex flex-col gap-4">
      {/* Hero Section */}
      <section className="orientation-compact-hero">
        <div
          className="orientation-compact-hero-icon flex shrink-0 items-center justify-center rounded-full bg-[var(--md-sys-color-surface-container)]"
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
          className="type-headline w-full break-words tracking-[-0.02em] text-[var(--md-sys-color-on-surface)]"
        >
          Sledovanie zásielky
        </h1>

        <p className="type-body max-w-[48ch] break-words text-[var(--md-sys-color-on-surface-variant)]">
          {isValid
            ? 'Číslo je zadané. Potvrďte ho tlačidlom Vložiť číslo nižšie.'
            : 'Zadajte číslo zásielky nižšie alebo ho vložte zo schránky.'}
        </p>
      </section>

      {/* Portrait: 1 column; Landscape: 2 columns (form + simulation panel) */}
      <div className="orientation-two-col">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex w-full flex-col gap-3.5"
        >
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
              className="type-label block w-full cursor-pointer break-words text-[var(--md-sys-color-on-surface)]"
            >
              {isValid
                ? '1. Číslo zásielky'
                : '1. Číslo zásielky (kliknite pre zadanie)'}
            </label>

            <p
              id="tracking-number-help"
              className={`w-full break-words ${
                isValid
                  ? 'type-small-semibold text-[var(--md-sys-color-on-success-container)]'
                  : 'type-small text-[var(--md-sys-color-on-surface-variant)]'
              }`}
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
              className="type-body min-h-[50px] w-full min-w-0 rounded-[12px] border border-[var(--md-sys-color-outline)] bg-[var(--md-sys-color-surface-bright)] px-3.5 py-3 text-[var(--md-sys-color-on-surface)] placeholder:text-[#5f6672] transition-colors hover:border-[var(--md-sys-color-primary)] focus:border-[var(--md-sys-color-focus-ring)]"
            />
          </div>

          {/* Inside-card Quick Action Button(s) */}
          {!hasValue ? (
            <ActionButton
              variant="secondary"
              iconSrc={imgClipboard}
              onClick={onPasteSampleOrClipboard}
            >
              Vložiť
            </ActionButton>
          ) : isValid ? (
            <ActionButton
              variant="subtle"
              iconSrc={imgTrashDark}
              onClick={onClearInput}
            >
              Vymazať pole
            </ActionButton>
          ) : (
            <div className="flex w-full flex-col gap-2">
              <ActionButton
                variant="secondary"
                iconSrc={imgClipboard}
                onClick={onPasteSampleOrClipboard}
              >
                Vložiť
              </ActionButton>
              <ActionButton
                variant="subtle"
                iconSrc={imgTrashDark}
                onClick={onClearInput}
              >
                Vymazať pole
              </ActionButton>
            </div>
          )}
        </div>

          <ActionButton type="submit" variant="primary">
            Vložiť číslo
          </ActionButton>
        </form>

        {/* Prototype Test Scenarios Box */}
        <section
          aria-labelledby="simulation-heading"
          className="flex w-full flex-col gap-2.5 rounded-[20px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container)] p-3.5 sm:p-4"
        >
          <h2
            id="simulation-heading"
            className="type-small-semibold w-full break-words text-[var(--md-sys-color-on-surface-variant)]"
          >
            Simulácia stavov (prototyp):
          </h2>

          <div
            className={`grid w-full grid-cols-1 gap-2 ${
              textScale <= 150 ? 'sm:grid-cols-2 landscape:grid-cols-1' : ''
            }`}
          >
            <ActionButton variant="surface" onClick={onSimulateConnectionError}>
              Výpadok pripojenia (PP04)
            </ActionButton>

            <ActionButton variant="surface" onClick={onSimulateInvalidNumber}>
              Neplatný formát čísla
            </ActionButton>
          </div>
        </section>
      </div>
    </div>
  );
}
