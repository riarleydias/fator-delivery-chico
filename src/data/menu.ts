import type { Product, VariantGroup } from '../types/menu';

/**
 * Fonte: Documento 02 v2 (vault/FATOR/Produtos/FATOR-Delivery-Essential/implantacoes/Chico/
 * 02_INVENTARIO_MODELAGEM_CARDAPIO_CHICO.md), preços reais confirmados pelo cardápio físico
 * do Chico recebido em 2026-07-14. Itens marcados `priceProvisional`/`basePriceProvisional`
 * ainda não têm preço confirmado — ver Documento 04, tópicos 10-12.
 */

const hamburguerTipo = (precoTradicional: number, precoArtesanal: number): VariantGroup => ({
  id: 'tipo-hamburguer',
  name: 'Tipo de hambúrguer',
  required: true,
  options: [
    { id: 'tradicional', label: 'Tradicional', price: precoTradicional },
    { id: 'artesanal', label: 'Artesanal', price: precoArtesanal },
  ],
});

const saborPastel: VariantGroup = {
  id: 'sabor-pastel',
  name: 'Sabor',
  required: true,
  options: [
    { id: 'carne', label: 'Carne', price: 18 },
    { id: 'frango', label: 'Frango', price: 18 },
    { id: 'queijo', label: 'Queijo', price: 18 },
    { id: 'pizza', label: 'Pizza (mussarela, presunto, milho e orégano)', price: 18 },
    { id: 'calabresa', label: 'Calabresa (calabresa, cebola, mussarela e orégano)', price: 18 },
    { id: 'atum', label: 'Atum (mussarela, atum e orégano)', price: 18 },
    { id: 'banana', label: 'Banana (mussarela, banana e canela)', price: 18 },
    { id: 'carne-queijo', label: 'Carne e queijo', price: 21 },
    { id: 'frango-catupiry', label: 'Frango c/ Catupiry', price: 21 },
    { id: 'frango-palmito', label: 'Frango c/ palmito', price: 21 },
    { id: 'carne-gairoba', label: 'Carne e Gairoba', price: 21 },
    { id: 'palmito', label: 'Palmito', price: 21 },
    { id: 'carne-jilo', label: 'Carne com jiló', price: 21 },
    { id: 'romeu-julieta', label: 'Romeu e Julieta (queijo e goiabada)', price: 21 },
    { id: 'chocolate', label: 'Chocolate (Nutella)', price: 21 },
    { id: 'camarao', label: 'Camarão', price: 23 },
  ],
};

const saborEspetinho: VariantGroup = {
  id: 'sabor-espetinho',
  name: 'Sabor',
  required: true,
  options: [
    { id: 'almondega-bacon', label: 'Almôndega c/ bacon', price: 13 },
    { id: 'carne-porco', label: 'Carne de porco', price: 13 },
    { id: 'carne-vaca', label: 'Carne de vaca', price: 13 },
    { id: 'contrafile', label: 'Contrafilé', price: 13 },
    { id: 'coracao', label: 'Coração', price: 13 },
    { id: 'file-tilapia', label: 'Filé de tilápia', price: 13 },
    { id: 'franbacon', label: 'Franbacon (frango com bacon)', price: 13 },
    { id: 'kafta-frango', label: 'Kafta de frango', price: 13 },
    { id: 'kafta-peixe', label: 'Kafta de peixe', price: 13 },
    { id: 'kafta-vaca', label: 'Kafta de vaca', price: 13 },
    { id: 'kafta-kibe', label: 'Kafta de kibe', price: 13 },
    { id: 'linguica-pimenta', label: 'Linguiça c/ pimenta', price: 13 },
    { id: 'linguica-sem-pimenta', label: 'Linguiça sem pimenta', price: 13 },
    { id: 'panceta', label: 'Panceta', price: 13 },
    { id: 'cupim', label: 'Cupim', price: 13 },
    { id: 'queijo-esp', label: 'Queijo', price: 13.5 },
    { id: 'queijo-azeitona', label: 'Queijo c/ azeitona', price: 13.5 },
    { id: 'queijo-bacon', label: 'Queijo c/ bacon', price: 13.5 },
    { id: 'queijo-damasco', label: 'Queijo c/ damasco', price: 13.5 },
    { id: 'queijo-goiabada', label: 'Queijo com goiabada', price: 13.5 },
    { id: 'tulipa', label: 'Tulipa', price: 13.5 },
    { id: 'file-mignon-bacon', label: 'Filé mignon c/ bacon', price: 14 },
    { id: 'picanha', label: 'Picanha', price: 15 },
  ],
};

export const products: Product[] = [
  // ---------- LANCHES ----------
  {
    id: 'truckao',
    categoryId: 'lanches',
    name: 'Truckão',
    shortDescription: 'Hambúrguer duplo, com bacon, ovo, salsicha e presunto — o mais robusto da casa.',
    fullDescription: 'Pão, 2 hambúrgueres, bacon, 2 ovos, salsicha, presunto, mussarela, milho, alface, tomate, batata palha e maionese.',
    basePrice: 27,
    imageStatus: 'missing',
    available: true,
    featured: true,
    variantGroups: [hamburguerTipo(27, 34)],
    addonGroupIds: ['addon-lanches'],
    alcohol: 'none',
  },
  {
    id: 'truck-premium',
    categoryId: 'lanches',
    name: 'Truck Premium',
    shortDescription: 'Hambúrguer completo com bacon, ovo e presunto.',
    fullDescription: 'Pão, hambúrguer, bacon, ovo, presunto, mussarela, milho, alface, tomate, batata palha e maionese.',
    basePrice: 21,
    imageStatus: 'missing',
    available: true,
    featured: true,
    variantGroups: [hamburguerTipo(21, 24)],
    addonGroupIds: ['addon-lanches'],
    alcohol: 'none',
  },
  {
    id: 'truckinho',
    categoryId: 'lanches',
    name: 'Truckinho',
    shortDescription: 'Versão mais enxuta do Truck Premium, com presunto e mussarela.',
    fullDescription: 'Pão, hambúrguer, presunto, mussarela, alface, tomate, batata palha e maionese.',
    basePrice: 18,
    imageStatus: 'missing',
    available: true,
    featured: false,
    variantGroups: [hamburguerTipo(18, 20)],
    addonGroupIds: ['addon-lanches'],
    alcohol: 'none',
  },
  {
    id: 'truck-kids',
    categoryId: 'lanches',
    name: 'Truck Kids',
    shortDescription: 'Porção simples, pensada para o público infantil — pão, hambúrguer, mussarela e maionese.',
    fullDescription: 'Pão, hambúrguer, mussarela e maionese.',
    basePrice: 12,
    imageStatus: 'missing',
    available: true,
    featured: false,
    variantGroups: [hamburguerTipo(12, 14)],
    addonGroupIds: ['addon-lanches'],
    alcohol: 'none',
    internalNote: 'Documento 04, tópico 13: confirmar se todo o grupo de adicionais de lanches deve valer para uma porção infantil.',
  },
  {
    id: 'truck-vegetariano',
    categoryId: 'lanches',
    name: 'Truck Vegetariano',
    shortDescription: 'Sem carne — pão, ovo, mussarela e cheddar.',
    fullDescription: 'Pão, 2 ovos, mussarela, cheddar, alface, tomate, milho, batata-palha e maionese.',
    basePrice: 24,
    imageStatus: 'missing',
    available: true,
    featured: false,
    variantGroups: [],
    addonGroupIds: ['addon-lanches'],
    alcohol: 'none',
    internalNote: 'Documento 04, tópico 13: confirmar se algum adicional de origem animal deveria ficar restrito por padrão.',
  },

  // ---------- SANDUÍCHES NO PÃO FRANCÊS ----------
  {
    id: 'file-mignon-especial',
    categoryId: 'sanduiches',
    name: 'Filé mignon especial',
    shortDescription: 'Pão francês com filé mignon, mussarela, ovo, tomate e alface.',
    fullDescription: 'Pão francês, filé mignon, tomate, alface, mussarela e ovo.',
    basePrice: 36,
    imageStatus: 'missing',
    available: true,
    featured: true,
    variantGroups: [],
    addonGroupIds: ['addon-sanduiches'],
    alcohol: 'none',
  },
  {
    id: 'lombo-suino',
    categoryId: 'sanduiches',
    name: 'Lombo suíno',
    shortDescription: 'Pão francês com lombo suíno, mussarela, ovo, tomate e alface.',
    fullDescription: 'Pão francês, lombo suíno, tomate, alface, mussarela e ovo.',
    basePrice: 32,
    imageStatus: 'missing',
    available: true,
    featured: false,
    variantGroups: [],
    addonGroupIds: ['addon-sanduiches'],
    alcohol: 'none',
  },

  // ---------- PASTEL ----------
  {
    id: 'pastel',
    categoryId: 'pasteis',
    name: 'Pastel',
    shortDescription: 'Escolha o recheio — massa crocante, feita na hora.',
    basePrice: 18,
    imageStatus: 'missing',
    available: true,
    featured: true,
    variantGroups: [saborPastel],
    addonGroupIds: ['addon-pasteis'],
    alcohol: 'none',
  },

  // ---------- ESPETINHO ----------
  {
    id: 'espetinho',
    categoryId: 'espetinhos',
    name: 'Espetinho',
    shortDescription: 'Escolha o sabor — espetinho feito na hora.',
    basePrice: 13,
    imageStatus: 'missing',
    available: true,
    featured: true,
    variantGroups: [saborEspetinho],
    addonGroupIds: [],
    alcohol: 'none',
    internalNote: 'Documento 04, tópico 04: confirmar se o horário anunciado na placa de Espetinhos (seg-sex 8h-17h/sáb 8h-14h) é uma operação separada da venda no cardápio do truck.',
  },

  // ---------- BEBIDAS ----------
  // Cerveja — Lata
  { id: 'cerveja-lata-amstel', categoryId: 'bebidas', subgroupId: 'cerveja-lata', name: 'Amstel (lata)', shortDescription: 'Cerveja lata.', basePrice: 6.5, imageStatus: 'missing', available: true, featured: false, variantGroups: [], addonGroupIds: [], alcohol: 'alcoholic' },
  { id: 'cerveja-lata-brahma', categoryId: 'bebidas', subgroupId: 'cerveja-lata', name: 'Brahma (lata)', shortDescription: 'Cerveja lata.', basePrice: 6.5, imageStatus: 'missing', available: true, featured: false, variantGroups: [], addonGroupIds: [], alcohol: 'alcoholic' },
  { id: 'cerveja-lata-original', categoryId: 'bebidas', subgroupId: 'cerveja-lata', name: 'Original (lata)', shortDescription: 'Cerveja lata.', basePrice: 7, imageStatus: 'missing', available: true, featured: false, variantGroups: [], addonGroupIds: [], alcohol: 'alcoholic' },
  { id: 'cerveja-lata-kaiser', categoryId: 'bebidas', subgroupId: 'cerveja-lata', name: 'Kaiser (lata)', shortDescription: 'Cerveja lata.', basePrice: 6, imageStatus: 'missing', available: true, featured: false, variantGroups: [], addonGroupIds: [], alcohol: 'alcoholic' },
  { id: 'cerveja-lata-skol', categoryId: 'bebidas', subgroupId: 'cerveja-lata', name: 'Skol (lata)', shortDescription: 'Cerveja lata.', basePrice: 6.5, imageStatus: 'missing', available: true, featured: false, variantGroups: [], addonGroupIds: [], alcohol: 'alcoholic' },
  { id: 'cerveja-lata-antarctica', categoryId: 'bebidas', subgroupId: 'cerveja-lata', name: 'Antarctica (lata)', shortDescription: 'Cerveja lata.', basePrice: 6.5, imageStatus: 'missing', available: true, featured: false, variantGroups: [], addonGroupIds: [], alcohol: 'alcoholic' },
  { id: 'cerveja-lata-brahma-zero', categoryId: 'bebidas', subgroupId: 'cerveja-lata', name: 'Brahma Zero (lata, sem álcool)', shortDescription: 'Cerveja sem álcool.', basePrice: 7, imageStatus: 'missing', available: true, featured: false, variantGroups: [], addonGroupIds: [], alcohol: 'none' },

  // Cerveja — Garrafa
  { id: 'cerveja-garrafa-brahma', categoryId: 'bebidas', subgroupId: 'cerveja-garrafa', name: 'Brahma 600ml', shortDescription: 'Cerveja garrafa 600ml.', basePrice: 13, imageStatus: 'missing', available: true, featured: false, variantGroups: [], addonGroupIds: [], alcohol: 'alcoholic' },
  { id: 'cerveja-garrafa-heineken', categoryId: 'bebidas', subgroupId: 'cerveja-garrafa', name: 'Heineken 600ml', shortDescription: 'Cerveja garrafa 600ml.', basePrice: 16.5, imageStatus: 'missing', available: true, featured: false, variantGroups: [], addonGroupIds: [], alcohol: 'alcoholic' },
  { id: 'cerveja-garrafa-amstel', categoryId: 'bebidas', subgroupId: 'cerveja-garrafa', name: 'Amstel 600ml', shortDescription: 'Cerveja garrafa 600ml.', basePrice: 13, imageStatus: 'missing', available: true, featured: false, variantGroups: [], addonGroupIds: [], alcohol: 'alcoholic' },
  { id: 'cerveja-garrafa-antarctica', categoryId: 'bebidas', subgroupId: 'cerveja-garrafa', name: 'Antarctica 600ml', shortDescription: 'Cerveja garrafa 600ml.', basePrice: 13, imageStatus: 'missing', available: true, featured: false, variantGroups: [], addonGroupIds: [], alcohol: 'alcoholic' },
  { id: 'cerveja-garrafa-skol', categoryId: 'bebidas', subgroupId: 'cerveja-garrafa', name: 'Skol 600ml', shortDescription: 'Cerveja garrafa 600ml.', basePrice: 13, imageStatus: 'missing', available: true, featured: false, variantGroups: [], addonGroupIds: [], alcohol: 'alcoholic' },
  {
    id: 'cerveja-garrafa-original',
    categoryId: 'bebidas',
    subgroupId: 'cerveja-garrafa',
    name: 'Original 600ml',
    shortDescription: 'Cerveja garrafa 600ml.',
    basePrice: 0,
    basePriceProvisional: true,
    imageStatus: 'missing',
    available: true,
    featured: false,
    variantGroups: [],
    addonGroupIds: [],
    alcohol: 'alcoholic',
    internalNote: 'DADO PROVISÓRIO — preço ilegível na foto do cardápio. Documento 04, tópico 10.',
  },

  // Cerveja — Long Neck
  { id: 'cerveja-longneck-heineken', categoryId: 'bebidas', subgroupId: 'cerveja-long-neck', name: 'Heineken 330ml', shortDescription: 'Cerveja long neck.', basePrice: 12.5, imageStatus: 'missing', available: true, featured: false, variantGroups: [], addonGroupIds: [], alcohol: 'alcoholic' },
  { id: 'cerveja-longneck-stella', categoryId: 'bebidas', subgroupId: 'cerveja-long-neck', name: 'Stella 330ml', shortDescription: 'Cerveja long neck.', basePrice: 13.5, imageStatus: 'missing', available: true, featured: false, variantGroups: [], addonGroupIds: [], alcohol: 'alcoholic' },
  {
    id: 'cerveja-longneck-ice',
    categoryId: 'bebidas',
    subgroupId: 'cerveja-long-neck',
    name: 'Ice',
    shortDescription: 'Cerveja long neck (volume a confirmar).',
    basePrice: 12,
    imageStatus: 'missing',
    available: true,
    featured: false,
    variantGroups: [],
    addonGroupIds: [],
    alcohol: 'alcoholic',
    internalNote: 'DADO PROVISÓRIO — volume não especificado na placa do cardápio. Documento 04, tópico 12.',
  },

  // Bebidas em dose (100ml)
  { id: 'dose-cachaca', categoryId: 'bebidas', subgroupId: 'dose', name: 'Cachaça 100ml', shortDescription: 'Dose 100ml.', basePrice: 4, imageStatus: 'missing', available: true, featured: false, variantGroups: [], addonGroupIds: [], alcohol: 'alcoholic' },
  { id: 'dose-campari', categoryId: 'bebidas', subgroupId: 'dose', name: 'Campari 100ml', shortDescription: 'Dose 100ml.', basePrice: 13, imageStatus: 'missing', available: true, featured: false, variantGroups: [], addonGroupIds: [], alcohol: 'alcoholic' },
  { id: 'dose-catuaba', categoryId: 'bebidas', subgroupId: 'dose', name: 'Catuaba 100ml', shortDescription: 'Dose 100ml.', basePrice: 7, imageStatus: 'missing', available: true, featured: false, variantGroups: [], addonGroupIds: [], alcohol: 'alcoholic' },
  { id: 'dose-dreher', categoryId: 'bebidas', subgroupId: 'dose', name: 'Dreher 100ml', shortDescription: 'Dose 100ml.', basePrice: 7, imageStatus: 'missing', available: true, featured: false, variantGroups: [], addonGroupIds: [], alcohol: 'alcoholic' },
  { id: 'dose-jurubeba', categoryId: 'bebidas', subgroupId: 'dose', name: 'Jurubeba 100ml', shortDescription: 'Dose 100ml.', basePrice: 7, imageStatus: 'missing', available: true, featured: false, variantGroups: [], addonGroupIds: [], alcohol: 'alcoholic' },
  { id: 'dose-velho-barreiro', categoryId: 'bebidas', subgroupId: 'dose', name: 'Velho Barreiro 100ml', shortDescription: 'Dose 100ml.', basePrice: 7, imageStatus: 'missing', available: true, featured: false, variantGroups: [], addonGroupIds: [], alcohol: 'alcoholic' },

  // Sucos, água e refrigerantes
  { id: 'suco-laranja', categoryId: 'bebidas', subgroupId: 'refri-suco-agua', name: 'Natural de laranja 500ml', shortDescription: 'Suco natural.', basePrice: 12, imageStatus: 'missing', available: true, featured: false, variantGroups: [], addonGroupIds: [], alcohol: 'none' },
  { id: 'del-valle', categoryId: 'bebidas', subgroupId: 'refri-suco-agua', name: 'Del Valle (lata)', shortDescription: 'Suco em lata.', basePrice: 6.5, imageStatus: 'missing', available: true, featured: false, variantGroups: [], addonGroupIds: [], alcohol: 'none' },
  { id: 'agua-mineral', categoryId: 'bebidas', subgroupId: 'refri-suco-agua', name: 'Água mineral 500ml', shortDescription: 'Sem gás.', basePrice: 4, imageStatus: 'missing', available: true, featured: false, variantGroups: [], addonGroupIds: [], alcohol: 'none' },
  { id: 'agua-com-gas', categoryId: 'bebidas', subgroupId: 'refri-suco-agua', name: 'Água com gás 500ml', shortDescription: 'Com gás.', basePrice: 4, imageStatus: 'missing', available: true, featured: false, variantGroups: [], addonGroupIds: [], alcohol: 'none' },
  { id: 'refri-lata', categoryId: 'bebidas', subgroupId: 'refri-suco-agua', name: 'Refrigerante (lata)', shortDescription: 'Lata.', basePrice: 6.5, imageStatus: 'missing', available: true, featured: false, variantGroups: [], addonGroupIds: [], alcohol: 'none' },
  { id: 'refri-600', categoryId: 'bebidas', subgroupId: 'refri-suco-agua', name: 'Refrigerante 600ml', shortDescription: '600ml.', basePrice: 8.5, imageStatus: 'missing', available: true, featured: false, variantGroups: [], addonGroupIds: [], alcohol: 'none' },
  { id: 'refri-1l', categoryId: 'bebidas', subgroupId: 'refri-suco-agua', name: 'Refrigerante 1 litro', shortDescription: '1L.', basePrice: 11, imageStatus: 'missing', available: true, featured: false, variantGroups: [], addonGroupIds: [], alcohol: 'none' },
  { id: 'refri-2l', categoryId: 'bebidas', subgroupId: 'refri-suco-agua', name: 'Refrigerante 2 litros', shortDescription: '2L.', basePrice: 15, imageStatus: 'missing', available: true, featured: false, variantGroups: [], addonGroupIds: [], alcohol: 'none' },

  // Energéticos
  { id: 'monster', categoryId: 'bebidas', subgroupId: 'energetico', name: 'Monster 473ml', shortDescription: 'Energético.', basePrice: 14, imageStatus: 'missing', available: true, featured: false, variantGroups: [], addonGroupIds: [], alcohol: 'none' },
  { id: 'extra-power', categoryId: 'bebidas', subgroupId: 'energetico', name: 'Extra Power 473ml', shortDescription: 'Energético.', basePrice: 12, imageStatus: 'missing', available: true, featured: false, variantGroups: [], addonGroupIds: [], alcohol: 'none' },
  {
    id: 'red-bull',
    categoryId: 'bebidas',
    subgroupId: 'energetico',
    name: 'Red Bull 473ml',
    shortDescription: 'Energético.',
    basePrice: 0,
    basePriceProvisional: true,
    imageStatus: 'missing',
    available: true,
    featured: false,
    variantGroups: [],
    addonGroupIds: [],
    alcohol: 'none',
    internalNote: 'DADO PROVISÓRIO — preço ilegível na foto do cardápio. Documento 04, tópico 11.',
  },

  // Complementos
  { id: 'gelo-limao', categoryId: 'bebidas', subgroupId: 'complemento', name: 'Gelo e limão', shortDescription: 'Acompanhamento de dose.', basePrice: 2.5, imageStatus: 'missing', available: true, featured: false, variantGroups: [], addonGroupIds: [], alcohol: 'none' },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function productsByCategory(categoryId: string): Product[] {
  return products.filter((p) => p.categoryId === categoryId);
}
