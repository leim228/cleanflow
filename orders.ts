// Заказы между покупателем и продавцом.
// Основной режим — сервер (/api/orders): заявка покупателя видна в кабинете
// продавца на любом устройстве. Если сервера нет (статичный хостинг, офлайн),
// автоматически переходим на localStorage и синхронизацию между вкладками.

import type { PaymentMethodId, PayTiming, DealMode } from './seller';

export type OrderStatus =
  | 'requested'     // покупатель отправил запрос, ждёт ответа продавца
  | 'offers'        // продавец предложил свои условия: время, цену, дату
  | 'confirmed'     // покупатель выбрал способ оплаты — заказ принят
  | 'awaiting-proof'// ждём скриншот перевода от покупателя
  | 'paid'          // оплачено (продавец подтвердил перевод)
  | 'declined'      // продавец отказал
  | 'cancelled';    // покупатель отменил заявку

export type Order = {
  id: string;
  createdAt: number;
  brand: string;
  contact: string;
  clientName: string;
  clientPhone: string;
  address: string;
  date: string;   // YYYY-MM-DD
  slot: string;   // например "10:00–12:00"
  comment?: string;
  price: number;
  currency: string;
  minutes: number;
  summary: { label: string; min: number; lines?: { label: string; min: number }[] }[];
  payments: PaymentMethodId[];
  /** Настройка продавца «когда получать деньги» (снапшот на момент заявки). */
  payWhen?: PayTiming;
  /** Сделка: 'time' — оплата по времени, 'fixed' — фикс за уборку. */
  deal?: DealMode;
  /** Фикс продавца на момент заявки (для сдельной сделки). */
  fixedPrice?: number;
  method?: PaymentMethodId;
  /** Телефон и банк получателя, на которые переводить. */
  payPhone?: string;
  payBank?: string;
  status: OrderStatus;
  /** Что продавец поменял в заявке (заполняется при статусе offers). */
  offer?: {
    minutes: number;
    price: number;
    date: string;
    slot: string;
    note?: string;
  };
  /** Подтверждение перевода: скриншот (data URL) и когда прислали. */
  proof?: {
    image?: string;
    sentAt: number;
    note?: string;
    /** Продавец уже проверил: 'ok' | 'retry' */
    verdict?: 'ok' | 'retry';
    verdictNote?: string;
  };
  cancelledAt?: number;
};

const KEY = 'cf:orders:v1';
const EVENT = 'cf:orders';
const API = '/api/orders';
const POLL_MS = 4000;

/** 'api' — сервер доступен; 'local' — фолбэк на localStorage. */
export type OrdersMode = 'api' | 'local';
let mode: OrdersMode = 'api';
let apiChecked = false;
let cache: Order[] = [];
let lastJson = '';
const subs = new Set<() => void>();

async function checkApi(): Promise<void> {
  if (apiChecked) return;
  apiChecked = true;
  try {
    const r = await fetch('/api/health', { cache: 'no-store' });
    const j = (await r.json().catch(() => null)) as { ok?: boolean } | null;
    if (!r.ok || j?.ok !== true) mode = 'local';
  } catch {
    mode = 'local';
  }
}

function emit() {
  subs.forEach((cb) => {
    try {
      cb();
    } catch {
      /* подписчик не должен ломать остальных */
    }
  });
}

function setCache(list: Order[]) {
  cache = list;
  const json = JSON.stringify(list);
  if (json !== lastJson) {
    lastJson = json;
    emit();
  }
}

async function refresh(): Promise<void> {
  await checkApi();
  if (mode === 'local') {
    setCache(readLocal());
    return;
  }
  try {
    const r = await fetch(`${API}?t=${Date.now()}`, { cache: 'no-store' });
    if (!r.ok) throw new Error(String(r.status));
    const list = (await r.json()) as Order[];
    setCache(Array.isArray(list) ? list.filter((o) => o && typeof o.id === 'string') : []);
  } catch {
    // Сервер пропал — переключаемся на локальный режим.
    mode = 'local';
    setCache(readLocal());
  }
}

function readLocal(): Order[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Order[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((o) => o && typeof o.id === 'string');
  } catch {
    return [];
  }
}

function saveLocal(orders: Order[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(orders));
  } catch {
    /* quota — молча игнорируем в прототипе */
  }
  setCache(orders);
}

/** Получить заказы синхронно (кэш; обновляется refresh/подпиской). */
export function loadOrders(): Order[] {
  return cache;
}

/** Актуализировать список (с сервера или из localStorage) и уведомить подписчиков. */
export async function syncOrders(): Promise<void> {
  await refresh();
}

export function ordersMode(): OrdersMode {
  return mode;
}

export function newOrderId(): string {
  const d = new Date();
  const yy = String(d.getFullYear()).slice(2);
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const rnd = Math.floor(1000 + Math.random() * 9000);
  return `CF-${yy}${mm}${dd}-${rnd}`;
}

export async function createOrder(
  o: Omit<Order, 'id' | 'createdAt' | 'status'> & { id?: string },
): Promise<Order> {
  const order: Order = {
    ...o,
    id: o.id ?? newOrderId(),
    createdAt: Date.now(),
    status: 'requested',
  };
  await checkApi();
  if (mode === 'api') {
    try {
      const r = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(order),
      });
      if (r.ok) {
        const saved = (await r.json()) as Order;
        cache = [saved, ...cache.filter((x) => x.id !== saved.id)];
        lastJson = JSON.stringify(cache);
        emit();
        return saved;
      }
    } catch {
      /* сервер пропал — уходим в локальный режим */
    }
    mode = 'local';
  }
  const all = readLocal();
  all.unshift(order);
  saveLocal(all);
  return order;
}

export function getOrder(id: string): Order | undefined {
  return cache.find((o) => o.id === id);
}

export async function updateOrder(id: string, p: Partial<Order>): Promise<Order | undefined> {
  await checkApi();
  if (mode === 'api') {
    try {
      const r = await fetch(`${API}/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(p),
      });
      if (r.ok) {
        const saved = (await r.json()) as Order;
        cache = cache.map((x) => (x.id === id ? saved : x));
        lastJson = JSON.stringify(cache);
        emit();
        return saved;
      }
    } catch {
      /* сервер пропал — уходим в локальный режим */
    }
    // Не отдаём локальный фолбэк, если заказ точно лежит на сервере.
    if (cache.some((x) => x.id === id)) return undefined;
    mode = 'local';
  }
  const all = readLocal();
  const idx = all.findIndex((o) => o.id === id);
  if (idx < 0) return undefined;
  all[idx] = { ...all[idx], ...p };
  saveLocal(all);
  return all[idx];
}

let pollTimer: number | null = null;

function ensurePolling() {
  if (pollTimer !== null) return;
  pollTimer = window.setInterval(() => {
    void refresh();
  }, POLL_MS);
}

export function subscribeOrders(cb: () => void): () => void {
  subs.add(cb);
  void refresh();
  ensurePolling();
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) void refresh();
  };
  const onPage = () => {
    if (document.visibilityState === 'visible') void refresh();
  };
  window.addEventListener('storage', onStorage);
  window.addEventListener(EVENT, cb);
  document.addEventListener('visibilitychange', onPage);
  return () => {
    subs.delete(cb);
    if (subs.size === 0 && pollTimer !== null) {
      window.clearInterval(pollTimer);
      pollTimer = null;
    }
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(EVENT, cb);
    document.removeEventListener('visibilitychange', onPage);
  };
}
