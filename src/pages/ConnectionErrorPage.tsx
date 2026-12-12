import type { RefObject } from 'react';
import ActionButton from '../components/ActionButton';
import AlertBanner from '../components/AlertBanner';

const assetPathPrefix = '/assets';
const imgWifiOff = `${assetPathPrefix}/534d9fa03948a3b2.svg`;
const imgAlertTriangle = `${assetPathPrefix}/ec55cbab4200c169.svg`;

interface ConnectionErrorPageProps {
  onRetry: () => void;
  headingRef: RefObject<HTMLHeadingElement | null>;
}

export default function ConnectionErrorPage({
  onRetry,
  headingRef,
}: ConnectionErrorPageProps) {
  return (
    <div className="app-screen-enter orientation-page-container orientation-two-col">
      <div className="flex w-full flex-col gap-4">
        <section className="orientation-compact-hero">
          <div
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[var(--md-sys-color-error-container)]"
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
            className="type-headline w-full break-words tracking-[-0.02em] text-[var(--md-sys-color-on-surface)]"
          >
            Ups! Niečo sa pokazilo
          </h1>
        </section>

        <AlertBanner
          role="alert"
          iconSrc={imgAlertTriangle}
          title="Nepodarilo sa načítať zásielku"
          body="Skontrolujte pripojenie a skúste to znova."
        />
      </div>

      <div className="flex w-full flex-col gap-4">
        <section
          aria-labelledby="recovery-steps-heading"
          className="flex w-full flex-col gap-2 rounded-[20px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container)] p-4"
        >
          <h2
            id="recovery-steps-heading"
            className="type-body-semibold w-full break-words text-[var(--md-sys-color-on-surface)]"
          >
            Čo môžete urobiť:
          </h2>
          <ul className="type-small flex list-disc flex-col gap-1.5 pl-5 text-[var(--md-sys-color-on-surface-variant)]">
            <li className="break-words">
              Skontrolujte Wi-Fi alebo mobilné dáta.
            </li>
            <li className="break-words">
              Vráťte sa na Domov a skúste číslo zadať znova.
            </li>
          </ul>
        </section>

        <ActionButton variant="primary" onClick={onRetry}>
          Skúsiť znova
        </ActionButton>
      </div>
    </div>
  );
}
