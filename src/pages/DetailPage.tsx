import type { RefObject } from 'react';
import ActionButton from '../components/ActionButton';
import StatusBadge from '../components/StatusBadge';
import type { ParcelRecord, ParcelStatus, TextScale } from '../data/parcels';

const assetPathPrefix = '/assets';
const imgTruck48 = `${assetPathPrefix}/ae06857fa9373221.svg`;
const imgCheck16 = `${assetPathPrefix}/02f9e93a53b0aecc.svg`;
const imgPackage16 = `${assetPathPrefix}/e7c0325eabe673bc.svg`;

const CARD_THEME: Record<ParcelStatus, { bg: string; border: string }> = {
  in_transit: {
    bg: 'bg-[var(--md-sys-color-success-container)]',
    border: 'border-[var(--md-sys-color-success-border)]',
  },
  picked_up: {
    bg: 'bg-[var(--md-sys-color-neutral-badge-bg)]',
    border: 'border-[var(--md-sys-color-neutral-badge-border)]',
  },
  ready_for_pickup: {
    bg: 'bg-[var(--md-sys-color-warning-container)]',
    border: 'border-[var(--md-sys-color-warning-border)]',
  },
};

interface DetailPageProps {
  parcel: ParcelRecord;
  textScale: TextScale;
  onOpenHistory: () => void;
  onOpenTextScale: () => void;
  headingRef: RefObject<HTMLHeadingElement | null>;
}

export default function DetailPage({
  parcel,
  textScale,
  onOpenHistory,
  onOpenTextScale,
  headingRef,
}: DetailPageProps) {
  const cardTheme = CARD_THEME[parcel.status];
  const isSpaciousReadingMode = textScale >= 150;

  return (
    <div className="app-screen-enter orientation-page-container orientation-two-col">
      {/* Main Status Card (2. Detail zásielky & 2b. Detail Písmo 150–200 %) */}
      <section
        aria-labelledby="parcel-status-heading"
        className={`flex w-full flex-col gap-3.5 rounded-[20px] border-2 border-solid p-4 transition-colors sm:p-5 ${cardTheme.bg} ${cardTheme.border}`}
      >
        {isSpaciousReadingMode ? (
          <>
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge
                status={parcel.status}
                label={parcel.statusLabel}
                isLargeText
              />
            </div>

            <p className="type-title w-full break-words text-[var(--md-sys-color-on-surface-variant)]">
              Číslo: {parcel.trackingNumber}
            </p>

            <h1
              ref={headingRef}
              tabIndex={-1}
              id="parcel-status-heading"
              className="type-headline w-full break-words tracking-[-0.02em] text-[var(--md-sys-color-on-surface)]"
            >
              {parcel.headline}
            </h1>

            <p className="type-body w-full break-words text-[var(--md-sys-color-on-surface)]">
              {parcel.nextStep}
            </p>
          </>
        ) : (
          <>
            <div className="flex w-full flex-wrap items-center justify-between gap-2">
              <p className="type-small-semibold break-words text-[var(--md-sys-color-on-surface-variant)]">
                Číslo: {parcel.trackingNumber}
              </p>
              <StatusBadge
                status={parcel.status}
                label={parcel.statusLabel}
                isLargeText={textScale > 100}
              />
            </div>

            <div
              className="flex w-full items-center justify-center py-1"
              aria-hidden="true"
            >
              <div className="flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-full bg-[var(--md-sys-color-surface-bright)] shadow-xs">
                {parcel.status === 'in_transit' && (
                  <img
                    src={imgTruck48}
                    alt=""
                    width={48}
                    height={48}
                    className="block shrink-0"
                  />
                )}
                {parcel.status === 'picked_up' && (
                  <img
                    src={imgCheck16}
                    alt=""
                    width={16}
                    height={16}
                    className="block shrink-0 scale-[2.25]"
                  />
                )}
                {parcel.status === 'ready_for_pickup' && (
                  <img
                    src={imgPackage16}
                    alt=""
                    width={16}
                    height={16}
                    className="block shrink-0 scale-[2.25]"
                  />
                )}
              </div>
            </div>

            <h1
              ref={headingRef}
              tabIndex={-1}
              id="parcel-status-heading"
              className="type-headline w-full break-words text-center tracking-[-0.02em] text-[var(--md-sys-color-on-surface)]"
            >
              {parcel.headline}
            </h1>

            <p className="type-body w-full break-words text-center text-[var(--md-sys-color-on-surface)]">
              {parcel.nextStep}
            </p>
          </>
        )}
      </section>

      {/* Delivery Location + Actions */}
      <div className="flex w-full flex-col gap-3.5">
        <section
          aria-labelledby="delivery-location-label"
          className="flex w-full flex-col gap-1 rounded-[20px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container)] p-4"
        >
          <h2
            id="delivery-location-label"
            className="type-small-semibold w-full break-words text-[var(--md-sys-color-on-surface-variant)]"
          >
            Miesto doručenia
          </h2>
          <p className="type-body-semibold w-full break-words text-[var(--md-sys-color-on-surface)]">
            {parcel.deliveryLocation}
          </p>
        </section>

        {/* Actions matching Figma 2. Detail zásielky */}
        <div className="flex w-full flex-col gap-2.5">
          <ActionButton variant="primary" onClick={onOpenHistory}>
            Zobraziť históriu
          </ActionButton>

          <ActionButton
            variant="secondary"
            aria-haspopup="dialog"
            onClick={onOpenTextScale}
          >
            Veľkosť písma ({textScale} % · PP02)
          </ActionButton>
        </div>
      </div>
    </div>
  );
}
