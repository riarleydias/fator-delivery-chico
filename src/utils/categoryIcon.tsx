import { Sandwich, Pizza, Flame, CupSoda, ImageOff, type LucideIcon } from 'lucide-react';
import type { CategoryId } from '../types/menu';

export const CATEGORY_ICON: Record<CategoryId, LucideIcon> = {
  lanches: Sandwich,
  sanduiches: Sandwich,
  pasteis: Pizza,
  espetinhos: Flame,
  bebidas: CupSoda,
};

export function categoryIcon(categoryId: string): LucideIcon {
  return CATEGORY_ICON[categoryId as CategoryId] ?? ImageOff;
}
