import type { ParcelStatus } from '../data/parcels';

const assetPathPrefix = '/assets';

const STATUS_CONFIG: Record<
  ParcelStatus,
  {
    icon: string;
    bg: string;
    border: string;
    text: string;
  }
> = {
  in_transit: {
    icon: `${assetPathPrefix}/0cd33826ddb055a5.svg`,
    bg: 'bg-[var(--md-sys-color-success-container)]',
    border: 'border-[var(--md-sys-color-success-border)]',
    text: 'text-[var(--md-sys-color-on-success-container)]',
  },
  picked_up: {
    icon: `${assetPathPrefix}/02f9e93a53b0aecc.svg`,
    bg: 'bg-[var(--md-sys-color-neutral-badge-bg)]',
    border: 'border-[var(--md-sys-color-neutral-badge-border)]',
    text: 'text-[var(--md-sys-color-neutral-badge-text)]',
  },
  ready_for_pickup: {
    icon: `${assetPathPrefix}/e7c0325eabe673bc.svg`,
    bg: 'bg-[var(--md-sys-color-warning-container)]',
    border: 'border-[var(--md-sys-color-warning-border)]',
    text: 'text-[var(--md-sys-color-on-warning-container)]',
  },
};

interface StatusBadgeProps {
  status: ParcelStatus;
  label: string;
  isLargeText?: boolean;
}

export default function StatusBadge({
  status,
  label,
  isLargeText = false,
}: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];

  return (
    <span
      className={`inline-flex max-w-full items-center gap-1.5 rounded-full border border-solid px-3 py-1.5 transition-colors ${config.bg} ${config.border} ${config.text} ${
        isLargeText ? 'flex-wrap px-4 py-2' : ''
      }`}
      style={{
        fontFamily: 'var(--app-font-semibold)',
        fontWeight: 600,
        fontSize: 'var(--fs-badge)',
        lineHeight: 1.2,
      }}
    >
      <img
        src={config.icon}
        alt=""
        aria-hidden="true"
        width={16}
        height={16}
        className="block shrink-0"
      />
      <span className="break-words">{label}</span>
    </span>
  );
}
