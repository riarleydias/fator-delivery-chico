export type ImageStatus = 'final' | 'temporary' | 'missing';

export type CategoryId =
  | 'lanches'
  | 'sanduiches'
  | 'pasteis'
  | 'espetinhos'
  | 'bebidas';

export interface Category {
  id: CategoryId;
  name: string;
  description: string;
}

/** Subgrupo interno de bebidas — não vira categoria própria na navegação principal. */
export interface BeverageSubgroup {
  id: string;
  name: string;
}

export interface VariantOption {
  id: string;
  label: string;
  /** Preço final quando esta variação é escolhida (produto de preço variável) ou undefined = usa basePrice do produto. */
  price?: number;
  /** true quando o valor ainda não foi confirmado com o Chico (ex.: preço ilegível na foto do cardápio). */
  priceProvisional?: boolean;
}

export interface VariantGroup {
  id: string;
  name: string;
  required: boolean;
  options: VariantOption[];
}

export interface AddonOption {
  id: string;
  name: string;
  price: number;
}

export interface AddonGroup {
  id: string;
  name: string;
  min: number;
  max: number | null;
  options: AddonOption[];
}

export type BeverageAlcoholLevel = 'none' | 'alcoholic';

export interface Product {
  id: string;
  categoryId: CategoryId;
  subgroupId?: string;
  name: string;
  shortDescription: string;
  fullDescription?: string;
  /** Usado quando o produto não tem variação de preço (variantGroups vazio). */
  basePrice: number;
  basePriceProvisional?: boolean;
  image?: string;
  imageStatus: ImageStatus;
  available: boolean;
  featured: boolean;
  variantGroups: VariantGroup[];
  addonGroupIds: string[];
  alcohol: BeverageAlcoholLevel;
  /** Nota livre de pendência/observação, exibida no admin, nunca ao cliente. */
  internalNote?: string;
}
