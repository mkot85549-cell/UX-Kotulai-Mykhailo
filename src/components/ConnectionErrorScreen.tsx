import type { RefObject } from 'react';

const assetPathPrefix = '/assets';
const imgWifiOff = `${assetPathPrefix}/534d9fa03948a3b2.svg`;
const imgAlertTriangle = `${assetPathPrefix}/ec55cbab4200c169.svg`;

interface ConnectionErrorScreenProps {
  onRetry: () => void;
  headingRef: RefObject<HTMLHeadingElement | null>;
}

export default function ConnectionErrorScreen({
  onRetry,
  headingRef,
}: ConnectionErrorScreenProps) {
  return (
    <div className="app-screen-enter flex w-full flex-col gap-4">
      {/* Error Hero */}
      <section className="flex flex-col items-center gap-3 pt-2 text-center">
        <div
          className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[var(--md-sys-color-error-container)]"
          aria-hidden="true"
        >
          <img
            src={imgWifiOff}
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
          Ups! Niečo sa pokazilo
        </h1>
      </section>

      {/* Error Notification Banner */}
      <div
        role="alert"
        className="flex w-full items-start gap-3 rounded-[16px] border-2 border-[var(--md-sys-color-error-border)] bg-[var(--md-sys-color-error-container)] p-4"
      >
        <img
          src={imgAlertTriangle}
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
            Nepodarilo sa načítať zásielku
          </p>
          <p
            className="break-words"
            style={{
              fontFamily: 'var(--app-font-regular)',
              fontSize: 'var(--fs-body)',
              lineHeight: 'var(--lh-body)',
            }}
          >
            Skontrolujte pripojenie a skúste to znova.
          </p>
        </div>
      </div>

      {/* Recovery Steps */}
      <section
        aria-labelledby="recovery-steps-heading"
        className="flex w-full flex-col gap-2 rounded-[20px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container)] p-4"
      >
        <h2
          id="recovery-steps-heading"
          className="w-full break-words text-[var(--md-sys-color-on-surface)]"
          style={{
            fontFamily: 'var(--app-font-semibold)',
            fontWeight: 600,
            fontSize: 'var(--fs-body)',
            lineHeight: 'var(--lh-body)',
          }}
        >
          Čo môžete urobiť:
        </h2>
        <ul
          className="flex list-disc flex-col gap-1.5 pl-5 text-[var(--md-sys-color-on-surface-variant)]"
          style={{
            fontFamily: 'var(--app-font-regular)',
            fontSize: 'var(--fs-small)',
            lineHeight: 'var(--lh-body)',
          }}
        >
          <li className="break-words">
            Skontrolujte Wi-Fi alebo mobilné dáta.
          </li>
          <li className="break-words">
            Vráťte sa na Domov a skúste číslo zadať znova.
          </li>
        </ul>
      </section>

      {/* Primary CTA */}
      <button
        type="button"
        onClick={onRetry}
        className="md3-btn-elevated inline-flex min-h-[54px] w-full cursor-pointer items-center justify-center rounded-[14px] border border-[var(--md-sys-color-primary)] bg-[var(--md-sys-color-primary)] px-5 py-3.5 text-center text-[var(--md-sys-color-on-primary)] transition-all hover:bg-[var(--md-sys-color-primary-hover)] active:scale-[0.985] active:bg-[var(--md-sys-color-primary-active)]"
        style={{
          fontFamily: 'var(--app-font-semibold)',
          fontWeight: 600,
          fontSize: 'var(--fs-body)',
          lineHeight: 1.25,
        }}
      >
        <span className="break-words">Skúsiť znova</span>
      </button>
    </div>
  );
}
