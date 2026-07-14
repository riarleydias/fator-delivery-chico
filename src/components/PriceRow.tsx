import { formatCurrency } from '../utils/format';

export function PriceRow({
  label,
  value,
  provisional,
}: {
  label: string;
  value: number;
  provisional?: boolean;
}) {
  return (
    <div className="price-row">
      <span className="price-row__label">{label}</span>
      <span className="price-row__dots" aria-hidden="true" />
      <span className="price-row__value" data-provisional={provisional || undefined}>
        {provisional ? 'a confirmar' : formatCurrency(value)}
      </span>
    </div>
  );
}
