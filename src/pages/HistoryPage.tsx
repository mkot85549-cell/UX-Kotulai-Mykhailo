import type { RefObject } from 'react';
import ActionButton from '../components/ActionButton';
import StatusBadge from '../components/StatusBadge';
import type { ParcelRecord, TextScale } from '../data/parcels';

interface HistoryPageProps {
  parcels: ParcelRecord[];
  activeParcelId: string;
  textScale: TextScale;
  onSelectParcel: (parcel: ParcelRecord) => void;
  onBackToDetail: () => void;
  headingRef: RefObject<HTMLHeadingElement | null>;
}

export default function HistoryPage({
  parcels,
  activeParcelId,
  textScale,
  onSelectParcel,
  onBackToDetail,
  headingRef,
}: HistoryPageProps) {
  return (
    <div className="app-screen-enter orientation-page-container flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="type-headline w-full break-words tracking-[-0.02em] text-[var(--md-sys-color-on-surface)]"
        >
          História zásielok
        </h1>
        <p className="type-body w-full break-words text-[var(--md-sys-color-on-surface-variant)]">
          Stav každej zásielky je vyjadrený slovom aj ikonou.
        </p>
      </div>

      <ul
        aria-label="Zoznam sledovaných zásielok"
        className={`grid w-full list-none grid-cols-1 gap-3 p-0 ${
          textScale <= 150 ? 'sm:grid-cols-2' : ''
        }`}
      >
        {parcels.map((parcel) => {
          const isCurrent = parcel.id === activeParcelId;
          return (
            <li key={parcel.id} className="w-full">
              <button
                type="button"
                onClick={() => onSelectParcel(parcel)}
                aria-current={isCurrent ? 'true' : undefined}
                aria-label={`Zásielka ${parcel.trackingNumber}, stav ${parcel.statusLabel}, ${parcel.historyDateAndMeta}. Otvoriť detail zásielky.`}
                className={`group flex min-h-[88px] w-full cursor-pointer flex-col items-start justify-between gap-2 rounded-[20px] border-2 border-solid bg-[var(--md-sys-color-surface-bright)] p-4 text-left transition-all hover:bg-[var(--md-sys-color-surface-container)] active:scale-[0.985] active:bg-[var(--md-sys-color-surface-container-high)] ${
                  isCurrent
                    ? 'md3-card-focus border-[var(--md-sys-color-primary)]'
                    : 'border-[var(--md-sys-color-outline)] hover:border-[var(--md-sys-color-primary)]'
                }`}
              >
                <div className="flex w-full flex-wrap items-center justify-between gap-2">
                  <span className="type-body-semibold break-words text-[var(--md-sys-color-on-surface)]">
                    {parcel.trackingNumber}
                  </span>
                  <StatusBadge
                    status={parcel.status}
                    label={parcel.statusLabel}
                    isLargeText={textScale >= 150}
                  />
                </div>

                <p className="type-small w-full break-words text-[var(--md-sys-color-on-surface-variant)]">
                  {parcel.historyDateAndMeta}
                </p>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="w-full sm:max-w-[260px]">
        <ActionButton variant="primary" onClick={onBackToDetail}>
          Späť
        </ActionButton>
      </div>
    </div>
  );
}
