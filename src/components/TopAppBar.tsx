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
  isLargeText: boolean;
  onToggleLargeText: () => void;
}

export default function TopAppBar({
  title,
  showBack = false,
  backLabel = 'Späť',
  onBack,
  showHistory = false,
  onOpenHistory,
  isLargeText,
  onToggleLargeText,
}: TopAppBarProps) {
  return (
    <header
      className="sticky top-0 z-30 w-full border-b border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-bright)]/95 backdrop-blur-sm sm:rounded-t-[28px]"
      style={{
        paddingTop: 'env(safe-area-inset-top)',
      }}
    >
      <div className="flex min-h-[60px] w-full flex-wrap items-center justify-between gap-1.5 px-3 py-1.5">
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
            className={`min-w-0 break-words text-[var(--md-sys-color-on-surface)] ${
              showBack ? '' : 'pl-1'
            }`}
            style={{
              fontFamily: 'var(--app-font-semibold)',
              fontWeight: 600,
              fontSize: 'var(--fs-appbar)',
              lineHeight: 1.2,
            }}
          >
            {title}
          </span>
        </div>

        <nav
          aria-label="Ovládanie zobrazenia a navigácia"
          className="flex flex-wrap items-center gap-1"
        >
          <button
            type="button"
            role="switch"
            aria-checked={isLargeText}
            aria-label={
              isLargeText
                ? 'Písmo 200 % je zapnuté. Kliknutím prepnete na štandardnú veľkosť 100 %.'
                : 'Zväčšiť písmo na 200 %'
            }
            onClick={onToggleLargeText}
            className={`inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-1.5 rounded-full border border-solid px-3 py-1.5 text-left transition-all active:scale-[0.97] ${
              isLargeText
                ? 'border-[var(--md-sys-color-primary)] bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] hover:bg-[var(--md-sys-color-primary-hover)]'
                : 'border-[var(--md-sys-color-outline)] bg-[var(--md-sys-color-surface-container)] text-[var(--md-sys-color-on-surface)] hover:bg-[var(--md-sys-color-surface-container-high)]'
            }`}
            style={{
              fontFamily: 'var(--app-font-semibold)',
              fontWeight: 600,
              fontSize: isLargeText ? '1.0625rem' : '0.8125rem',
              lineHeight: 1.2,
            }}
          >
            <span
              aria-hidden="true"
              className={`inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1 text-xs ${
                isLargeText
                  ? 'bg-white/20 text-white'
                  : 'bg-[var(--md-sys-color-surface-bright)] text-[var(--md-sys-color-on-surface)]'
              }`}
            >
              Aa
            </span>
            <span className="whitespace-normal">
              {isLargeText ? '200 % ✓' : '200 %'}
            </span>
          </button>

          {showHistory && onOpenHistory && (
            <button
              type="button"
              onClick={onOpenHistory}
              aria-label="Zobraziť históriu zásielok"
              title="História zásielok"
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
