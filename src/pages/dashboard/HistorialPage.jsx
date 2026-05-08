import { Package, Clock, CheckCircle } from 'lucide-react';
import './UserDashboard.css';

const ORDERS = [
  { id: '#CR-98421', date: '14 Oct, 2024', status: 'Entregado', total: '46.00€', items: ['Shampoo Curl Control', 'Acondicionador Profundo'] },
  { id: '#CR-97210', date: '02 Sep, 2024', status: 'Entregado', total: '24.00€', items: ['Gel Definición Extra'] },
  { id: '#CR-96810', date: '15 Jul, 2024', status: 'Entregado', total: '26.00€', items: ['Sérum Brillo Rebelde'] },
];

const STATUS_ICON = {
  'Entregado': <CheckCircle size={15} color="#2e7d32" />,
  'En camino': <Clock size={15} color="#b45309" />,
  'Procesando': <Package size={15} color="#7b3fa0" />,
};
const STATUS_CLASS = { 'Entregado': 'status-green', 'En camino': 'status-orange', 'Procesando': 'status-purple' };

export default function HistorialPage() {
  return (
    <div className="user-page">
      <div className="user-page-header">
        <h3>Historial de Pedidos</h3>
        <p>{ORDERS.length} pedidos realizados</p>
      </div>

      {ORDERS.length === 0 ? (
        <div className="user-card empty-state">
          <Package size={40} />
          <p>Aún no tienes pedidos.</p>
          <a href="/shop" className="cta-link">Ir a la tienda →</a>
        </div>
      ) : (
        <div className="order-cards">
          {ORDERS.map((o) => (
            <div key={o.id} className="user-card order-card">
              <div className="order-card-header">
                <span className="order-card-id">{o.id}</span>
                <span className={`status-pill ${STATUS_CLASS[o.status]}`}>
                  {STATUS_ICON[o.status]} {o.status}
                </span>
              </div>
              <p className="order-card-date">{o.date}</p>
              <ul className="order-items-list">
                {o.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <div className="order-card-footer">
                <strong className="order-card-total">{o.total}</strong>
                <button className="outline-btn">Ver detalles</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
