import type { Product } from '../types/menu';
import type { CartAddonSelection, CartItem } from '../types/order';
import { getAddonGroup } from '../data/addonGroups';

export interface ProductSelection {
  variants: Record<string, string>; // groupId -> optionId
  addonOptionIds: string[]; // ids das opções de adicional marcadas (de todos os grupos do produto)
  quantity: number;
  note?: string;
}

export function computeVariantLabel(product: Product, variants: Record<string, string>): string {
  return product.variantGroups
    .map((g) => {
      const optId = variants[g.id];
      const opt = g.options.find((o) => o.id === optId);
      return opt ? opt.label : null;
    })
    .filter(Boolean)
    .join(' · ');
}

export function computeUnitPrice(product: Product, variants: Record<string, string>, addonOptionIds: string[]): number {
  let base = product.basePrice;
  for (const group of product.variantGroups) {
    const optId = variants[group.id];
    const opt = group.options.find((o) => o.id === optId);
    if (opt && typeof opt.price === 'number') {
      base = opt.price;
    }
  }
  const addonsTotal = collectAddonSelections(product, addonOptionIds).reduce((sum, a) => sum + a.price, 0);
  return base + addonsTotal;
}

export function collectAddonSelections(product: Product, addonOptionIds: string[]): CartAddonSelection[] {
  const selections: CartAddonSelection[] = [];
  for (const groupId of product.addonGroupIds) {
    const group = getAddonGroup(groupId);
    if (!group) continue;
    for (const opt of group.options) {
      if (addonOptionIds.includes(opt.id)) {
        selections.push({ groupId: group.id, optionId: opt.id, name: opt.name, price: opt.price });
      }
    }
  }
  return selections;
}

export function isSelectionComplete(product: Product, variants: Record<string, string>): boolean {
  return product.variantGroups.every((g) => !g.required || Boolean(variants[g.id]));
}

export function cartSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
}

export function cartHasAlcohol(items: CartItem[]): boolean {
  return items.some((item) => item.alcohol);
}
