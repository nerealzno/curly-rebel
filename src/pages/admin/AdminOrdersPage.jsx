import { useState, useEffect } from 'react';
import { db } from '../../firebase';
import { collection, getDocs, doc, setDoc } from 'firebase/firestore';
import './AdminPages.css';

const SEED_ORDERS = [
  { id: 'CR-10021', customer: 'Laura García',   email: 'laura@email.com', date: '08 May 2026', total: '46.00€', items: 2, status: 'Entregado' },
  { id: 'CR-10020', customer: 'María Fernández',email: 'maria@email.com', date: '07 May 2026', total: '22.00€', items: 1, status: 'En camino' },
  { id: 'CR-10019', customer: 'Ana Pérez',      email: 'ana@email.com',   date: '06 May 2026', total: '68.00€', items: 3, status: 'Procesando' },
  { id: 'CR-10018', customer: 'Sara López',     email: 'sara@email.com',  date: '05 May 2026', total: '24.00€', items: 1, status: 'Entregado' },
  { id: 'CR-10017', customer: 'Claudia Ruiz',   email: 'clau@email.com',  date: '04 May 2026', total: '44.00€', items: 2, status: 'Entregado' },
  { id: 'CR-10016', customer: 'Irene Castro',   email: 'irene@email.com', date: '03 May 2026', total: '26.00€', items: 1, status: 'Cancelado' },
];

const STATUS_COLOR = {
  'Entregado':  'status-green',
  'En camino':  'status-orange',
  'Procesando': 'status-purple',
  'Cancelado':  'status-red',
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('Todos');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const snapshot = await getDocs(collection(db, 'orders'));
        if (!snapshot.empty) {
          setOrders(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
        } else {
          // Seed Firestore con pedidos de ejemplo
          for (const o of SEED_ORDERS) {
            await setDoc(doc(db, 'orders', o.id), {
              customer: o.customer,
              email: o.email,
              date: o.date,
              total: o.total,
              items: o.items,
              status: o.status,
            });
          }
          setOrders(SEED_ORDERS);
        }
      } catch (err) {
        console.warn('Error cargando pedidos:', err);
        setOrders(SEED_ORDERS);
      }
    };
    fetchOrders();
  }, []);

  const filtered = filter === 'Todos' ? orders : orders.filter(o => o.status === filter);

  return (
    <div>
      <div className="admin-page-header">
        <h1 className="admin-page-title">Pedidos</h1>
        <p className="admin-page-subtitle">Historial completo de pedidos de la tienda</p>
      </div>

      {/* Summary pills */}
      <div className="order-summary-pills">
        {[
          { label: 'Todos', count: orders.length },
          { label: 'Entregado', count: orders.filter(o => o.status === 'Entregado').length },
          { label: 'En camino',  count: orders.filter(o => o.status === 'En camino').length },
          { label: 'Procesando', count: orders.filter(o => o.status === 'Procesando').length },
          { label: 'Cancelado', count: orders.filter(o => o.status === 'Cancelado').length },
        ].map(({ label, count }) => (
          <div 
            key={label} 
            className={`order-pill ${filter === label ? 'active' : ''}`}
            onClick={() => setFilter(label)}
            style={{ cursor: 'pointer' }}
          >
            {label} <span className="pill-count">{count}</span>
          </div>
        ))}
      </div>

      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID Pedido</th>
              <th>Cliente</th>
              <th>Email</th>
              <th>Fecha</th>
              <th>Artículos</th>
              <th>Total</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((o) => (
              <tr key={o.id}>
                <td className="order-id-cell">#{o.id}</td>
                <td><strong>{o.customer}</strong></td>
                <td className="text-muted">{o.email}</td>
                <td className="text-muted">{o.date}</td>
                <td>{o.items}</td>
                <td><strong>{o.total}</strong></td>
                <td><span className={`status-badge ${STATUS_COLOR[o.status]}`}>{o.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
