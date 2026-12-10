import type { RefObject } from 'react';
import type { ParcelRecord, ParcelStatus } from '../data/parcels';
import StatusBadge from './StatusBadge';

const assetPathPrefix = '/assets';
const imgTruck48 = `${assetPathPrefix}/ae06857fa9373221.svg`;
const imgCheck16 = `${assetPathPrefix}/02f9e93a53b0aecc.svg`;
const imgPackage16 = `${assetPathPrefix}/e7c0325eabe673bc.svg`;

const CARD_THEME: Record<
  ParcelStatus,
  { bg: string; border: string }
> = {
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

interface DetailScreenProps {
  parcel: ParcelRecord;
  isLargeText: boolean;
  onToggleLargeText: () => void;
  onOpenHistory: () => void;
  onBackHome: () => void;
  headingRef: RefObject<HTMLHeadingElement | null>;
}

export default function DetailScreen({
  parcel,
  isLargeText,
  onToggleLargeText,
  onOpenHistory,
  onBackHome,
  headingRef,
}: DetailScreenProps) {
  const cardTheme = CARD_THEME[parcel.status];

  return (
    <div className="app-screen-enter flex w-full flex-col gap-3.5">
      {/* Main Status Card (2. Detail zásielky & 2b. Detail Písmo 200 %) */}
      <section
        aria-labelledby="parcel-status-heading"
        className={`flex w-full flex-col gap-3.5 rounded-[20px] border-2 border-solid p-4 transition-colors ${cardTheme.bg} ${cardTheme.border}`}
      >
        {isLargeText ? (
          /* 2b. Detail (Písmo 200 %) — left-aligned spacious reading order */
          <>
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge
                status={parcel.status}
                label={parcel.statusLabel}
                isLargeText
              />
            </div>

            <p
              className="w-full break-words text-[var(--md-sys-color-on-surface-variant)]"
              style={{
                fontFamily: 'var(--app-font-semibold)',
                fontWeight: 600,
                fontSize: 'var(--fs-title)',
                lineHeight: 1.3,
              }}
            >
              Číslo: {parcel.trackingNumber}
            </p>

            <h1
              ref={headingRef}
              tabIndex={-1}
              id="parcel-status-heading"
              className="w-full break-words tracking-[-0.02em] text-[var(--md-sys-color-on-surface)] outline-none"
              style={{
                fontFamily: 'var(--app-font-semibold)',
                fontWeight: 600,
                fontSize: 'var(--fs-headline)',
                lineHeight: 'var(--lh-tight)',
              }}
            >
              {parcel.headline}
            </h1>

            <p
              className="w-full break-words text-[var(--md-sys-color-on-surface)]"
              style={{
                fontFamily: 'var(--app-font-regular)',
                fontSize: 'var(--fs-body)',
                lineHeight: 'var(--lh-body)',
              }}
            >
              {parcel.nextStep}
            </p>
          </>
        ) : (
          /* 2. Detail zásielky (100% standard layout) */
          <>
            <div className="flex w-full flex-wrap items-center justify-between gap-2">
              <p
                className="break-words text-[var(--md-sys-color-on-surface-variant)]"
                style={{
                  fontFamily: 'var(--app-font-semibold)',
                  fontWeight: 600,
                  fontSize: 'var(--fs-small)',
                  lineHeight: 1.4,
                }}
              >
                Číslo: {parcel.trackingNumber}
              </p>
              <StatusBadge
                status={parcel.status}
                label={parcel.statusLabel}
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
              className="w-full break-words text-center tracking-[-0.02em] text-[var(--md-sys-color-on-surface)] outline-none"
              style={{
                fontFamily: 'var(--app-font-semibold)',
                fontWeight: 600,
                fontSize: 'var(--fs-headline)',
                lineHeight: 'var(--lh-tight)',
              }}
            >
              {parcel.headline}
            </h1>

            <p
              className="w-full break-words text-center text-[var(--md-sys-color-on-surface)]"
              style={{
                fontFamily: 'var(--app-font-regular)',
                fontSize: 'var(--fs-body)',
                lineHeight: 'var(--lh-body)',
              }}
            >
              {parcel.nextStep}
            </p>
          </>
        )}
      </section>

      {/* Delivery Location Card (always visible in both 100% and 200% modes per WCAG 2.2 SC 1.4.4) */}
      <section
        aria-labelledby="delivery-location-label"
        className="flex w-full flex-col gap-1 rounded-[20px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container)] p-4"
      >
        <h2
          id="delivery-location-label"
          className="w-full break-words text-[var(--md-sys-color-on-surface-variant)]"
          style={{
            fontFamily: 'var(--app-font-semibold)',
            fontWeight: 600,
            fontSize: 'var(--fs-small)',
            lineHeight: 'var(--lh-body)',
          }}
        >
          Miesto doručenia
        </h2>
        <p
          className="w-full break-words text-[var(--md-sys-color-on-surface)]"
          style={{
            fontFamily: 'var(--app-font-semibold)',
            fontWeight: 600,
            fontSize: 'var(--fs-body)',
            lineHeight: 'var(--lh-body)',
          }}
        >
          {parcel.deliveryLocation}
        </p>
      </section>

      {/* Action Buttons */}
      <div className="flex w-full flex-col gap-2.5 pt-0.5">
        <button
          type="button"
          onClick={onOpenHistory}
          className="md3-btn-elevated inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center rounded-[14px] border border-[var(--md-sys-color-primary)] bg-[var(--md-sys-color-primary)] px-5 py-3.5 text-center text-[var(--md-sys-color-on-primary)] transition-all hover:bg-[var(--md-sys-color-primary-hover)] active:scale-[0.985] active:bg-[var(--md-sys-color-primary-active)]"
          style={{
            fontFamily: 'var(--app-font-semibold)',
            fontWeight: 600,
            fontSize: 'var(--fs-body)',
            lineHeight: 1.25,
          }}
        >
          <span className="break-words">Zobraziť históriu</span>
        </button>

        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center rounded-[14px] border border-[var(--md-sys-color-outline)] bg-[var(--md-sys-color-secondary-container)] px-5 py-3.5 text-center text-[var(--md-sys-color-on-secondary-container)] transition-all hover:bg-[var(--md-sys-color-secondary-container-hover)] active:scale-[0.985] active:bg-[#cbd4e1]"
          style={{
            fontFamily: 'var(--app-font-semibold)',
            fontWeight: 600,
            fontSize: 'var(--fs-body)',
            lineHeight: 1.25,
          }}
        >
          <span className="break-words">Späť na Domov</span>
        </button>

        <button
          type="button"
          onClick={onToggleLargeText}
          aria-pressed={isLargeText}
          className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center rounded-[14px] border border-[var(--md-sys-color-outline)] bg-[var(--md-sys-color-surface-bright)] px-5 py-3.5 text-center text-[var(--md-sys-color-on-surface)] transition-all hover:bg-[var(--md-sys-color-surface-container)] active:scale-[0.985] active:bg-[var(--md-sys-color-surface-container-high)]"
          style={{
            fontFamily: 'var(--app-font-regular)',
            fontSize: 'var(--fs-body)',
            lineHeight: 1.25,
          }}
        >
          <span className="break-words">
            {isLargeText
              ? 'Štandardné písmo (100 %)'
              : 'Zväčšiť písmo na 200 % (PP02)'}
          </span>
        </button>
      </div>
    </div>
  );
}
