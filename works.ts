// Отдельный список работ: то, что не привязано к конкретному предмету —
// вытереть пыль, вымыть полы, вынести мусор и т. п.
// Время указано за одну единицу (комната / штука / м² / комплект).

export type WorkUnit = 'комната' | 'шт' | 'м²' | 'комплект';

export type WorkDef = {
  id: string;
  name: string;
  icon: string;
  unit: WorkUnit;
  minutes: number;
  defaultCount: number;
  hint: string;
};

export type WorkState = { count: number; minutes: number };

export const WORKS: WorkDef[] = [
  {
    id: 'dust',
    name: 'Пыль',
    icon: 'dust',
    unit: 'комната',
    minutes: 12,
    defaultCount: 1,
    hint: 'полки, окна, техника',
  },
  {
    id: 'floors',
    name: 'Полы',
    icon: 'floor',
    unit: 'м²',
    minutes: 1.4,
    defaultCount: 20,
    hint: 'мытьё с моющим',
  },
  {
    id: 'trash',
    name: 'Мусор',
    icon: 'trash',
    unit: 'комната',
    minutes: 7,
    defaultCount: 1,
    hint: 'собрать, вынести',
  },
  {
    id: 'dishes',
    name: 'Посуда',
    icon: 'dishes',
    unit: 'комплект',
    minutes: 9,
    defaultCount: 1,
    hint: 'раковина, столешница',
  },
  {
    id: 'windows',
    name: 'Окна',
    icon: 'window',
    unit: 'шт',
    minutes: 14,
    defaultCount: 1,
    hint: 'стёкла, подоконник',
  },
  {
    id: 'kitchen',
    name: 'Кухня',
    icon: 'flame',
    unit: 'шт',
    minutes: 22,
    defaultCount: 1,
    hint: 'плита, вытяжка',
  },
  {
    id: 'bed',
    name: 'Кровать',
    icon: 'bed',
    unit: 'шт',
    minutes: 7,
    defaultCount: 1,
    hint: 'сменить бельё',
  },
  {
    id: 'ironing',
    name: 'Глажка',
    icon: 'textile',
    unit: 'комплект',
    minutes: 11,
    defaultCount: 1,
    hint: 'бельё, одежда',
  },
  {
    id: 'balcony',
    name: 'Балкон',
    icon: 'box',
    unit: 'шт',
    minutes: 26,
    defaultCount: 1,
    hint: 'подмести, протереть',
  },
];

export function workById(id: string): WorkDef | undefined {
  return WORKS.find((w) => w.id === id);
}

/** Своя работа: тот же формат, но без фиксированного id. */
export function makeCustomWork(name: string, minutes: number): WorkDef {
  return {
    id: `work-${Date.now().toString(36)}`,
    name,
    icon: 'custom',
    unit: 'шт',
    minutes: Math.max(1, Math.round(minutes) || 1),
    defaultCount: 1,
    hint: 'свой вариант',
  };
}
