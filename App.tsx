import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  Sparkles, Check, ArrowRight, ArrowLeft, Minus, Plus, Ruler, Clock,
  ChevronDown, Flame, Table, Armchair, Refrigerator, Droplets, Brush,
  Bath, ShowerHead, Frame, Grid3x3, Shirt, BedDouble, DoorClosed, Archive,
  Tv, AppWindow, Library, Monitor, GlassWater, Coffee, Box, CookingPot,
  Briefcase, Sofa, FileDown, Info, Home, CreditCard, Store, Banknote,
  Wind, SprayCan, UtensilsCrossed, Trash2, ListChecks, X,
  MapPin, CalendarDays, User, Camera, Upload, AlertCircle, QrCode,
} from 'lucide-react';
import {
  ROOMS, DIRT, itemsFor, itemMinutesAtSpeed, floorMinutes, surfaceOf, fmtMin, plural, taskOf,
  type CatalogItem, type ItemState, type RoomState, type Preset,
} from './data';
import { WORKS, makeCustomWork, type WorkDef, type WorkState } from './works';
import Checkout from './Checkout';
import BubbleTransition from './BubbleTransition';
import Work3D, { hasWork3D } from './Work3D';
import Hero3D from './Hero3D';

// Фото интерьеров для раздела «По комнатам» (unsplash-подобные, MIT).
const ROOM_PHOTO: Record<string, string> = {
  kitchen: 'img/kitchen.jpg',
  bath: 'img/bath.jpg',
  bed: 'img/bed.jpg',
  sofa: 'img/sofa.jpg',
  office: 'img/office.jpg',
};
import type { SellerConfig } from './seller';
import { DEFAULT_SELLER, DEFAULT_SPEED, type PaymentMethodId } from './seller';
import {
  createOrder, updateOrder, subscribeOrders, syncOrders, getOrder, type Order,
} from './orders';
import './styles.css';

const ICONS: Record<string, LucideIcon> = {
  flame: Flame, table: Table, chair: Armchair, fridge: Refrigerator, sink: Droplets,
  brush: Brush, basin: Droplets, toilet: Droplets, bath: Bath, shower: ShowerHead,
  mirror: Frame, tile: Grid3x3, textile: Shirt, bed: BedDouble, wardrobe: DoorClosed,
  nightstand: Archive, dresser: Archive, rug: Grid3x3, sofa: Sofa, armchair: Armchair,
  coffee: Coffee, tv: Tv, shelf: Library, window: AppWindow, desk: Table,
  officeChair: Armchair, tech: Monitor, cooler: GlassWater, box: Box,
  dust: Wind, floor: SprayCan, dishes: UtensilsCrossed, trash: Trash2, custom: Sparkles,
};

const ROOM_ICONS: Record<string, LucideIcon> = {
  kitchen: CookingPot, bath: Bath, bed: BedDouble, sofa: Sofa, office: Briefcase,
};

type Mode = 'rooms' | 'works';

const SLOTS = ['08:00–10:00', '10:00–12:00', '12:00–14:00', '14:00–16:00', '16:00–18:00', '18:00–20:00'];

function todayISO(offset = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

function fmtDateRu(iso: string): string {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', weekday: 'short' });
}

function formatDims(d: [number, number, number]): string {
  return d.map((v) => Math.round(v * 100)).join(' × ') + ' см';
}

function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(value);
  const prev = useRef(value);
  useEffect(() => {
    const from = prev.current;
    const to = value;
    if (from === to) return;
    const start = performance.now();
    const dur = 450;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(from + (to - from) * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
      else prev.current = to;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <>{Math.round(display).toLocaleString('ru-RU')}</>;
}

function CustomForm({ onAdd }: { onAdd: (name: string, dims: [number, number, number]) => void }) {
  const [name, setName] = useState('');
  const [w, setW] = useState('100');
  const [h, setH] = useState('80');
  const [d, setD] = useState('50');
  const valid = name.trim().length > 0 && Number(w) > 0 && Number(h) > 0 && Number(d) > 0;
  return (
    <div className="custom-form">
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Название объекта" data-testid="custom-name" />
      <div className="dims-fields">
        <label className="field"><span>Ш, см</span><input type="number" value={w} onChange={(e) => setW(e.target.value)} /></label>
        <label className="field"><span>В, см</span><input type="number" value={h} onChange={(e) => setH(e.target.value)} /></label>
        <label className="field"><span>Г, см</span><input type="number" value={d} onChange={(e) => setD(e.target.value)} /></label>
      </div>
      <button
        className="btn btn-primary"
        disabled={!valid}
        onClick={() => {
          if (!valid) return;
          onAdd(name.trim(), [Number(w) / 100, Number(h) / 100, Number(d) / 100]);
          setName('');
          setW('100');
          setH('80');
          setD('50');
        }}
      >
        Добавить
      </button>
    </div>
  );
}

function CustomRoomForm({ onAdd }: { onAdd: (name: string, area: number) => void }) {
  const [name, setName] = useState('');
  const [area, setArea] = useState('12');
  const valid = name.trim().length > 0 && Number(area) > 0;
  return (
    <div className="custom-form">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Название комнаты"
        data-testid="custom-room-name"
      />
      <div className="dims-fields single">
        <label className="field">
          <span>Площадь, м²</span>
          <input
            type="number"
            min={1}
            max={500}
            value={area}
            onChange={(e) => setArea(e.target.value)}
            data-testid="custom-room-area"
          />
        </label>
      </div>
      <button
        className="btn btn-primary"
        disabled={!valid}
        onClick={() => {
          if (!valid) return;
          onAdd(name.trim(), Math.max(1, Math.min(500, Number(area) || 1)));
          setName('');
          setArea('12');
        }}
        data-testid="custom-room-add"
      >
        Добавить комнату
      </button>
    </div>
  );
}

function CustomWorkForm({ onAdd }: { onAdd: (name: string, minutes: number) => void }) {
  const [name, setName] = useState('');
  const [minutes, setMinutes] = useState('15');
  const valid = name.trim().length > 0 && Number(minutes) > 0;
  return (
    <div className="custom-form">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Название работы"
        data-testid="custom-work-name"
      />
      <div className="dims-fields single">
        <label className="field">
          <span>Минут</span>
          <input
            type="number"
            min={1}
            max={600}
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
            data-testid="custom-work-min"
          />
        </label>
      </div>
      <button
        className="btn btn-primary"
        disabled={!valid}
        onClick={() => {
          if (!valid) return;
          onAdd(name.trim(), Number(minutes));
          setName('');
          setMinutes('15');
        }}
        data-testid="custom-work-add"
      >
        Добавить работу
      </button>
    </div>
  );
}

type AppProps = {
  initialStep?: number;
  preset?: Preset;
  initialMode?: Mode;
  sellerConfig?: SellerConfig | null;
};

export default function App({
  initialStep = 1,
  preset,
  initialMode = 'rooms',
  sellerConfig,
}: AppProps = {}) {
  const [step, setStep] = useState(initialStep);
  const [mode, setMode] = useState<Mode>(initialMode);

  const [selected, setSelected] = useState<string[]>(preset?.rooms ?? []);
  const [roomState, setRoomState] = useState<Record<string, RoomState>>(preset?.state ?? {});
  const [activeRoom, setActiveRoom] = useState(preset?.rooms?.[0] ?? '');

  const [openDims, setOpenDims] = useState<Record<string, boolean>>({});
  const [customs, setCustoms] = useState<Record<string, CatalogItem[]>>({});
  const [dirt, setDirt] = useState<keyof typeof DIRT>('medium');
  const [rate, setRate] = useState(sellerConfig?.rate ?? 900);
  const [currency, setCurrency] = useState(sellerConfig?.currency ?? '₽');
  // Режим сделки: 'time' — по времени, 'fixed' — фикс за уборку.
  const dealMode = sellerConfig?.dealMode ?? 'both';
  const fixedGeneral = sellerConfig?.fixedGeneral ?? 0;
  const fixedRegular = sellerConfig?.fixedRegular ?? 0;
  const fixedPrice = dirt === 'heavy' ? fixedGeneral : fixedRegular;
  const [deal, setDeal] = useState<'time' | 'fixed'>(
    (sellerConfig?.dealMode ?? 'both') === 'fixed' ? 'fixed' : 'time'
  );
  const useFixed = dealMode === 'fixed' || (dealMode === 'both' && deal === 'fixed' && fixedPrice > 0);
  const [toast, setToast] = useState<string | null>(null);
  const [showCustom, setShowCustom] = useState(false);
  const [showCustomWork, setShowCustomWork] = useState(false);
  const [showCustomRoom, setShowCustomRoom] = useState(false);

  // Оформление заказа: адрес, время и статус
  const [address, setAddress] = useState('');
  const [date, setDate] = useState(todayISO(1));
  const [slot, setSlot] = useState(SLOTS[1]);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [comment, setComment] = useState('');
  const [wish, setWish] = useState('');

  const [orderId, setOrderId] = useState<string | null>(null);
  const [order, setOrder] = useState<Order | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  // Модалка подтверждения перед отправкой заявки
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [confirmErrors, setConfirmErrors] = useState<string[]>([]);

  // Экран оплаты при встрече (после статуса confirmed)
  const [cashProofOpen, setCashProofOpen] = useState(false);
  const [cashProofNote, setCashProofNote] = useState('');
  const [cashProofImage, setCashProofImage] = useState<string | undefined>(undefined);

  // Работы: пыль, полы, мусор и свои варианты
  const [customWorks, setCustomWorks] = useState<WorkDef[]>([]);
  const [workState, setWorkState] = useState<Record<string, WorkState>>({});
  const allWorks = useMemo(() => [...WORKS, ...customWorks], [customWorks]);

  // Свои комнаты пользователя (название + площадь, без каталога объектов)
  const [customRooms, setCustomRooms] = useState<{ id: string; name: string; area: number }[]>([]);

  // Ключ экрана
  const screenKey = `${step}:${mode}:${activeRoom}`;

  // Анимация перехода с пузырями при смене шага
  const [transitionKey, setTransitionKey] = useState(0);
  useEffect(() => {
    setTransitionKey((k) => k + 1);
  }, [step]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (selected.length && !selected.includes(activeRoom)) setActiveRoom(selected[0]);
    if (!selected.length) setActiveRoom('');
  }, [selected]);

  // Загрузка статуса заказа из URL (сначала тянем список с сервера)
  useEffect(() => {
    let alive = true;
    try {
      const h = window.location.hash.slice(1);
      const m = h.match(/^o=([^&]+)/);
      if (m) {
        const id = m[1];
        const found = getOrder(id);
        if (found) {
          setOrder(found);
          setOrderId(found.id);
          setStep(5);
        }
        void syncOrders().then(() => {
          if (!alive) return;
          const f = getOrder(id);
          if (f) {
            setOrder(f);
            setOrderId(f.id);
            setStep(5);
          }
        });
      }
    } catch { /* hash parsing — не критично */ }
    return () => {
      alive = false;
    };
  }, []);

  // Слушаем обновления заказов от продавца (другие вкладки)
  useEffect(() => {
    const unsub = subscribeOrders(() => {
      if (orderId) {
        const f = getOrder(orderId);
        if (f) setOrder(f);
      }
    });
    return unsub;
  }, [orderId]);

  const activeGroupId = activeRoom;

  // Нормативы продавца: сколько м²/час он реально успевает убрать.
  const speed = sellerConfig?.speed ?? DEFAULT_SPEED;

  const totals = useMemo(() => {
    let base = 0;
    let objects = 0;
    const groups: { id: string; name: string; min: number; lines: { label: string; min: number }[] }[] = [];

    // Комнаты и работы считаются вместе.
    for (const id of selected) {
      const def = ROOMS.find((r) => r.id === id);
      const custom = customRooms.find((r) => r.id === id);
      if (!def && !custom) continue;
      const st = roomState[id] ?? { area: def?.area ?? custom?.area ?? 0, items: {} };
      let roomMin = floorMinutes(st.area || 0, speed);
      const lines = [{ label: `Мытьё пола · ${st.area} м²`, min: roomMin }];
      for (const item of itemsFor(id, customs)) {
        const s = st.items[item.id];
        if (!s || s.count <= 0) continue;
        const m = itemMinutesAtSpeed(item, s.count, s.dims, speed);
        roomMin += m;
        objects += s.count;
        lines.push({ label: `${item.name} × ${s.count}`, min: m });
      }
      base += roomMin;
      groups.push({ id, name: def?.name ?? custom?.name ?? id, min: roomMin, lines });
    }

    {
      let workMin = 0;
      const lines: { label: string; min: number }[] = [];
      for (const w of allWorks) {
        const st = workState[w.id];
        if (!st || st.count <= 0) continue;
        // Полы в работах считаем по площади и скорости продавца, а не по минутам.
        const each = w.id === 'floors' ? floorMinutes(st.count, speed) : st.minutes;
        const m = each * (w.id === 'floors' ? 1 : st.count);
        workMin += m;
        objects += st.count;
        lines.push({ label: `${w.name} × ${st.count} ${w.unit === 'шт' ? 'шт' : w.unit === 'м²' ? 'м²' : w.unit === 'комплект' ? 'комплект' : 'комн.'}`, min: m });
      }
      if (lines.length) {
        base += workMin;
        groups.push({ id: '__works', name: 'Работы', min: workMin, lines });
      }
    }

    const k = sellerConfig ? sellerConfig.dirt[dirt] : DIRT[dirt].k;
    const total = base * k;
    return {
      base,
      total,
      objects,
      byRoom: groups.map((g) => ({
        ...g,
        min: g.min * k,
        lines: g.lines.map((l) => ({ ...l, min: l.min * k })),
      })),
      price: Math.round(((total / 60) * rate) / 10) * 10,
    };
  }, [selected, roomState, customs, dirt, rate, sellerConfig, allWorks, workState, speed, customRooms]);

  const activeDef = ROOMS.find((r) => r.id === activeRoom);
  const activeState = activeRoom ? roomState[activeRoom] : undefined;

  // Табы шага 2: комнаты + работы
  const step2Tabs: { id: string; name: string; kind: Mode }[] = [
    ...selected.map((id) => ({
      id,
      name: ROOMS.find((r) => r.id === id)?.name ?? customRooms.find((r) => r.id === id)?.name ?? id,
      kind: 'rooms' as Mode,
    })),
    { id: '__works', name: 'Работы', kind: 'works' as Mode },
  ];

  const groupMin = mode === 'works'
    ? (totals.byRoom.find((g) => g.id === '__works')?.min ?? 0)
    : totals.byRoom.find((g) => g.id === activeGroupId)?.min ?? 0;

  const groupName = mode === 'rooms'
    ? activeDef?.name ?? customRooms.find((r) => r.id === activeRoom)?.name ?? '—'
    : 'Работы';
  const isCustomRoom = mode === 'rooms' && !activeDef && customRooms.some((r) => r.id === activeRoom);
  const groupItems: CatalogItem[] = mode === 'rooms' ? itemsFor(activeRoom, customs) : [];
  const groupArea = activeState?.area ?? 0;

  // Выбранные работы (для шага 2)
  const chosenWorks = allWorks.filter((w) => (workState[w.id]?.count ?? 0) > 0);
  const worksMinutes = chosenWorks.reduce((s, w) => {
    const st = workState[w.id];
    const each = w.id === 'floors' ? floorMinutes(st.count, speed) : st.minutes;
    return s + each * (w.id === 'floors' ? 1 : st.count);
  }, 0);

  function toggleWork(w: WorkDef) {
    setWorkState((prev) => {
      const cur = prev[w.id];
      const on = !!cur && cur.count > 0;
      return {
        ...prev,
        [w.id]: on
          ? { count: 0, minutes: cur.minutes }
          : { count: cur?.count || w.defaultCount, minutes: cur?.minutes ?? w.minutes },
      };
    });
  }

  function patchWork(w: WorkDef, patch: Partial<WorkState>) {
    setWorkState((prev) => ({
      ...prev,
      [w.id]: { ...{ count: 1, minutes: w.minutes }, ...prev[w.id], ...patch },
    }));
  }

  function addCustomWork(name: string, minutes: number) {
    const w = makeCustomWork(name, minutes);
    setCustomWorks((prev) => [...prev, w]);
    setWorkState((prev) => ({ ...prev, [w.id]: { count: 1, minutes: w.minutes } }));
    setShowCustomWork(false);
  }

  function removeCustomWork(id: string) {
    setCustomWorks((prev) => prev.filter((w) => w.id !== id));
    setWorkState((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }

  function validateRequest(): string[] {
    const errs: string[] = [];
    if (!address.trim()) errs.push('Укажите адрес уборки.');
    if (!date) errs.push('Выберите дату.');
    if (!slot) errs.push('Выберите время.');
    if (!clientName.trim()) errs.push('Укажите имя.');
    if (!clientPhone.trim()) errs.push('Укажите телефон для связи.');
    return errs;
  }

  function askSubmit() {
    const errs = validateRequest();
    setConfirmErrors(errs);
    setShowConfirmModal(true);
  }

  function submitRequest() {
    if (!address.trim() || !date || !slot) return;
    const seller = sellerConfig ?? DEFAULT_SELLER;
    void (async () => {
      const created = await createOrder({
        brand: seller.brand,
        contact: seller.contact,
        clientName: clientName.trim(),
        clientPhone: clientPhone.trim(),
        address: address.trim(),
        date,
        slot,
        comment: [comment.trim(), wish.trim()].filter(Boolean).join('\n') || undefined,
        price: Math.round(useFixed ? fixedPrice : totals.price),
        currency,
        minutes: Math.round(totals.total),
        summary: totals.byRoom.map((g) => ({ label: g.name, min: g.min, lines: g.lines })),
        payments: seller.payments,
        payWhen: seller.payTiming ?? 'any',
        deal: useFixed ? 'fixed' : 'time',
        fixedPrice: fixedPrice || undefined,
        payPhone: seller.payPhone,
        payBank: seller.payBank,
      });
      setOrderId(created.id);
      setOrder(created);
      setShowConfirmModal(false);
      window.location.hash = `o=${created.id}`;
      setStep(5);
    })();
  }

  function cancelOrder() {
    if (!order) return;
    const patch = { status: 'cancelled' as const, cancelledAt: Date.now() };
    void updateOrder(order.id, patch);
    setOrder({ ...order, ...patch });
  }

  function sendCashProof(method: PaymentMethodId = 'cash') {
    if (!order) return;
    const sentAt = Date.now();
    const proof = { image: cashProofImage, note: cashProofNote.trim() || undefined, sentAt };
    void updateOrder(order.id, { status: 'awaiting-proof', method, proof });
    setOrder({ ...order, status: 'awaiting-proof', method, proof });
    setCashProofOpen(false);
    setCashProofNote('');
    setCashProofImage(undefined);
  }

  function onProofFile(file?: File) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setCashProofImage(typeof reader.result === 'string' ? reader.result : undefined);
    reader.readAsDataURL(file);
  }

  function openCheckout() {
    if (!order) return;
    setCheckoutOpen(true);
  }

  function setArea(id: string, value: number) {
    const v = Math.max(0, Math.min(500, Math.round(value) || 0));
    setRoomState((prev) => {
      const def = ROOMS.find((r) => r.id === id);
      const cur = prev[id] ?? { area: def?.area ?? 0, items: {} };
      return { ...prev, [id]: { ...cur, area: v } };
    });
  }

  function toggleRoom(id: string) {
    if (selected.includes(id)) {
      const next = selected.filter((x) => x !== id);
      setSelected(next);
      if (activeRoom === id) setActiveRoom(next[0] ?? '');
    } else {
      setSelected([...selected, id]);
      setRoomState((prev) => (prev[id] ? prev : { ...prev, [id]: { area: ROOMS.find((r) => r.id === id)!.area, items: {} } }));
      if (!activeRoom) setActiveRoom(id);
    }
  }

  // «Полностью»: выбрать все комнаты и отметить в них все объекты
  function selectAllRooms() {
    setSelected(ROOMS.map((r) => r.id));
    setRoomState((prev) => {
      const next = { ...prev };
      for (const r of ROOMS) {
        const cur = next[r.id] ?? { area: r.area, items: {} };
        const items = { ...cur.items };
        for (const it of r.items) items[it.id] = { ...(items[it.id] ?? { count: 0 }), count: it.defaultCount };
        next[r.id] = { ...cur, items };
      }
      return next;
    });
    if (!activeRoom) setActiveRoom(ROOMS[0].id);
  }

  // Своя комната: пользователь задаёт название и площадь
  function addCustomRoom(name: string, area: number) {
    const id = `custom-room-${Date.now().toString(36)}`;
    setCustomRooms((prev) => [...prev, { id, name, area }]);
    setSelected((prev) => [...prev, id]);
    setRoomState((prev) => ({ ...prev, [id]: { area, items: {} } }));
    setActiveRoom(id);
    setShowCustomRoom(false);
  }

  function removeCustomRoom(id: string) {
    setCustomRooms((prev) => prev.filter((r) => r.id !== id));
    setSelected((prev) => prev.filter((x) => x !== id));
    setRoomState((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    if (activeRoom === id) setActiveRoom('');
  }

  function setItem(roomId: string, itemId: string, patch: Partial<ItemState>) {
    setRoomState((prev) => {
      const def = ROOMS.find((r) => r.id === roomId);
      const room = prev[roomId] ?? { area: def?.area ?? 0, items: {} };
      return {
        ...prev,
        [roomId]: {
          ...room,
          items: { ...room.items, [itemId]: { ...(room.items[itemId] ?? { count: 0 }), ...patch } },
        },
      };
    });
  }

  function stateOf(itemId: string): ItemState | undefined {
    return roomState[activeRoom]?.items[itemId];
  }

  function patchItem(itemId: string, patch: Partial<ItemState>) {
    if (activeRoom) setItem(activeRoom, itemId, patch);
  }

  function toggleItem(item: CatalogItem) {
    const cur = stateOf(item.id);
    const on = !!cur && cur.count > 0;
    patchItem(item.id, { count: on ? 0 : item.defaultCount });
  }

  function incItem(item: CatalogItem) {
    const c = stateOf(item.id)?.count ?? 0;
    patchItem(item.id, { count: Math.min(99, c + 1) });
  }

  function decItem(item: CatalogItem) {
    const c = stateOf(item.id)?.count ?? 0;
    patchItem(item.id, { count: Math.max(0, c - 1) });
  }

  function setDim(item: CatalogItem, idx: number, cm: number) {
    const cur = stateOf(item.id);
    const base: [number, number, number] = [...(cur?.dims ?? item.dims ?? [1, 1, 1])] as [number, number, number];
    base[idx] = Math.max(5, Math.min(500, Math.round(cm) || 5)) / 100;
    patchItem(item.id, { dims: base });
  }

  function addCustom(roomId: string, name: string, dims: [number, number, number]) {
    const id = `custom-${Date.now().toString(36)}`;
    const item: CatalogItem = { id, name, icon: 'box', kind: 'surface', defaultCount: 1, dims, baseMin: 2, rate: 0.55 };
    setCustoms((prev) => ({ ...prev, [roomId]: [...(prev[roomId] ?? []), item] }));
    setItem(roomId, id, { count: 1, dims });
    setShowCustom(false);
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark"><Sparkles size={18} /></span>
          <div>
            <b>{sellerConfig?.brand || 'CleanFlow'}</b>
            <small>{sellerConfig ? 'расчёт по тарифу продавца' : 'планировщик уборки'}</small>
          </div>
        </div>
        {sellerConfig?.contact ? (
          <span className="seller-chip" data-testid="buyer-contact">{sellerConfig.contact}</span>
        ) : (
          <div className="topbar-right">
            <span className="badge">прототип</span>
            <a className="btn btn-ghost btn-sm" href="#seller" data-testid="open-seller">
              <Store size={15} /> Кабинет продавца
            </a>
          </div>
        )}
      </header>

      <div className="steps">
        {['Выбор', 'Объекты', 'Смета'].map((label, i) => {
          const n = i + 1;
          const cls = n < step ? 'done' : n === step ? 'active' : '';
          return (
            <Fragment key={label}>
              {i > 0 && <span className={`step-line ${step > i ? 'done' : ''}`} />}
              <div className={`step ${cls}`}>
                <span className="step-dot">{n < step ? <Check size={13} /> : n}</span>
                <span className="step-label">{label}</span>
              </div>
            </Fragment>
          );
        })}
      </div>

      <main className="main">
        <BubbleTransition playKey={transitionKey}>
        {step === 1 && (
          <section className="screen" key={`s1-${step}`}>
            <div className="hero hero-clean">
              <div className="hero-copy">
                <h1>Что нужно убрать?</h1>
                <p>Выберите комнаты, объекты или отдельные работы.</p>
              </div>
              <Hero3D />
            </div>

            {dealMode === 'both' && fixedPrice > 0 && (
              <div className="card deal-choice" data-testid="deal-choice">
                <span className="label">Как считаем сделку</span>
                <div className="segmented">
                  <button
                    className={deal === 'time' ? 'on' : ''}
                    onClick={() => setDeal('time')}
                    data-testid="deal-time"
                  >
                    По времени
                    <small>{currency}{Math.round(totals.price).toLocaleString('ru-RU')}</small>
                  </button>
                  <button
                    className={deal === 'fixed' ? 'on' : ''}
                    onClick={() => setDeal('fixed')}
                    data-testid="deal-fixed"
                  >
                    Сдельная (фикс)
                    <small>{currency}{fixedPrice.toLocaleString('ru-RU')}</small>
                  </button>
                </div>
                <p className="field-hint">
                  {deal === 'fixed'
                    ? 'Фикс за уборку: платите согласованную сумму, время работы не важно.'
                    : 'Оплата по времени: ставка продавца × фактическое время работы.'}
                </p>
              </div>
            )}

            <div className="screen-1-grid">
            <div className="mode-switch" role="tablist" aria-label="Способ выбора">
              <button
                className={mode === 'rooms' ? 'on' : ''}
                onClick={() => setMode('rooms')}
                role="tab"
                aria-selected={mode === 'rooms'}
                data-testid="mode-rooms"
              >
                <b><Home size={15} /> По комнатам</b>
                <small>кухня, ванная, спальня</small>
              </button>
              <button
                className={mode === 'works' ? 'on' : ''}
                onClick={() => setMode('works')}
                role="tab"
                aria-selected={mode === 'works'}
                data-testid="mode-works"
              >
                <b><ListChecks size={15} /> Работы</b>
                <small>пыль, полы, мусор</small>
              </button>
            </div>

            {mode === 'rooms' ? (
              <>
                <div className="room-grid">
                  {ROOMS.map((room) => {
                    const on = selected.includes(room.id);
                    const Icon = ROOM_ICONS[room.icon] ?? Box;
                    const photo = ROOM_PHOTO[room.icon];
                    return (
                      <button
                        key={room.id}
                        className={`room-card ${on ? 'on' : ''} ${photo ? 'has-photo' : ''}`}
                        onClick={() => toggleRoom(room.id)}
                        data-testid={`room-${room.id}`}
                        aria-pressed={on}
                      >
                        <span className="room-top">
                          {photo ? (
                            <span className="room-photo"><img src={photo} alt={room.name} loading="lazy" decoding="async" /></span>
                          ) : (
                            <span className="room-photo room-photo-fallback" />
                          )}
                          <span className="room-icon"><Icon size={24} strokeWidth={1.8} /></span>
                        </span>
                        <span className="room-name">{room.name}</span>
                        <span className="room-meta">{room.area} м² · {room.tagline}</span>
                        <span className="check"><Check size={13} /></span>
                      </button>
                    );
                  })}
                  {customRooms.map((room) => {
                    const on = selected.includes(room.id);
                    return (
                      <button
                        key={room.id}
                        className={`room-card has-photo ${on ? 'on' : ''}`}
                        onClick={() => toggleRoom(room.id)}
                        data-testid={`room-${room.id}`}
                        aria-pressed={on}
                      >
                          <span className="room-top">
                            <span className="room-photo room-photo-fallback" />
                            <span className="room-icon"><Box size={24} strokeWidth={1.8} /></span>
                          </span>
                          <span className="room-name">{room.name}</span>
                          <span className="room-meta">{roomState[room.id]?.area ?? room.area} м² · своя комната</span>
                          <span className="check"><Check size={13} /></span>
                          <span
                            className="work-del"
                            role="button"
                            aria-label="Удалить свою комнату"
                            onClick={(e) => { e.stopPropagation(); removeCustomRoom(room.id); }}
                          >
                            <X size={12} />
                          </span>
                        </button>
                    );
                  })}
                </div>
                <div className="room-extra">
                  <button className="add-custom room-full" onClick={selectAllRooms} data-testid="rooms-full">
                    <Sparkles size={16} /> Полностью — все комнаты и все объекты
                  </button>
                  <button className="add-custom" onClick={() => setShowCustomRoom((v) => !v)} data-testid="room-add-toggle">
                    <Plus size={16} /> Свой выбор — своя комната
                  </button>
                </div>
                {showCustomRoom && <CustomRoomForm onAdd={addCustomRoom} />}
                {selected.length > 0 && (
                  <div className="card areas">
                    <div className="card-head">
                      <h3>Площадь комнат</h3>
                      <span className="hint">можно уточнить</span>
                    </div>
                    {selected.map((id) => {
                      const def = ROOMS.find((r) => r.id === id) ?? customRooms.find((r) => r.id === id);
                      if (!def) return null;
                      const st = roomState[id];
                      return (
                        <div className="area-row" key={id}>
                          <span>{def.name}</span>
                          <div className="area-input">
                            <input
                              type="number"
                              min={1}
                              max={300}
                              value={st?.area ?? def.area}
                              onChange={(e) => setArea(id, Number(e.target.value))}
                              data-testid={`area-${id}`}
                            />
                            <span>м²</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="work-grid">
                  {allWorks.map((w) => {
                    const on = (workState[w.id]?.count ?? 0) > 0;
                    const Icon = ICONS[w.icon] ?? Sparkles;
                    return (
                      <button
                        key={w.id}
                        className={`work-card ${on ? 'on' : ''}`}
                        onClick={() => toggleWork(w)}
                        data-testid={`work-${w.id}`}
                        aria-pressed={on}
                      >
                        <span className="work-ico"><Icon size={19} strokeWidth={1.8} /></span>
                        <span className="work-text">
                          <b>{w.name}</b>
                          <small>{w.hint}</small>
                        </span>
                        <span className="work-meta">≈ {Math.round(w.minutes)} мин / {w.unit}</span>
                        <span className="check"><Check size={11} /></span>
                        {customWorks.some((c) => c.id === w.id) && (
                          <span
                            className="work-del"
                            role="button"
                            aria-label="Удалить свою работу"
                            onClick={(e) => { e.stopPropagation(); removeCustomWork(w.id); }}
                          >
                            <X size={12} />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                <button className="add-custom" onClick={() => setShowCustomWork((v) => !v)} data-testid="work-add-toggle">
                  <Plus size={16} /> Свой вариант
                </button>
                {showCustomWork && <CustomWorkForm onAdd={addCustomWork} />}
              </>
            )}
            </div>
          </section>
        )}

        {step === 2 && (
          <section className="screen" key={`s2-${screenKey}`}>
            <div className="tabs">
              {step2Tabs.map((t) => (
                <button
                  key={t.id}
                  className={`tab ${t.kind === mode && (t.kind === 'works' || t.id === activeGroupId) ? 'on' : ''}`}
                  onClick={() => {
                    setMode(t.kind);
                    if (t.kind === 'rooms') setActiveRoom(t.id);
                  }}
                  data-testid={`tab-${t.id}`}
                >
                  {t.name}
                </button>
              ))}
            </div>

            {mode === 'works' ? (
              <>
                <div className="room-head">
                  <div>
                    <h2>Работы</h2>
                    <p className="hint">Уточните количество и время на каждую работу</p>
                  </div>
                  <button className="btn btn-ghost btn-sm" onClick={() => setStep(1)} data-testid="works-add-more">
                    <Plus size={15} /> Добавить
                  </button>
                </div>

                {chosenWorks.length === 0 ? (
                  <div className="card works-empty">
                    <ListChecks size={22} />
                    <b>Пока ничего не выбрано</b>
                    <span>Вернитесь на шаг назад и отметьте работы.</span>
                  </div>
                ) : (
                  <div className="works-list">
                    {chosenWorks.map((w) => {
                      const st = workState[w.id];
                      return (
                        <div className="work-row" key={w.id} data-testid={`work-row-${w.id}`}>
                          <span className="work-3d">
                            {hasWork3D(w.icon) ? <Work3D modelId={w.icon} /> : null}
                          </span>
                          <div className="work-row-text">
                            <b>{w.name}</b>
                            <small>{w.hint}</small>
                          </div>
                          <div className="work-row-tools">
                            {w.unit === 'комната' && (
                              <div className="counter">
                                <button onClick={() => patchWork(w, { count: Math.max(0, st.count - 1) })} aria-label="Меньше"><Minus size={15} /></button>
                                <span>{st.count}</span>
                                <button onClick={() => patchWork(w, { count: Math.min(99, st.count + 1) })} aria-label="Больше"><Plus size={15} /></button>
                              </div>
                            )}
                            {w.id === 'floors' && (
                              <label className="work-min">
                                <span>м²</span>
                                <input
                                  type="number"
                                  min={1}
                                  max={500}
                                  value={Math.round(st.count)}
                                  onChange={(e) => patchWork(w, { count: Math.max(1, Math.min(500, Number(e.target.value) || 1)) })}
                                  data-testid={`work-area-${w.id}`}
                                />
                              </label>
                            )}
                            <span className="work-sum">
                              ≈ {Math.round(w.id === 'floors' ? floorMinutes(st.count, speed) : st.minutes * st.count)} мин
                            </span>
                          </div>
                        </div>
                      );
                    })}
                    <div className="room-total">
                      <span>Итого по работам</span>
                      <b>≈ {fmtMin(worksMinutes)}</b>
                    </div>
                  </div>
                )}
              </>
            ) : activeGroupId && (
              <>
                <div className="room-head">
                  <div>
                    <h2>{groupName}</h2>
                    <p className="hint">Отметьте предметы и укажите количество</p>
                  </div>
                  <div className="head-tools">
                    <label className="area-inline">
                      <span>Площадь</span>
                      <input
                        type="number"
                        min={1}
                        max={500}
                        value={groupArea}
                        onChange={(e) => setArea(activeRoom, Number(e.target.value))}
                        data-testid="area-active"
                      />
                      <span>м²</span>
                    </label>
                  </div>
                </div>

                <div className="workspace">
                  <>
                    {isCustomRoom ? (
                      <div className="card works-empty">
                        <Home size={22} />
                        <b>Своя комната</b>
                        <span>Уборка считается по площади — {groupArea} м². Добавьте «Свой объект» ниже, если нужно убрать что-то конкретное.</span>
                      </div>
                    ) : (
                    <div className="items-grid" key={`${mode}-${activeGroupId}`}>
                      {groupItems.map((item) => {
                        const st = stateOf(item.id);
                        const on = !!st && st.count > 0;
                        const dimsKey = `${activeGroupId}:${item.id}`;
                        const open = !!openDims[dimsKey];
                        const dims = st?.dims ?? item.dims;
                        const min = on ? itemMinutesAtSpeed(item, st!.count, st!.dims, speed) : 0;
                        const Icon = ICONS[item.icon] ?? Box;
                        return (
                          <div key={item.id} className={`item-card ${on ? 'on' : ''}`}>
                            <div
                              className="item-top"
                              role="button"
                              tabIndex={0}
                              onClick={() => toggleItem(item)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  toggleItem(item);
                                }
                              }}
                              data-testid={`item-${item.id}`}
                            >
                              <span className="item-icon"><Icon size={21} strokeWidth={1.8} /></span>
                              <div className="item-titles">
                                <b>{item.name}</b>
                                <small className="item-task">{taskOf(item)}</small>
                                <small className="item-dims">{dims ? formatDims(dims) : `≈ ${item.surface ?? 1} м²`}</small>
                              </div>
                              <span className={`item-check ${on ? 'on' : ''}`}>{on ? <Check size={15} /> : <Plus size={15} />}</span>
                            </div>
                            {on && (
                              <div className="item-body">
                                <div className="item-row">
                                  <div className="counter">
                                    <button onClick={() => decItem(item)} aria-label="Меньше" data-testid={`minus-${item.id}`}><Minus size={15} /></button>
                                    <span>{st!.count}</span>
                                    <button onClick={() => incItem(item)} aria-label="Больше" data-testid={`plus-${item.id}`}><Plus size={15} /></button>
                                  </div>
                                  <span className="item-time"><Clock size={13} /> ≈ {Math.round(min)} мин</span>
                                </div>
                                <button
                                  className={`dims-toggle ${open ? 'open' : ''}`}
                                  onClick={() => setOpenDims((p) => ({ ...p, [dimsKey]: !open }))}
                                  data-testid={`dims-${item.id}`}
                                >
                                  <Ruler size={14} /> Габариты <ChevronDown size={14} className="chev" />
                                </button>
                                <div className={`dims ${open ? 'open' : ''}`}>
                                  <div className="dims-inner">
                                    <div className="dims-fields">
                                      {(['w', 'h', 'd'] as const).map((k, idx) => (
                                        <label className="field" key={k}>
                                          <span>{['Ш', 'В', 'Г'][idx]}, см</span>
                                          <input
                                            type="number"
                                            min={5}
                                            max={500}
                                            value={dims ? Math.round(dims[idx] * 100) : ''}
                                            onChange={(e) => setDim(item, idx, Number(e.target.value))}
                                            data-testid={`dim-${item.id}-${k}`}
                                          />
                                        </label>
                                      ))}
                                    </div>
                                    <p className="dims-hint">Площадь обработки ≈ {surfaceOf(item, st!.dims ?? item.dims).toFixed(1)} м²</p>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                    )}

                    {mode === 'rooms' && (
                      <>
                        <button className="add-custom" onClick={() => setShowCustom((v) => !v)}>
                          <Plus size={16} /> Свой объект
                        </button>
                        {showCustom && <CustomForm onAdd={(name, dims) => addCustom(activeRoom, name, dims)} />}
                      </>
                    )}
                    <div className="room-total">
                      <span>Итого по комнате</span>
                      <b>≈ {fmtMin(groupMin)}</b>
                    </div>
                  </>
                </div>
              </>
            )}
          </section>
        )}

        {step === 3 && (
          <section className="screen" key={`s3-${screenKey}`}>
            <div className="estimate-layout">
              <div>
                <div className="estimate-hero">
                  <span className="hero-badge"><Sparkles size={13} /> Смета готова</span>
                  <div className="hero-time">
                    <AnimatedNumber value={Math.round(totals.total)} />
                    <span>мин</span>
                  </div>
                  <div className="hero-sub">
                    ≈ {fmtMin(totals.total)} · {totals.objects} {plural(totals.objects, 'объект', 'объекта', 'объектов')}
                  </div>
                  <div className="hero-price">
                    {currency}{Math.round(useFixed ? fixedPrice : totals.price).toLocaleString('ru-RU')}
                  </div>
                  <div className="hero-note">
                    {useFixed ? 'фикс за уборку — сдельная сделка' : `при ставке ${currency}${rate} / час`}
                  </div>
                </div>
                <div className="card settings">
                  <h3>Условия уборки</h3>
                  <span className="label">Степень загрязнения</span>
                  <div className="segmented">
                    {(Object.keys(DIRT) as (keyof typeof DIRT)[]).map((k) => (
                      <button
                        key={k}
                        className={dirt === k ? 'on' : ''}
                        onClick={() => setDirt(k)}
                        data-testid={`dirt-${k}`}
                      >
                        {DIRT[k].label}
                      </button>
                    ))}
                  </div>
                  <span className="label">Ставка</span>
                  <div className="rate-input">
                    <input
                      type="number"
                      min={0}
                      step={50}
                      value={rate}
                      disabled={!!sellerConfig}
                      onChange={(e) => setRate(Math.max(0, Number(e.target.value) || 0))}
                      data-testid="rate"
                    />
                    <select
                      value={currency}
                      disabled={!!sellerConfig}
                      onChange={(e) => setCurrency(e.target.value)}
                      aria-label="Валюта"
                    >
                      <option>₽</option>
                      <option>₹</option>
                      <option>$</option>
                      <option>€</option>
                    </select>
                    <span>в час</span>
                  </div>
                  {sellerConfig && (
                    <p className="seller-locked">
                      <Info size={13} /> Ставку и коэффициенты задал продавец — цена окончательная.
                    </p>
                  )}
                </div>
              </div>
              <div className="card plan">
                <div className="card-head">
                  <h3>План работ</h3>
                  <span className="hint">
                    {totals.byRoom.length}{' '}
                    {mode === 'rooms'
                      ? plural(totals.byRoom.length, 'комната', 'комнаты', 'комнат')
                      : plural(totals.byRoom.length, 'раздел', 'раздела', 'разделов')}
                  </span>
                </div>
                {totals.byRoom.map((room) => (
                  <div className="plan-group" key={room.id}>
                    <div className="plan-room">
                      <b>{room.name}</b>
                      <span>≈ {fmtMin(room.min)}</span>
                    </div>
                    {room.lines.map((line, i) => (
                      <div className="plan-line" key={i}>
                        <span className="plan-dot" />
                        <span>{line.label}</span>
                        <span className="plan-min">{Math.round(line.min)} мин</span>
                      </div>
                    ))}
                  </div>
                ))}
                <p className="disclaimer">
                  <Info size={13} /> Ориентировочный расчёт: 45 м²/ч для полов, 33 м²/ч для поверхностей.
                </p>
              </div>
            </div>
            <div className="actions">
              <button className="btn btn-ghost" onClick={() => setStep(2)}><ArrowLeft size={16} /> Назад</button>
              <button
                className="btn btn-ghost"
                onClick={() => setToast('Это прототип: PDF не формируется')}
                data-testid="download"
              >
                <FileDown size={16} /> Скачать смету
              </button>
            </div>
          </section>
        )}

        {step === 4 && (
          <section className="screen" key={`s4-${screenKey}`}>
            <div className="hero">
              <h1>Когда и куда приехать?</h1>
              <p>Оставьте адрес и удобное время — продавец подтвердит заказ.</p>
            </div>

            <div className="order-layout">
              <div className="card order-form">
                <div className="card-head"><h3><MapPin size={15} /> Адрес</h3></div>
                <label className="ff">
                  <span>Город и адрес</span>
                  <input
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Например: Москва, ул. Ленина, 15, кв. 42"
                    data-testid="order-address"
                  />
                </label>
                <label className="ff">
                  <span>Комментарий для клинера</span>
                  <input
                    value={comment}
                    maxLength={200}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Код домофона, где ключи, животные"
                    data-testid="order-comment"
                  />
                </label>

                <label className="ff">
                  <span>Дополнительные пожелания</span>
                  <textarea
                    className="wish-input"
                    value={wish}
                    maxLength={500}
                    onChange={(e) => setWish(e.target.value)}
                    placeholder="Например: не трогать рабочий стол, полить цветы, использовать моющие средства без запаха"
                    rows={3}
                    data-testid="order-wish"
                  />
                  <span className="char-count">{wish.length}/500</span>
                </label>

                <div className="card-head spaced"><h3><CalendarDays size={15} /> Дата</h3></div>
                <input
                  type="date"
                  className="date-input"
                  value={date}
                  min={todayISO()}
                  max={todayISO(60)}
                  onChange={(e) => setDate(e.target.value)}
                  data-testid="order-date"
                />

                <span className="label ff-label">Время</span>
                <div className="slot-grid">
                  {SLOTS.map((s) => (
                    <button
                      key={s}
                      className={`slot ${slot === s ? 'on' : ''}`}
                      onClick={() => setSlot(s)}
                      data-testid={`slot-${s}`}
                    >
                      <Clock size={13} /> {s}
                    </button>
                  ))}
                </div>

                <div className="card-head spaced"><h3><User size={15} /> Контакты</h3></div>
                <div className="ff-row">
                  <label className="ff">
                    <span>Ваше имя</span>
                    <input
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Как к вам обращаться"
                      data-testid="order-name"
                    />
                  </label>
                  <label className="ff">
                    <span>Телефон</span>
                    <input
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="+7 900 123-45-67"
                      data-testid="order-phone"
                    />
                  </label>
                </div>
              </div>

              <div className="card order-summary">
                <div className="card-head"><h3>Заявка</h3></div>
                <div className="order-summary-row"><span>Работа</span><b>{fmtMin(totals.total)}</b></div>
                <div className="order-summary-row"><span>Объектов</span><b>{totals.objects}</b></div>
                <div className="order-summary-row"><span>Дата</span><b>{date ? fmtDateRu(date) : '—'}</b></div>
                <div className="order-summary-row"><span>Время</span><b>{slot}</b></div>
                <div className="order-summary-row"><span>Адрес</span><b className="wrap">{address || '—'}</b></div>
                <div className="order-summary-total">
                  <span>{useFixed ? 'Фикс за уборку' : 'Цена'}</span>
                  <b>{currency}{Math.round(useFixed ? fixedPrice : totals.price).toLocaleString('ru-RU')}</b>
                </div>
                <p className="disclaimer">
                  <Info size={13} /> Оплата откроется после того, как продавец подтвердит заказ.
                </p>
                <button
                  className="btn btn-primary"
                  disabled={!address.trim() || !date || !slot}
                  onClick={askSubmit}
                  data-testid="order-submit"
                >
                  <Sparkles size={16} /> Отправить запрос
                </button>
              </div>
            </div>
          </section>
        )}

        {step === 5 && order && (() => {
          // Если продавец предложил свои условия — показываем их.
          const eff = order.offer
            ? { minutes: order.offer.minutes, price: order.offer.price, date: order.offer.date, slot: order.offer.slot }
            : { minutes: order.minutes, price: order.price, date: order.date, slot: order.slot };
          const retry = order.proof?.verdict === 'retry';
          return (
          <section className="screen" key={`s5-${screenKey}`}>
            <div className="order-status-wrap">
              <div className="order-status-hero">
                <span className={`order-status-badge ${order.status}`}>
                  {order.status === 'requested' && <><Clock size={14} /> Отправили продавцу</>}
                  {order.status === 'offers' && <><Sparkles size={14} /> Продавец предложил условия</>}
                  {order.status === 'confirmed' && <><Check size={14} /> Заказ принят</>}
                  {order.status === 'awaiting-proof' && <><Banknote size={14} /> Ждём подтверждения оплаты</>}
                  {order.status === 'paid' && <><Check size={14} /> Оплачено</>}
                  {order.status === 'declined' && <><X size={14} /> Заказ отклонён</>}
                  {order.status === 'cancelled' && <><X size={14} /> Заявка отменена</>}
                </span>
                <h1>Заявка {order.id}</h1>
                <p className="hint">
                  {order.status === 'requested' && 'Мы отправили заявку продавцу. Как только он её посмотрит и предложит условия — вы увидите это здесь.'}
                  {order.status === 'offers' && 'Продавец уточнил время и цену. Выберите, как удобнее оплатить.'}
                  {order.status === 'confirmed' && (order.payWhen === 'now'
                    ? 'Заказ принят. Переведите деньги по СБП и пришлите скриншот — продавец подтвердит оплату.'
                    : 'Заказ принят. Когда встретитесь с клинером, рассчитайтесь и пришлите скриншот перевода (или передайте наличные).')}
                  {order.status === 'awaiting-proof' && 'Мы передали скриншот продавцу. Он подтвердит перевод, и заказ закроется.'}
                  {order.status === 'paid' && 'Спасибо! Оплата подтверждена, клинер приедет по указанному адресу.'}
                  {order.status === 'declined' && 'Продавец не смог взять заказ. Попробуйте выбрать другое время.'}
                  {order.status === 'cancelled' && 'Вы отменили заявку. Можно оформить новую в любой момент.'}
                </p>
              </div>

              {retry && (
                <div className="card offer-note warn" data-testid="buyer-proof-retry">
                  <AlertCircle size={15} />
                  <span>
                    <b>Продавец не увидел перевод.</b>{' '}
                    {order.proof?.verdictNote || 'Проверьте перевод и пришлите скриншот ещё раз.'}
                  </span>
                </div>
              )}

              {order.offer?.note && (
                <div className="card offer-note" data-testid="buyer-offer-note">
                  <Info size={15} /> {order.offer.note}
                </div>
              )}

              {/* Покупатель видит ВСЁ, что он указал */}
              <div className="card order-details" data-testid="buyer-order-details">
                <div className="order-summary-row"><span>Дата</span><b>{fmtDateRu(eff.date)}</b></div>
                <div className="order-summary-row"><span>Время</span><b>{eff.slot}</b></div>
                <div className="order-summary-row"><span>Адрес</span><b className="wrap">{order.address}</b></div>
                <div className="order-summary-row"><span>Имя и телефон</span><b className="wrap">{order.clientName || '—'} · {order.clientPhone || '—'}</b></div>
                {order.comment && (
                  <div className="order-summary-row"><span>Пожелания</span><b className="wrap pre">{order.comment}</b></div>
                )}
                <div className="order-summary-row"><span>Примерное время работы</span><b>≈ {fmtMin(eff.minutes)}</b></div>
                {order.summary.map((s) => (
                  <div className="order-summary-row sub" key={s.label}><span>{s.label}</span><b>{fmtMin(s.min)}</b></div>
                ))}
                <div className="order-summary-total">
                  <span>К оплате</span>
                  <b>{order.currency}{eff.price.toLocaleString('ru-RU')}</b>
                </div>
              </div>

              {/* Экран оплаты: СБП — перевод + скриншот; наличные — просто ждём встречи */}
              {order.status === 'confirmed' && order.method === 'cash' && (
                <div className="card meet-pay" data-testid="meet-pay">
                  <div className="meet-pay-head">
                    <Banknote size={16} /> <b>Оплата при встрече</b>
                  </div>
                  <p className="field-hint" data-testid="meet-cash-hint">
                    Рассчитайтесь с клинером наличными после уборки —{' '}
                    <b>{order.currency}{eff.price.toLocaleString('ru-RU')}</b>.
                    Дополнительных действий не требуется, продавец подтвердит оплату сам.
                  </p>
                </div>
              )}
              {(order.status === 'confirmed' && order.method === 'sbp' || order.status === 'awaiting-proof') && !cashProofOpen && (
                <div className="card meet-pay" data-testid="meet-pay">
                  <div className="meet-pay-head">
                    <QrCode size={16} /> <b>Оплата по СБП</b>
                  </div>
                  <div className="meet-pay-row">
                    <span>Перевод на номер</span>
                    <b data-testid="meet-pay-phone">{order.payPhone || order.contact}</b>
                  </div>
                  <div className="meet-pay-row">
                    <span>Банк получателя</span>
                    <b data-testid="meet-pay-bank">{order.payBank || 'любой банк'}</b>
                  </div>
                  <div className="meet-pay-row">
                    <span>Сумма</span>
                    <b>{order.currency}{eff.price.toLocaleString('ru-RU')}</b>
                  </div>
                  {order.proof?.image && order.status === 'awaiting-proof' ? (
                    <div className="proof-sent">
                      <img src={order.proof.image} alt="Отправленный скриншот" className="proof-image small" />
                      <span className="hint">Скриншот отправлен, ждём подтверждения продавца.</span>
                    </div>
                  ) : (
                    <button
                      className="btn btn-primary"
                      onClick={() => setCashProofOpen(true)}
                      data-testid="open-cash-proof"
                    >
                      <Camera size={16} /> Я перевёл(а) — приложить скриншот
                    </button>
                  )}
                </div>
              )}

              <div className="actions center">
                {order.status === 'requested' && (
                  <>
                    <button className="btn btn-ghost" disabled>
                      <Clock size={16} /> Ждём ответа продавца…
                    </button>
                    <button className="btn btn-ghost danger" onClick={cancelOrder} data-testid="order-cancel">
                      <X size={16} /> Отменить заявку
                    </button>
                  </>
                )}
                {order.status === 'offers' && (() => {
                  // Настройка продавца «когда получать деньги» определяет кнопки.
                  const payWhen = order.payWhen ?? 'any';
                  const showNow = payWhen !== 'meet' && order.payments.includes('sbp');
                  const showMeet = payWhen !== 'now' && (order.payments.includes('cash') || order.payments.includes('sbp'));
                  return (
                  <div className="pay-choice">
                    {showNow && (
                      <button
                        className="pay-choice-btn"
                        onClick={openCheckout}
                        data-testid="buyer-pay-sbp"
                      >
                        <span className="pay-choice-ico"><CreditCard size={20} /></span>
                        <span className="pay-choice-text">
                          <b>Оплатить сейчас по СБП</b>
                          <small>{order.currency}{eff.price.toLocaleString('ru-RU')} · перевод + скриншот</small>
                        </span>
                      </button>
                    )}
                    {showMeet && (
                      <button
                        className="pay-choice-btn"
                        onClick={() => {
                          void updateOrder(order.id, { status: 'confirmed', method: 'cash' });
                          setOrder({ ...order, status: 'confirmed', method: 'cash' });
                        }}
                        data-testid="buyer-pay-cash"
                      >
                        <span className="pay-choice-ico"><Banknote size={20} /></span>
                        <span className="pay-choice-text">
                          <b>Оплатить при встрече</b>
                          <small>{order.currency}{eff.price.toLocaleString('ru-RU')} · наличные или перевод</small>
                        </span>
                      </button>
                    )}
                    {!showNow && !showMeet && (
                      <p className="hint">Продавец не указал способы оплаты. Свяжитесь с ним: {order.contact}</p>
                    )}
                    <button className="btn btn-ghost danger" onClick={cancelOrder} data-testid="order-cancel-offered">
                      <X size={16} /> Отклонить предложение
                    </button>
                  </div>
                  );
                })()}
                {retry && (
                  <button
                    className="btn btn-primary"
                    onClick={() => setCashProofOpen(true)}
                    data-testid="buyer-proof-retry-btn"
                  >
                    <Upload size={16} /> Приложить скриншот заново
                  </button>
                )}
                <button className="btn btn-ghost" onClick={() => { setOrderId(null); setOrder(null); setStep(1); window.location.hash = ''; }}>
                  Новая заявка
                </button>
              </div>
            </div>
          </section>
          );
        })()}
        </BubbleTransition>
      </main>

      {step === 1 && (
        <div className="footer">
          <div className="footer-inner">
            <div className="summary">
              {selected.length > 0 && (
                <>
                  <b>{selected.length}</b> {plural(selected.length, 'комната', 'комнаты', 'комнат')}
                </>
              )}
              {selected.length > 0 && chosenWorks.length > 0 && <span className="dot">·</span>}
              {chosenWorks.length > 0 && (
                <>
                  <b>{chosenWorks.length}</b> {plural(chosenWorks.length, 'работа', 'работы', 'работ')}
                </>
              )}
              <span className="dot">·</span>
              <span className="summary-time">
                <b>≈ {fmtMin(totals.total)}</b>
                <small>время предполагаемое, в реальности может быть иначе</small>
              </span>
              {(selected.length > 0 || chosenWorks.length > 0) && (
                <>
                  <span className="dot">·</span>
                  <b>{currency}{Math.round(useFixed ? fixedPrice : totals.price).toLocaleString('ru-RU')}</b>
                </>
              )}
            </div>
            <button
              className="btn btn-primary"
              disabled={selected.length === 0 && chosenWorks.length === 0}
              onClick={() => setStep(2)}
              data-testid="next-1"
            >
              Далее <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="footer">
          <div className="footer-inner">
            <div className="summary">
              <b>{groupName}</b>
              <span className="dot">·</span>
              <b>всего ≈ {fmtMin(totals.total)}</b>
            </div>
            <div className="footer-actions">
              <button className="btn btn-ghost" onClick={() => setStep(1)}><ArrowLeft size={16} /> Назад</button>
              <button className="btn btn-primary" onClick={() => setStep(3)} data-testid="to-estimate">
                К смете <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="footer">
          <div className="footer-inner">
            <div className="summary">
              <b>{currency}{Math.round(useFixed ? fixedPrice : totals.price).toLocaleString('ru-RU')}</b>
              <span className="dot">·</span>
              <span className="summary-time">
                <b>≈ {fmtMin(totals.total)}</b>
                <small>время предполагаемое, в реальности может быть иначе</small>
              </span>
            </div>
            <div className="footer-actions">
              <button className="btn btn-ghost" onClick={() => setStep(2)}><ArrowLeft size={16} /> Назад</button>
              <button className="btn btn-primary" onClick={() => setStep(4)} data-testid="to-order">
                Оформить заказ <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="toast"><Info size={16} /> {toast}</div>}

      {checkoutOpen && order && (
        <Checkout
          id={order.id}
          price={order.offer?.price ?? order.price}
          currency={order.currency}
          minutes={order.offer?.minutes ?? order.minutes}
          brand={order.brand}
          contact={order.contact}
          payments={order.payments}
          payWhen={order.payWhen ?? 'any'}
          payPhone={order.payPhone}
          payBank={order.payBank}
          address={order.address}
          date={order.offer?.date ?? order.date}
          slot={order.offer?.slot ?? order.slot}
          onClose={() => setCheckoutOpen(false)}
          onChosen={(method) => {
            void updateOrder(order.id, { status: 'confirmed', method });
            setOrder({ ...order, status: 'confirmed', method });
          }}
          onProofSent={(method, image, note) => {
            const proof = { image, note, sentAt: Date.now() };
            void updateOrder(order.id, { status: 'awaiting-proof', method, proof });
            setOrder({ ...order, status: 'awaiting-proof', method, proof });
          }}
        />
      )}

      {/* Модалка: проверьте заявку перед отправкой */}
      {showConfirmModal && (
        <div className="modal-backdrop" onClick={() => setShowConfirmModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()} data-testid="confirm-modal">
            <h3>Проверьте заявку</h3>
            <p className="hint">Всё верно? Продавец увидит эти данные.</p>
            {confirmErrors.length > 0 && (
              <div className="modal-errors" data-testid="confirm-errors">
                {confirmErrors.map((e) => (
                  <div key={e}><AlertCircle size={13} /> {e}</div>
                ))}
              </div>
            )}
            <div className="modal-rows">
              <div><span>Дата и время</span><b>{fmtDateRu(date)}, {slot}</b></div>
              <div><span>Адрес</span><b className="wrap">{address || '—'}</b></div>
              <div><span>Имя</span><b>{clientName || '—'}</b></div>
              <div><span>Телефон</span><b>{clientPhone || '—'}</b></div>
              {comment.trim() && <div><span>Комментарий</span><b className="wrap pre">{comment.trim()}</b></div>}
              {wish.trim() && <div><span>Пожелания</span><b className="wrap pre">{wish.trim()}</b></div>}
              <div><span>Примерное время</span><b>≈ {fmtMin(totals.total)}</b></div>
              <div><span>{useFixed ? 'Фикс за уборку' : 'Цена'}</span><b>{currency}{Math.round(useFixed ? fixedPrice : totals.price).toLocaleString('ru-RU')}</b></div>
            </div>
            <div className="modal-actions">
              <button
                className="btn btn-ghost"
                onClick={() => setShowConfirmModal(false)}
                data-testid="confirm-back"
              >
                <ArrowLeft size={16} /> Исправить
              </button>
              {confirmErrors.length === 0 ? (
                <button
                  className="btn btn-primary"
                  onClick={submitRequest}
                  data-testid="confirm-send"
                >
                  <Check size={16} /> Всё верно, отправить
                </button>
              ) : (
                <button
                  className="btn btn-primary"
                  disabled
                  data-testid="confirm-send-disabled"
                >
                  Заполните все поля
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Модалка: подтверждение перевода — номер, банк, скриншот */}
      {cashProofOpen && order && (
        <div className="modal-backdrop" onClick={() => setCashProofOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()} data-testid="cash-proof-modal">
            <h3><Banknote size={18} /> Подтверждение перевода</h3>
            <p className="hint">Переведите сумму на номер и приложите скриншот — продавец проверит.</p>
            <div className="planet" data-testid="cash-proof-info">
              <div className="modal-rows">
                <div><span>Номер получателя</span><b>{order.payPhone || order.contact}</b></div>
                <div><span>Банк</span><b>{order.payBank || 'любой банк'}</b></div>
                <div><span>Сумма</span><b>{order.currency}{effPrice(order).toLocaleString('ru-RU')}</b></div>
              </div>
            </div>
            <label className="ff">
              <span>Скриншот перевода</span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => onProofFile(e.target.files?.[0])}
                data-testid="cash-proof-file"
              />
            </label>
            {cashProofImage && (
              <img src={cashProofImage} alt="Предпросмотр скриншота" className="proof-image" />
            )}
            <label className="ff">
              <span>Комментарий (необязательно)</span>
              <input
                value={cashProofNote}
                onChange={(e) => setCashProofNote(e.target.value)}
                placeholder="Например: перевёл 600 ₽ в 14:05"
                data-testid="cash-proof-note"
              />
            </label>
            <div className="modal-actions">
              <button className="btn btn-ghost" onClick={() => setCashProofOpen(false)}>
                Отмена
              </button>
              <button
                className="btn btn-primary"
                disabled={!cashProofImage}
                onClick={() => sendCashProof(order.method ?? 'cash')}
                data-testid="cash-proof-send"
              >
                <Upload size={16} /> Отправить продавцу
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function effPrice(o: Order): number {
  return o.offer?.price ?? o.price;
}
