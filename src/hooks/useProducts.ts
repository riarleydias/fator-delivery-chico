import { useEffect, useState } from 'react';
import type { Product } from '../types/menu';
import { products as baseProducts, getProduct as getBaseProduct } from '../data/menu';
import { getMenuOverrides } from '../storage/menuOverrides';
import { STORAGE_KEYS } from '../storage/keys';
import { subscribeLocal } from '../storage/local';

function applyOverrides(product: Product, overrides: ReturnType<typeof getMenuOverrides>): Product {
  const patch = overrides[product.id];
  if (!patch) return product;
  return { ...product, ...patch };
}

export function useEffectiveProducts(): Product[] {
  const [, setTick] = useState(0);

  useEffect(() => subscribeLocal(STORAGE_KEYS.menuOverrides, () => setTick((t) => t + 1)), []);

  const overrides = getMenuOverrides();
  return baseProducts.map((p) => applyOverrides(p, overrides));
}

export function useEffectiveProduct(id: string | undefined): Product | undefined {
  const [, setTick] = useState(0);

  useEffect(() => subscribeLocal(STORAGE_KEYS.menuOverrides, () => setTick((t) => t + 1)), []);

  if (!id) return undefined;
  const base = getBaseProduct(id);
  if (!base) return undefined;
  return applyOverrides(base, getMenuOverrides());
}
