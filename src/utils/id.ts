export function generateId(prefix = 'id'): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

/** Código curto e legível pro cliente (ex.: CHK-4821), não um UUID. */
export function generateOrderCode(): string {
  const n = Math.floor(1000 + Math.random() * 9000);
  return `CHK-${n}`;
}
