import type { RefObject } from 'react';
import type { ParcelRecord } from '../data/parcels';
import StatusBadge from './StatusBadge';

interface HistoryScreenProps {
  parcels: ParcelRecord[];
  activeParcelId: string;
  isLargeText: boolean;
  onSelectParcel: (parcel: ParcelRecord) => void;
  onBackToDetail: () => void;
  headingRef: RefObject<HTMLHeadingElement | null>;
}

export default function HistoryScreen({
  parcels,
  activeParcelId,
  isLargeText,
  onSelectParcel,
  onBackToDetail,
  headingRef,
}: HistoryScreenProps) {
  return (
    <div className="app-screen-enter flex w-full flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="sr-only outline-none"
        >
          História zásielok
        </h1>
        <p
          className="w-full break-words text-[var(--md-sys-color-on-surface-variant)]"
          style={{
            fontFamily: 'var(--app-font-regular)',
            fontSize: 'var(--fs-body)',
            lineHeight: 'var(--lh-body)',
          }}
        >
          Stav každej zásielky je vyjadrený slovom aj ikonou.
        </p>
      </div>

      <ul
        aria-label="Zoznam sledovaných zásielok"
        className="flex w-full list-none flex-col gap-3 p-0"
      >
        {parcels.map((parcel) => {
          const isCurrent = parcel.id === activeParcelId;
          return (
            <li key={parcel.id} className="w-full">
              <button
                type="button"
                onClick={() => onSelectParcel(parcel)}
                aria-label={`Zásielka ${parcel.trackingNumber}, stav ${parcel.statusLabel}, ${parcel.historyDateAndMeta}. Otvoriť detail zásielky.`}
                className={`group flex min-h-[88px] w-full cursor-pointer flex-col items-start gap-2 rounded-[20px] border-2 border-solid bg-[var(--md-sys-color-surface-bright)] p-4 text-left transition-all hover:bg-[var(--md-sys-color-surface-container)] active:scale-[0.985] active:bg-[var(--md-sys-color-surface-container-high)] ${
                  isCurrent
                    ? 'border-[var(--md-sys-color-primary)] md3-card-focus'
                    : 'border-[var(--md-sys-color-outline)] hover:border-[var(--md-sys-color-primary)]'
                }`}
              >
                <div className="flex w-full flex-wrap items-center justify-between gap-2">
                  <span
                    className="break-words text-[var(--md-sys-color-on-surface)]"
                    style={{
                      fontFamily: 'var(--app-font-semibold)',
                      fontWeight: 600,
                      fontSize: 'var(--fs-body)',
                      lineHeight: 1.35,
                    }}
                  >
                    {parcel.trackingNumber}
                  </span>
                  <StatusBadge
                    status={parcel.status}
                    label={parcel.statusLabel}
                    isLargeText={isLargeText}
                  />
                </div>

                <p
                  className="w-full break-words text-[var(--md-sys-color-on-surface-variant)]"
                  style={{
                    fontFamily: 'var(--app-font-regular)',
                    fontSize: 'var(--fs-small)',
                    lineHeight: 'var(--lh-body)',
                  }}
                >
                  {parcel.historyDateAndMeta}
                </p>
              </button>
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        onClick={onBackToDetail}
        className="md3-btn-elevated inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center rounded-[14px] border border-[var(--md-sys-color-primary)] bg-[var(--md-sys-color-primary)] px-5 py-3.5 text-center text-[var(--md-sys-color-on-primary)] transition-all hover:bg-[var(--md-sys-color-primary-hover)] active:scale-[0.985] active:bg-[var(--md-sys-color-primary-active)]"
        style={{
          fontFamily: 'var(--app-font-semibold)',
          fontWeight: 600,
          fontSize: 'var(--fs-body)',
          lineHeight: 1.25,
        }}
      >
        <span className="break-words">Späť</span>
      </button>
    </div>
  );
}
