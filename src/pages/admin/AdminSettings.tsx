import { storeConfig, weeklyHours, neighborhoods } from '../../data/store';
import { formatCurrency } from '../../utils/format';

export function AdminSettings() {
  return (
    <div className="stack">
      <h1>Configurações</h1>
      <div className="alert alert--warn">
        Somente leitura nesta demonstração — todos os valores abaixo são provisórios (ver Documento 04). No sistema real,
        essas configurações são editáveis pelo próprio Chico.
      </div>

      <div className="stack">
        <h2>Horários</h2>
        {weeklyHours.map((d) => (
          <div key={d.day} className="row row--between">
            <span>{d.day}</span>
            <span className="muted">{d.closed ? 'Fechado' : `${d.open} às ${d.close}`}</span>
          </div>
        ))}
      </div>

      <div className="stack">
        <h2>Entrega e retirada</h2>
        <p>Entrega: {storeConfig.deliveryEnabled ? 'ativa' : 'desativada'}</p>
        <p>Retirada: {storeConfig.pickupEnabled ? 'ativa' : 'desativada'} — {storeConfig.pickupAddress}</p>
        <p>Tempo estimado: {storeConfig.estimatedPrepTime}</p>
      </div>

      <div className="stack">
        <h2>Bairros e taxas</h2>
        {neighborhoods.map((n) => (
          <div key={n.id} className="row row--between">
            <span>{n.name}</span>
            <span className="muted">{n.available ? formatCurrency(n.fee) : 'não atendido'}</span>
          </div>
        ))}
      </div>

      <div className="stack">
        <h2>Formas de pagamento</h2>
        {storeConfig.paymentMethods.map((m) => (
          <p key={m.id}>{m.label}</p>
        ))}
      </div>
    </div>
  );
}
