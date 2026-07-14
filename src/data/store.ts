export interface Neighborhood {
  id: string;
  name: string;
  fee: number;
  available: boolean;
}

/** DADO PROVISÓRIO — bairros fictícios, só para demonstrar o funcionamento. Documento 04, tópico 06. */
export const neighborhoods: Neighborhood[] = [
  { id: 'centro', name: 'Centro', fee: 5, available: true },
  { id: 'sao-jose', name: 'São José', fee: 8, available: true },
  { id: 'industrial', name: 'Distrito Industrial', fee: 12, available: true },
  { id: 'zona-rural', name: 'Zona Rural (fora do raio de entrega)', fee: 0, available: false },
];

export interface WeekdayHours {
  day: string;
  open: string;
  close: string;
  closed: boolean;
}

/** DADO PROVISÓRIO — horário fictício. Documento 04, tópico 02. */
export const weeklyHours: WeekdayHours[] = [
  { day: 'Segunda', open: '18:00', close: '23:00', closed: false },
  { day: 'Terça', open: '18:00', close: '23:00', closed: false },
  { day: 'Quarta', open: '18:00', close: '23:00', closed: false },
  { day: 'Quinta', open: '18:00', close: '23:00', closed: false },
  { day: 'Sexta', open: '18:00', close: '23:30', closed: false },
  { day: 'Sábado', open: '18:00', close: '23:30', closed: false },
  { day: 'Domingo', open: '18:00', close: '22:00', closed: false },
];

export const storeConfig = {
  name: 'Chico Truck',
  whatsapp: '5500000000000',
  pickupAddress: 'Endereço do truck — a confirmar com o Chico (Documento 04, tópico 03)',
  estimatedPrepTime: '30 a 45 minutos',
  minOrderDelivery: 0,
  deliveryEnabled: true,
  pickupEnabled: true,
  closedMessage: 'Estamos fechados agora. Volte no nosso horário de funcionamento.',
  paymentMethods: [
    { id: 'pix', label: 'PIX' },
    { id: 'dinheiro', label: 'Dinheiro' },
    { id: 'debito', label: 'Cartão de débito (na entrega/retirada)' },
    { id: 'credito', label: 'Cartão de crédito (na entrega/retirada)' },
  ],
};

export function getNeighborhoodByName(name: string): Neighborhood | undefined {
  return neighborhoods.find((n) => n.name === name);
}

export function isStoreOpenNow(): boolean {
  const now = new Date();
  const dayIndex = now.getDay(); // 0 = domingo
  const order = [6, 0, 1, 2, 3, 4, 5]; // order[dayIndex] = posição em weeklyHours (que começa na segunda)
  const todayIndex = order[dayIndex];
  const today = weeklyHours[todayIndex];
  if (!today || today.closed) return false;
  const [openH, openM] = today.open.split(':').map(Number);
  const [closeH, closeM] = today.close.split(':').map(Number);
  const minutesNow = now.getHours() * 60 + now.getMinutes();
  return minutesNow >= openH * 60 + openM && minutesNow <= closeH * 60 + closeM;
}
