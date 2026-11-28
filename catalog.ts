import { ROOMS, type CatalogItem } from './data';

export type Category = { id: string; name: string; icon: string; tagline: string };

export const CATEGORIES: Category[] = [
  { id: 'floor', name: 'Полы и ковры', icon: 'rug', tagline: 'ковры, покрытия' },
  { id: 'soft', name: 'Мягкая мебель', icon: 'sofa', tagline: 'диваны, кровати' },
  { id: 'table', name: 'Столы и стулья', icon: 'table', tagline: 'столы, кресла' },
  { id: 'storage', name: 'Хранение', icon: 'wardrobe', tagline: 'шкафы, полки' },
  { id: 'plumbing', name: 'Сантехника', icon: 'bath', tagline: 'ванна, унитаз' },
  { id: 'appliance', name: 'Техника', icon: 'flame', tagline: 'плита, техника' },
  { id: 'glass', name: 'Окна и зеркала', icon: 'window', tagline: 'стекло, рамы' },
  { id: 'textile', name: 'Текстиль', icon: 'textile', tagline: 'полотенца, бельё' },
  { id: 'walls', name: 'Стены и плитка', icon: 'tile', tagline: 'фартук, плитка' },
];

const BY_ID: Record<string, string> = {
  stove: 'appliance',
  fridge: 'appliance',
  tech: 'appliance',
  cooler: 'appliance',
  'k-table': 'table',
  'k-chair': 'table',
  coffee: 'table',
  desk: 'table',
  sink: 'plumbing',
  basin: 'plumbing',
  toilet: 'plumbing',
  bath: 'plumbing',
  shower: 'plumbing',
  mirror: 'glass',
  'b-mirror': 'glass',
  'l-window': 'glass',
  'o-window': 'glass',
  textile: 'textile',
  bed: 'soft',
  sofa: 'soft',
  armchair: 'soft',
  'o-chair': 'soft',
  wardrobe: 'storage',
  nightstand: 'storage',
  dresser: 'storage',
  shelf: 'storage',
  'o-shelf': 'storage',
  tv: 'storage',
  'o-box': 'storage',
  rug: 'floor',
  apron: 'walls',
  tile: 'walls',
};

export function categoryOf(item: CatalogItem): string {
  const byId = BY_ID[item.id];
  if (byId) return byId;
  switch (item.kind) {
    case 'floor':
      return 'floor';
    case 'plumbing':
      return 'plumbing';
    case 'glass':
      return 'glass';
    case 'textile':
      return 'textile';
    case 'appliance':
      return 'appliance';
    default:
      return 'storage';
  }
}

/** Плоский каталог без повторов по названию */
export const DIRECT_ITEMS: CatalogItem[] = (() => {
  const seen = new Set<string>();
  const out: CatalogItem[] = [];
  for (const room of ROOMS) {
    for (const item of room.items) {
      if (seen.has(item.name)) continue;
      seen.add(item.name);
      out.push(item);
    }
  }
  return out;
})();

export function itemsByCategory(catId: string): CatalogItem[] {
  return DIRECT_ITEMS.filter((item) => categoryOf(item) === catId);
}

export function categoryName(catId: string): string {
  return CATEGORIES.find((c) => c.id === catId)?.name ?? 'Объекты';
}
