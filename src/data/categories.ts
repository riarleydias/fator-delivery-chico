import type { Category } from '../types/menu';

export const categories: Category[] = [
  { id: 'lanches', name: 'Lanches', description: 'Hambúrgueres da linha Truck — tradicional ou artesanal.' },
  { id: 'sanduiches', name: 'Sanduíches no pão francês', description: 'Filé mignon ou lombo suíno, no pão francês.' },
  { id: 'pasteis', name: 'Pastéis', description: 'Escolha o recheio — massa crocante, feita na hora.' },
  { id: 'espetinhos', name: 'Espetinhos', description: 'Escolha o sabor e o ponto — espetinho feito na hora.' },
  { id: 'bebidas', name: 'Bebidas', description: 'Cervejas, doses, sucos, refrigerantes e energéticos.' },
];

export const beverageSubgroups: { id: string; name: string }[] = [
  { id: 'cerveja-lata', name: 'Cerveja — Lata' },
  { id: 'cerveja-garrafa', name: 'Cerveja — Garrafa' },
  { id: 'cerveja-long-neck', name: 'Cerveja — Long Neck' },
  { id: 'dose', name: 'Bebidas em dose' },
  { id: 'refri-suco-agua', name: 'Sucos, água e refrigerantes' },
  { id: 'energetico', name: 'Energéticos' },
  { id: 'complemento', name: 'Complementos' },
];
