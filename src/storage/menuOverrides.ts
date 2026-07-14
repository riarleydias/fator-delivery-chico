import { STORAGE_KEYS } from './keys';
import { readLocal, writeLocal } from './local';

export interface MenuOverride {
  available?: boolean;
  featured?: boolean;
}

export type MenuOverrides = Record<string, MenuOverride>;

export function getMenuOverrides(): MenuOverrides {
  return readLocal(STORAGE_KEYS.menuOverrides, {});
}

export function setMenuOverride(productId: string, patch: MenuOverride): void {
  const current = getMenuOverrides();
  writeLocal(STORAGE_KEYS.menuOverrides, { ...current, [productId]: { ...current[productId], ...patch } });
}
