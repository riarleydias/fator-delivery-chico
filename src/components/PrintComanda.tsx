import type { Order } from '../types/order';
import { formatCurrency, formatDateTime } from '../utils/format';

const PAYMENT_LABEL: Record<string, string> = {
  pix: 'PIX',
  dinheiro: 'Dinheiro',
  debito: 'Débito',
  credito: 'Crédito',
};

export function PrintComanda({ order }: { order: Order }) {
  return (
    <div className="print-comanda">
      <h2>Chico Truck — Comanda {order.code}</h2>
      <p>{formatDateTime(order.createdAt)}</p>
      <div className="line" />
      <p>Cliente: {order.customerName}</p>
      <p>Telefone: {order.customerPhone}</p>
      <p>{order.fulfillment === 'delivery' ? 'ENTREGA' : 'RETIRADA'}</p>
      {order.fulfillment === 'delivery' && order.address && (
        <p>
          {order.address.rua}, {order.address.numero} — {order.address.bairro}
          {order.address.complemento ? ` (${order.address.complemento})` : ''}
        </p>
      )}
      <div className="line" />
      <table>
        <tbody>
          {order.items.map((item) => (
            <tr key={item.cartItemId}>
              <td>{item.quantity}x {item.productName}{item.variantLabel ? ` — ${item.variantLabel}` : ''}</td>
              <td style={{ textAlign: 'right' }}>{formatCurrency(item.unitPrice * item.quantity)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="line" />
      {order.items.some((i) => i.note) && (
        <>
          <p><strong>Observações:</strong></p>
          {order.items.filter((i) => i.note).map((i) => (
            <p key={i.cartItemId}>{i.productName}: {i.note}</p>
          ))}
          <div className="line" />
        </>
      )}
      <p>Subtotal: {formatCurrency(order.subtotal)}</p>
      {order.deliveryFee > 0 && <p>Taxa de entrega: {formatCurrency(order.deliveryFee)}</p>}
      <p><strong>Total: {formatCurrency(order.total)}</strong></p>
      <p>
        Pagamento: {PAYMENT_LABEL[order.payment]}
        {order.changeFor ? ` — troco para ${formatCurrency(order.changeFor)}` : ''}
      </p>
    </div>
  );
}
