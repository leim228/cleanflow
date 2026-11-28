export type ItemKind = 'surface' | 'plumbing' | 'glass' | 'textile' | 'appliance' | 'floor';

export type CatalogItem = {
  id: string;
  name: string;
  icon: string;
  kind: ItemKind;
  defaultCount: number;
  dims?: [number, number, number];
  surface?: number;
  baseMin: number;
  rate?: number;
};

export type RoomDef = {
  id: string;
  name: string;
  icon: string;
  area: number;
  tagline: string;
  items: CatalogItem[];
};

export type ItemState = { count: number; dims?: [number, number, number] };
export type RoomState = { area: number; items: Record<string, ItemState> };
export type Preset = { rooms: string[]; state: Record<string, RoomState> };

/** Скорость влажной уборки пола: 45 м²/ч */
export const FLOOR_RATE = 0.75;

export const DIRT = {
  light: { label: 'Лёгкое', k: 1 },
  medium: { label: 'Среднее', k: 1.25 },
  heavy: { label: 'Сильное', k: 1.6 },
} as const;

export const ROOMS: RoomDef[] = [
  {
    id: 'kitchen',
    name: 'Кухня',
    icon: 'kitchen',
    area: 12,
    tagline: 'жир и поверхности',
    items: [
      { id: 'stove', name: 'Плита', icon: 'flame', kind: 'appliance', defaultCount: 1, dims: [0.6, 0.85, 0.6], baseMin: 5, rate: 0.4 },
      { id: 'k-table', name: 'Обеденный стол', icon: 'table', kind: 'surface', defaultCount: 1, dims: [1.2, 0.75, 0.8], baseMin: 2, rate: 0.55 },
      { id: 'k-chair', name: 'Стул', icon: 'chair', kind: 'surface', defaultCount: 4, surface: 0.5, baseMin: 1, rate: 0.6 },
      { id: 'fridge', name: 'Холодильник', icon: 'fridge', kind: 'appliance', defaultCount: 1, dims: [0.7, 1.8, 0.7], baseMin: 3, rate: 0.5 },
      { id: 'sink', name: 'Мойка', icon: 'sink', kind: 'plumbing', defaultCount: 1, surface: 0.8, baseMin: 4, rate: 0.4 },
      { id: 'apron', name: 'Фартук и стены', icon: 'brush', kind: 'surface', defaultCount: 1, surface: 2.5, baseMin: 3, rate: 0.6 },
    ],
  },
  {
    id: 'bathroom',
    name: 'Ванная',
    icon: 'bath',
    area: 6,
    tagline: 'сантехника и плитка',
    items: [
      { id: 'basin', name: 'Раковина', icon: 'basin', kind: 'plumbing', defaultCount: 1, surface: 0.6, baseMin: 4, rate: 0.4 },
      { id: 'toilet', name: 'Унитаз', icon: 'toilet', kind: 'plumbing', defaultCount: 1, surface: 0.8, baseMin: 5, rate: 0.4 },
      { id: 'bath', name: 'Ванна', icon: 'bath', kind: 'plumbing', defaultCount: 1, dims: [1.7, 0.6, 0.75], baseMin: 6, rate: 0.5 },
      { id: 'shower', name: 'Душевая кабина', icon: 'shower', kind: 'plumbing', defaultCount: 1, dims: [0.9, 2, 0.9], baseMin: 5, rate: 0.4 },
      { id: 'mirror', name: 'Зеркало', icon: 'mirror', kind: 'glass', defaultCount: 1, surface: 0.8, baseMin: 2, rate: 0.8 },
      { id: 'tile', name: 'Плитка стен', icon: 'tile', kind: 'surface', defaultCount: 1, surface: 4, baseMin: 4, rate: 0.5 },
      { id: 'textile', name: 'Полотенца и текстиль', icon: 'textile', kind: 'textile', defaultCount: 1, surface: 1.2, baseMin: 2, rate: 0.5 },
    ],
  },
  {
    id: 'bedroom',
    name: 'Спальня',
    icon: 'bed',
    area: 16,
    tagline: 'кровать, шкаф, пыль',
    items: [
      { id: 'bed', name: 'Кровать', icon: 'bed', kind: 'textile', defaultCount: 1, dims: [1.6, 0.6, 2], baseMin: 5, rate: 0.5 },
      { id: 'wardrobe', name: 'Шкаф', icon: 'wardrobe', kind: 'surface', defaultCount: 1, dims: [1.8, 2.2, 0.6], baseMin: 3, rate: 0.55 },
      { id: 'nightstand', name: 'Тумба', icon: 'nightstand', kind: 'surface', defaultCount: 2, dims: [0.5, 0.6, 0.45], baseMin: 1.5, rate: 0.55 },
      { id: 'dresser', name: 'Комод', icon: 'dresser', kind: 'surface', defaultCount: 1, dims: [1, 0.9, 0.5], baseMin: 2, rate: 0.55 },
      { id: 'b-mirror', name: 'Зеркало', icon: 'mirror', kind: 'glass', defaultCount: 1, surface: 0.8, baseMin: 2, rate: 0.8 },
      { id: 'rug', name: 'Ковёр', icon: 'rug', kind: 'floor', defaultCount: 1, dims: [2, 0.02, 3], baseMin: 3, rate: 0.9 },
    ],
  },
  {
    id: 'living',
    name: 'Гостиная',
    icon: 'sofa',
    area: 24,
    tagline: 'диван, полки, окна',
    items: [
      { id: 'sofa', name: 'Диван', icon: 'sofa', kind: 'textile', defaultCount: 1, dims: [2.1, 0.9, 0.95], baseMin: 4, rate: 0.55 },
      { id: 'armchair', name: 'Кресло', icon: 'armchair', kind: 'textile', defaultCount: 1, dims: [0.9, 0.95, 0.9], baseMin: 2.5, rate: 0.55 },
      { id: 'coffee', name: 'Журнальный стол', icon: 'coffee', kind: 'surface', defaultCount: 1, dims: [1, 0.45, 0.6], baseMin: 1.5, rate: 0.6 },
      { id: 'tv', name: 'ТВ-тумба', icon: 'tv', kind: 'surface', defaultCount: 1, dims: [1.6, 0.5, 0.4], baseMin: 2, rate: 0.55 },
      { id: 'shelf', name: 'Стеллаж', icon: 'shelf', kind: 'surface', defaultCount: 1, dims: [1.2, 1.8, 0.35], baseMin: 4, rate: 0.5 },
      { id: 'l-window', name: 'Окно', icon: 'window', kind: 'glass', defaultCount: 1, surface: 1.5, baseMin: 5, rate: 0.7 },
    ],
  },
  {
    id: 'office',
    name: 'Офис',
    icon: 'office',
    area: 30,
    tagline: 'столы, техника, полы',
    items: [
      { id: 'desk', name: 'Рабочий стол', icon: 'desk', kind: 'surface', defaultCount: 1, dims: [1.4, 0.75, 0.7], baseMin: 2, rate: 0.55 },
      { id: 'o-chair', name: 'Офисное кресло', icon: 'officeChair', kind: 'textile', defaultCount: 2, surface: 1, baseMin: 1.5, rate: 0.55 },
      { id: 'o-shelf', name: 'Стеллаж', icon: 'shelf', kind: 'surface', defaultCount: 1, dims: [1.2, 1.8, 0.35], baseMin: 4, rate: 0.5 },
      { id: 'tech', name: 'Техника', icon: 'tech', kind: 'appliance', defaultCount: 3, surface: 0.5, baseMin: 1.5, rate: 0.7 },
      { id: 'cooler', name: 'Кулер', icon: 'cooler', kind: 'appliance', defaultCount: 1, surface: 0.6, baseMin: 2, rate: 0.6 },
      { id: 'o-window', name: 'Окно', icon: 'window', kind: 'glass', defaultCount: 1, surface: 1.5, baseMin: 5, rate: 0.7 },
      { id: 'o-box', name: 'Коробки и хлам', icon: 'box', kind: 'surface', defaultCount: 1, surface: 1, baseMin: 3, rate: 0.5 },
    ],
  },
];

export function itemsFor(roomId: string, customs: Record<string, CatalogItem[]> = {}): CatalogItem[] {
  const room = ROOMS.find((r) => r.id === roomId);
  if (!room) return [];
  return [...room.items, ...(customs[roomId] ?? [])];
}

/**
 * Что именно нужно сделать с объектом — короткая инструкция для исполнителя.
 * Показывается в списке объектов, чтобы было понятно, что делать.
 */
export const TASKS: Record<string, string> = {
  stove: 'Снять решётки, обезжирить варочную панель и ручки',
  'k-table': 'Протереть столешницу, ножки и края',
  'k-chair': 'Протереть сиденья, спинки и ножки',
  fridge: 'Протереть корпус, ручки и уплотнители снаружи',
  sink: 'Почистить чашу, смеситель и слив',
  apron: 'Обезжирить фартук и стены у плиты',
  basin: 'Почистить чашу, кран и слив',
  toilet: 'Вымыть с дезинфекцией, включая бачок и швы',
  bath: 'Вымыть чашу, борта и слив, снять налёт',
  shower: 'Вымыть кабину, стекло и поддон, прочистить слив',
  mirror: 'Вымыть стекло без разводов, протереть раму',
  tile: 'Вымыть плитку и швы от налёта',
  textile: 'Заменить полотенца, простирать и развесить',
  bed: 'Сменить постельное бельё и заправить кровать',
  wardrobe: 'Протереть фасады, ручки и полки внутри',
  nightstand: 'Протереть столешницу, ящики и ручки',
  dresser: 'Протереть фасады и столешницу, выдвинуть ящики',
  'b-mirror': 'Вымыть стекло без разводов',
  rug: 'Пропылесосить и почистить пятна',
  sofa: 'Пропылесосить сиденья, спинку и щели под подушками',
  armchair: 'Пропылесосить обивку и щели',
  coffee: 'Протереть столешницу и полки',
  tv: 'Протереть тумбу и экран сухой салфеткой',
  shelf: 'Протереть полки и убрать пыль с предметов',
  'l-window': 'Вымыть стёкла, рамы и подоконник',
  desk: 'Протереть столешницу и края, убрать пыль',
  'o-chair': 'Пропылесосить сиденье и спинку',
  'o-shelf': 'Протереть полки и папки от пыли',
  tech: 'Протереть корпуса и экраны, обдуть клавиатуру',
  cooler: 'Протереть корпус и поддон',
  'o-window': 'Вымыть стёкла, рамы и подоконник',
  'o-box': 'Собрать мусор, вынести и протереть полки',
};

const TASK_BY_KIND: Record<ItemKind, string> = {
  surface: 'Протереть поверхность и убрать пыль',
  plumbing: 'Почистить и продезинфицировать',
  glass: 'Вымыть стекло без разводов',
  textile: 'Пропылесосить и освежить текстиль',
  appliance: 'Протереть корпус и панели',
  floor: 'Пропылесосить и почистить',
};

/** Описание задачи для объекта: своё для известных, общее — по типу. */
export function taskOf(item: CatalogItem): string {
  return TASKS[item.id] ?? TASK_BY_KIND[item.kind] ?? 'Убрать и протереть';
}

/** Площадь доступных для обработки поверхностей, м² */
export function surfaceOf(item: CatalogItem, dims?: [number, number, number]): number {
  const d = dims ?? item.dims;
  if (!d) return item.surface ?? 1;
  const [w, h, dd] = d;
  if (item.kind === 'floor') return Math.max(0.2, w * dd);
  return Math.max(0.05, 2 * (w * h + w * dd + h * dd) * 0.4);
}

export function itemMinutes(item: CatalogItem, count: number, dims?: [number, number, number]): number {
  const area = surfaceOf(item, dims);
  const rate = item.rate ?? 0.55;
  return (item.baseMin + area / rate) * count;
}

/**
 * Время объекта по скорости продавца: сколько м²/час он обрабатывает.
 * surface — скорость по поверхностям, floor — по полам.
 */
export function itemMinutesAtSpeed(
  item: CatalogItem,
  count: number,
  dims: [number, number, number] | undefined,
  speed: { floor: number; surface: number }
): number {
  const area = surfaceOf(item, dims);
  const perHour = item.kind === 'floor' ? speed.floor : speed.surface;
  const base = item.baseMin * count;
  return base + (area * count * 60) / Math.max(1, perHour);
}

/** Время мытья пола по площади и скорости продавца, минуты. */
export function floorMinutes(area: number, speed: { floor: number; surface: number }): number {
  return (area * 60) / Math.max(1, speed.floor);
}

export function fmtMin(min: number): string {
  const m = Math.round(min);
  if (m < 60) return `${m} мин`;
  const h = Math.floor(m / 60);
  const mm = m % 60;
  return mm ? `${h} ч ${mm} мин` : `${h} ч`;
}

export function plural(n: number, one: string, few: string, many: string): string {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return few;
  return many;
}

export function makePreset(roomIds: string[]): Preset {
  const state: Record<string, RoomState> = {};
  for (const id of roomIds) {
    const room = ROOMS.find((r) => r.id === id);
    if (!room) continue;
    const items: Record<string, ItemState> = {};
    for (const it of room.items.slice(0, 4)) items[it.id] = { count: it.defaultCount };
    state[id] = { area: room.area, items };
  }
  return { rooms: roomIds, state };
}
