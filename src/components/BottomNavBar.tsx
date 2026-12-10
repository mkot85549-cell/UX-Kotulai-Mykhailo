import type { ScreenId } from '../data/parcels';

const assetPathPrefix = '/assets';
const imgSearch = `${assetPathPrefix}/0bafe02ee5ff2329.svg`;
const imgClock = `${assetPathPrefix}/0edcbd25fe3af208.svg`;

interface BottomNavBarProps {
  currentScreen: ScreenId;
  isLargeText: boolean;
  onGoHome: () => void;
  onGoHistory: () => void;
}

export default function BottomNavBar({
  currentScreen,
  isLargeText,
  onGoHome,
  onGoHistory,
}: BottomNavBarProps) {
  const isHomeActive = currentScreen === 'home';
  const isHistoryActive = currentScreen === 'history';

  return (
    <nav
      aria-label="Hlavná mobilná navigácia"
      className={`z-20 mt-auto w-full border-t border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-bright)]/95 backdrop-blur-sm sm:rounded-b-[28px] ${
        isLargeText ? 'static' : 'sticky bottom-0'
      }`}
      style={{
        paddingBottom: 'max(8px, env(safe-area-inset-bottom))',
      }}
    >
      <div className="grid w-full grid-cols-2 px-2 pt-2">
        <button
          type="button"
          onClick={onGoHome}
          aria-current={isHomeActive ? 'page' : undefined}
          className="group flex min-h-[56px] w-full cursor-pointer flex-col items-center justify-center gap-1 rounded-[16px] px-2 py-1 text-center transition-colors active:scale-[0.98]"
        >
          <span
            className={`inline-flex h-8 w-16 items-center justify-center rounded-full transition-colors ${
              isHomeActive
                ? 'bg-[var(--md-sys-color-secondary-container)]'
                : 'group-hover:bg-[var(--md-sys-color-surface-container)]'
            }`}
            aria-hidden="true"
          >
            <img
              src={imgSearch}
              alt=""
              width={28}
              height={28}
              className="block shrink-0 scale-[0.75]"
            />
          </span>
          <span
            className={`break-words ${
              isHomeActive
                ? 'text-[var(--md-sys-color-on-surface)]'
                : 'text-[var(--md-sys-color-on-surface-variant)]'
            }`}
            style={{
              fontFamily: isHomeActive
                ? 'var(--app-font-semibold)'
                : 'var(--app-font-regular)',
              fontWeight: isHomeActive ? 600 : 400,
              fontSize: isLargeText ? '1.125rem' : '0.8125rem',
              lineHeight: 1.2,
            }}
          >
            Domov
          </span>
        </button>

        <button
          type="button"
          onClick={onGoHistory}
          aria-current={isHistoryActive ? 'page' : undefined}
          className="group flex min-h-[56px] w-full cursor-pointer flex-col items-center justify-center gap-1 rounded-[16px] px-2 py-1 text-center transition-colors active:scale-[0.98]"
        >
          <span
            className={`inline-flex h-8 w-16 items-center justify-center rounded-full transition-colors ${
              isHistoryActive
                ? 'bg-[var(--md-sys-color-secondary-container)]'
                : 'group-hover:bg-[var(--md-sys-color-surface-container)]'
            }`}
            aria-hidden="true"
          >
            <img
              src={imgClock}
              alt=""
              width={20}
              height={20}
              className="block shrink-0"
            />
          </span>
          <span
            className={`break-words ${
              isHistoryActive
                ? 'text-[var(--md-sys-color-on-surface)]'
                : 'text-[var(--md-sys-color-on-surface-variant)]'
            }`}
            style={{
              fontFamily: isHistoryActive
                ? 'var(--app-font-semibold)'
                : 'var(--app-font-regular)',
              fontWeight: isHistoryActive ? 600 : 400,
              fontSize: isLargeText ? '1.125rem' : '0.8125rem',
              lineHeight: 1.2,
            }}
          >
            História
          </span>
        </button>
      </div>
    </nav>
  );
}
