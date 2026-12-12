export type ScreenId =
  | 'home'
  | 'detail'
  | 'history'
  | 'error-connection'
  | 'error-invalid';

export type ParcelStatus = 'in_transit' | 'picked_up' | 'ready_for_pickup';

export type TextScale = 100 | 125 | 150 | 175 | 200;

export interface TextScaleOption {
  scale: TextScale;
  label: string;
}

export const TEXT_SCALE_OPTIONS: TextScaleOption[] = [
  { scale: 100, label: 'Štandardná (100 %)' },
  { scale: 125, label: 'Mierne zväčšená (125 %)' },
  { scale: 150, label: 'Veľká (150 %)' },
  { scale: 175, label: 'Veľmi veľká (175 %)' },
  { scale: 200, label: 'Maximálna · PP02 (200 %)' },
];

export interface ParcelRecord {
  id: string;
  trackingNumber: string;
  status: ParcelStatus;
  statusLabel: string;
  historyDateAndMeta: string;
  headline: string;
  nextStep: string;
  nextStepCompact200?: string;
  deliveryLocation: string;
}

export const SAMPLE_TRACKING_NUMBER = 'Z 3209367876';
export const SAMPLE_INVALID_NUMBER = '123-XYZ';

export const PARCELS: ParcelRecord[] = [
  {
    id: 'Z3209367876',
    trackingNumber: 'Z 3209367876',
    status: 'in_transit',
    statusLabel: 'Na ceste ✓',
    historyDateAndMeta: 'Dnes, 14:20 · Kuriér na ceste',
    headline: 'Vaša zásielka je na ceste.',
    nextStep:
      'Ďalší krok: Kuriér doručí zásielku dnes medzi 14:00 – 16:00. Pred doručením vám pošle SMS.',
    deliveryLocation: 'Výdajné miesto – Hlavná 12, Košice',
  },
  {
    id: 'Z9300024662',
    trackingNumber: 'Z 9300024662',
    status: 'picked_up',
    statusLabel: 'Vyzdvihnutá ✓',
    historyDateAndMeta: '04. 03. 2026 · Výdajné miesto Košice',
    headline: 'Vaša zásielka bola vyzdvihnutá.',
    nextStep:
      'Ďalší krok: Nie je potrebná žiadna ďalšia akcia. Zásielka bola vyzdvihnutá dňa 04. 03. 2026.',
    deliveryLocation: 'Výdajné miesto – Hlavná 12, Košice',
  },
  {
    id: 'Z4812093411',
    trackingNumber: 'Z 4812093411',
    status: 'ready_for_pickup',
    statusLabel: 'Čaká na vyzdvihnutie ✓',
    historyDateAndMeta: 'Včera · Z-BOX Hlavná 12',
    headline: 'Vaša zásielka čaká na vyzdvihnutie.',
    nextStep:
      'Ďalší krok: Vyzdvihnite si zásielku v Z-BOXe pomocou kódu z SMS. Zásielka je uložená do zajtra.',
    deliveryLocation: 'Z-BOX – Hlavná 12, Košice',
  },
];

/**
 * Validates tracking code format strictly: letter Z + 10 digits (11 non-space characters).
 */
export function normalizeTrackingCode(raw: string): string {
  return raw.replace(/\s+/g, '').toUpperCase();
}

export function isValidTrackingNumber(raw: string): boolean {
  const normalized = normalizeTrackingCode(raw);
  return /^Z\d{10}$/.test(normalized);
}

export function formatTrackingNumber(raw: string): string {
  const normalized = normalizeTrackingCode(raw);
  if (/^Z\d{10}$/.test(normalized)) {
    return `Z ${normalized.slice(1)}`;
  }
  return raw.trim();
}

export function findOrCreateParcel(raw: string): ParcelRecord {
  const normalized = normalizeTrackingCode(raw);
  const existing = PARCELS.find((p) => p.id === normalized);
  if (existing) {
    return existing;
  }
  return {
    id: normalized,
    trackingNumber: formatTrackingNumber(normalized),
    status: 'in_transit',
    statusLabel: 'Na ceste ✓',
    historyDateAndMeta: 'Dnes · Kuriér na ceste',
    headline: 'Vaša zásielka je na ceste.',
    nextStep:
      'Ďalší krok: Kuriér doručí zásielku dnes medzi 14:00 – 16:00. Pred doručením vám pošle SMS.',
    deliveryLocation: 'Výdajné miesto – Hlavná 12, Košice',
  };
}
