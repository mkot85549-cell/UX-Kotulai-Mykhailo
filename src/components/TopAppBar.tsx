import type { TextScale } from '../data/parcels';

const assetPathPrefix = '/assets';
const imgArrowLeft = `${assetPathPrefix}/c249f851eb10cd0c.svg`;
const imgClock = `${assetPathPrefix}/0edcbd25fe3af208.svg`;

interface TopAppBarProps {
  title: string;
  showBack?: boolean;
  backLabel?: string;
  onBack?: () => void;
  showHistory?: boolean;
  onOpenHistory?: () => void;
  textScale: TextScale;
  isTextScaleOpen: boolean;
  onOpenTextScale: () => void;
}

export default function TopAppBar({
  title,
  showBack = false,
  backLabel = 'Späť',
  onBack,
  showHistory = false,
  onOpenHistory,
  textScale,
  isTextScaleOpen,
  onOpenTextScale,
}: TopAppBarProps) {
  const isScaled = textScale !== 100;

  return (
    <header
      className="sticky top-0 z-30 w-full border-b border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-bright)]/95 backdrop-blur-sm sm:rounded-t-[28px]"
      style={{
        paddingTop: 'env(safe-area-inset-top)',
      }}
    >
      <div className="flex min-h-[60px] w-full flex-wrap items-center justify-between gap-2 px-3 py-1.5 sm:px-5">
        <div className="flex min-w-0 items-center gap-0.5">
          {showBack && onBack && (
            <button
              type="button"
              onClick={onBack}
              aria-label={backLabel}
              className="-ml-1 inline-flex min-h-[48px] min-w-[48px] shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--md-sys-color-on-surface)] transition-colors hover:bg-[var(--md-sys-color-surface-container)] active:bg-[var(--md-sys-color-surface-container-high)]"
            >
              <img
                src={imgArrowLeft}
                alt=""
                aria-hidden="true"
                width={20}
                height={20}
                className="block shrink-0"
              />
            </button>
          )}
          <span
            className={`type-appbar min-w-0 break-words text-[var(--md-sys-color-on-surface)] ${
              showBack ? '' : 'pl-1'
            }`}
          >
            {title}
          </span>
        </div>

        <nav
          aria-label="Ovládanie zobrazenia a história"
          className="flex flex-wrap items-center gap-1"
        >
          <button
            type="button"
            aria-haspopup="dialog"
            aria-expanded={isTextScaleOpen}
            aria-label={`Veľkosť písma: ${textScale} %. Otvoriť výber veľkosti písma.`}
            onClick={onOpenTextScale}
            className={`inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-1.5 rounded-full border border-solid px-3 py-1.5 text-left transition-all active:scale-[0.97] ${
              isScaled
                ? 'border-[var(--md-sys-color-primary)] bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] hover:bg-[var(--md-sys-color-primary-hover)]'
                : 'border-[var(--md-sys-color-outline)] bg-[var(--md-sys-color-surface-container)] text-[var(--md-sys-color-on-surface)] hover:bg-[var(--md-sys-color-surface-container-high)]'
            }`}
            style={{
              fontFamily: 'var(--app-font-semibold)',
              fontWeight: 600,
              fontSize: textScale >= 175 ? '1.0625rem' : '0.8125rem',
              lineHeight: 1.2,
            }}
          >
            <span
              aria-hidden="true"
              className={`inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1 text-xs ${
                isScaled
                  ? 'bg-white/20 text-white'
                  : 'bg-[var(--md-sys-color-surface-bright)] text-[var(--md-sys-color-on-surface)]'
              }`}
            >
              Aa
            </span>
            <span className="whitespace-nowrap">{textScale} %</span>
          </button>

          {showHistory && onOpenHistory && (
            <button
              type="button"
              onClick={onOpenHistory}
              aria-label="Zobraziť históriu zásielok"
              className="inline-flex min-h-[48px] min-w-[48px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-transparent text-[var(--md-sys-color-on-surface)] transition-colors hover:bg-[var(--md-sys-color-surface-container)] active:bg-[var(--md-sys-color-surface-container-high)]"
            >
              <img
                src={imgClock}
                alt=""
                aria-hidden="true"
                width={20}
                height={20}
                className="block shrink-0"
              />
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
