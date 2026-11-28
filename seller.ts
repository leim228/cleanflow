// Конфигурация продавца: тариф, валюта, коэффициенты и способы оплаты.
// Всё кодируется в ссылку, поэтому покупателю не нужен бэкенд, чтобы увидеть
// расценки продавца.

export type PaymentMethodId = 'sbp' | 'cash';

/** Когда продавец хочет получать деньги. */
export type PayTiming = 'now' | 'meet' | 'any';

/** Как продавец берёт деньги: за время или за сделку (фикс за объект/уборку). */
export type DealMode = 'time' | 'fixed' | 'both';

export type SellerConfig = {
  v: 1;
  brand: string;
  contact: string;
  rate: number;
  currency: string;
  dirt: { light: number; medium: number; heavy: number };
  payments: PaymentMethodId[];
  /** Когда продавец хочет получать оплату: сразу, при встрече или как удобно покупателю. */
  payTiming?: PayTiming;
  /** Режим сделки: по времени, сдельно (фикс) или оба на выбор покупателя. */
  dealMode?: DealMode;
  /** Фикс за генеральную/послестройную уборку (сдельный режим). */
  fixedGeneral?: number;
  /** Фикс за регулярную/поддерживающую уборку (сдельный режим). */
  fixedRegular?: number;
  note?: string;
  /** Его собственная скорость уборки, м²/час: полы и поверхности. */
  speed?: { floor: number; surface: number };
  /** Телефон для перевода и банк получателя — покупатель платит при встрече. */
  payPhone?: string;
  payBank?: string;
};

export type WorkSpeed = { floor: number; surface: number };

export const DEFAULT_SPEED: WorkSpeed = { floor: 45, surface: 33 };

export type PaymentMethod = {
  id: PaymentMethodId;
  name: string;
  note: string;
};

export const PAYMENTS: PaymentMethod[] = [
  { id: 'sbp', name: 'СБП по QR-коду', note: 'перевод по номеру телефона' },
  { id: 'cash', name: 'Наличные', note: 'оплата после уборки' },
];

export const PAY_TIMINGS: { id: PayTiming; name: string; note: string }[] = [
  { id: 'now', name: 'Сразу, по СБП', note: 'перевод + скриншот до уборки' },
  { id: 'meet', name: 'При встрече', note: 'наличные или СБП после уборки' },
  { id: 'any', name: 'Как удобно покупателю', note: 'покупатель сам выберет' },
];

export const DEAL_MODES: { id: DealMode; name: string; note: string }[] = [
  { id: 'time', name: 'По времени', note: 'ставка в час × время работы' },
  { id: 'fixed', name: 'Сдельная', note: 'фикс за уборку, без часов' },
  { id: 'both', name: 'Оба варианта', note: 'покупатель выбирает способ' },
];

export const DEFAULT_SELLER: SellerConfig = {
  v: 1,
  brand: 'CleanFlow',
  contact: '+7 900 000-00-00',
  rate: 900,
  currency: '₽',
  dirt: { light: 1, medium: 1.25, heavy: 1.6 },
  payments: ['sbp', 'cash'],
  payTiming: 'any',
  dealMode: 'both',
  fixedGeneral: 4900,
  fixedRegular: 2900,
  note: 'Выезд в день заказа, уборка после оплаты.',
  speed: { ...DEFAULT_SPEED },
  payPhone: '+7 900 000-00-00',
  payBank: 'Т-Банк',
};

export function paymentById(id: PaymentMethodId): PaymentMethod | undefined {
  return PAYMENTS.find((p) => p.id === id);
}

/** Сериализация конфигурации в URL-safe base64 (без зависимостей). */
export function encodeConfig(cfg: SellerConfig): string {
  const json = JSON.stringify(cfg);
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/** Разбор конфигурации из ссылки. Возвращает null, если данные повреждены. */
export function decodeConfig(raw: string): SellerConfig | null {
  try {
    const b64 = raw.replace(/-/g, '+').replace(/_/g, '/');
    const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
    const bin = atob(padded);
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    const parsed = JSON.parse(new TextDecoder().decode(bytes)) as SellerConfig;
    if (!parsed || parsed.v !== 1) return null;
    if (!Array.isArray(parsed.payments)) return null;
    if (typeof parsed.rate !== 'number' || !isFinite(parsed.rate)) return null;
    if (!parsed.dirt || typeof parsed.dirt !== 'object') return null;
    return {
      v: 1,
      brand: String(parsed.brand || 'CleanFlow'),
      contact: String(parsed.contact || ''),
      rate: Math.max(0, parsed.rate),
      currency: String(parsed.currency || '₽'),
      dirt: {
        light: Number(parsed.dirt.light) || 1,
        medium: Number(parsed.dirt.medium) || 1.25,
        heavy: Number(parsed.dirt.heavy) || 1.6,
      },
      payments: parsed.payments.filter((p): p is PaymentMethodId =>
        PAYMENTS.some((x) => x.id === p)
      ),
      payTiming: PAY_TIMINGS.some((t) => t.id === parsed.payTiming)
        ? parsed.payTiming
        : 'any',
      dealMode: DEAL_MODES.some((m) => m.id === parsed.dealMode)
        ? parsed.dealMode
        : 'both',
      fixedGeneral: Math.max(0, Number(parsed.fixedGeneral) || 0),
      fixedRegular: Math.max(0, Number(parsed.fixedRegular) || 0),
      note: parsed.note ? String(parsed.note) : undefined,
      speed: {
        floor: Math.max(1, Number(parsed.speed?.floor) || DEFAULT_SPEED.floor),
        surface: Math.max(1, Number(parsed.speed?.surface) || DEFAULT_SPEED.surface),
      },
      payPhone: parsed.payPhone ? String(parsed.payPhone) : undefined,
      payBank: parsed.payBank ? String(parsed.payBank) : undefined,
    };
  } catch {
    return null;
  }
}

/** Ссылка для покупателя с зашитой конфигурацией продавца. */
export function buildBuyerLink(cfg: SellerConfig): string {
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}#s=${encodeConfig(cfg)}`;
}
