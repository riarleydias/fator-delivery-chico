import type { AddonGroup } from '../types/menu';

export const addonGroups: AddonGroup[] = [
  {
    id: 'addon-lanches',
    name: 'Adicionais para lanches',
    min: 0,
    max: null,
    options: [
      { id: 'bacon', name: 'Bacon', price: 4 },
      { id: 'batata-palha', name: 'Batata palha', price: 2.5 },
      { id: 'catupiry', name: 'Catupiry', price: 5 },
      { id: 'cheddar', name: 'Cheddar', price: 4.5 },
      { id: 'hamb-artesanal', name: 'Hambúrguer artesanal (extra)', price: 7 },
      { id: 'hamb-tradicional', name: 'Hambúrguer tradicional (extra)', price: 5 },
      { id: 'milho', name: 'Milho', price: 3 },
      { id: 'mussarela', name: 'Mussarela', price: 4 },
      { id: 'ovo', name: 'Ovo', price: 3 },
      { id: 'presunto', name: 'Presunto', price: 3 },
      { id: 'salsicha', name: 'Salsicha', price: 3 },
    ],
  },
  {
    id: 'addon-sanduiches',
    name: 'Adicionais para sanduíches',
    min: 0,
    max: null,
    options: [
      { id: 'cebola', name: 'Cebola', price: 2 },
      { id: 'mussarela-sd', name: 'Mussarela', price: 4 },
      { id: 'presunto-sd', name: 'Presunto', price: 4 },
      { id: 'bife-file-mignon', name: 'Bife de filé mignon (extra)', price: 25 },
      { id: 'ovo-sd', name: 'Ovo', price: 2 },
      { id: 'queijo-sd', name: 'Queijo', price: 4 },
      { id: 'bacon-sd', name: 'Bacon', price: 4 },
      { id: 'bife-lombo', name: 'Bife de lombo (extra)', price: 20 },
    ],
  },
  {
    id: 'addon-pasteis',
    name: 'Adicionais para pastéis',
    min: 0,
    max: null,
    options: [
      { id: 'queijo-pt', name: 'Queijo', price: 4 },
      { id: 'catupiry-pt', name: 'Catupiry', price: 5 },
      { id: 'cheddar-pt', name: 'Cheddar', price: 5 },
      { id: 'bacon-pt', name: 'Bacon', price: 5 },
      { id: 'palmito-pt', name: 'Palmito', price: 5 },
      { id: 'milho-verde', name: 'Milho verde', price: 3 },
      { id: 'azeitona', name: 'Azeitona', price: 4 },
      { id: 'nutella', name: 'Nutella', price: 6 },
    ],
  },
];

export function getAddonGroup(id: string) {
  return addonGroups.find((g) => g.id === id);
}
