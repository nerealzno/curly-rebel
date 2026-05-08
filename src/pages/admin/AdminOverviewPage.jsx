import { useProducts } from '../../context/ProductContext';
import { useUsers } from '../../context/UsersContext';
import {
  Package, ShoppingBag, Users, TrendingUp, ArrowUpRight,
  Globe, Tag, Star, Zap,
} from 'lucide-react';
import './AdminPages.css';

const APP_INFO = [
  { icon: Globe,  label: 'Versión',          value: '1.0.0 — Beta' },
  { icon: Tag,    label: 'Nombre',            value: 'Curly Rebel' },
  { icon: Star,   label: 'Especialidad',      value: 'Productos para rizo' },
  { icon: Zap,    label: 'Backend',           value: 'localStorage (mock)' },
];

const RECENT_ORDERS = [
  { id: '#CR-10021', customer: 'Laura G.', date: '08 May 2026', total: '46.00€', status: 'Entregado' },
  { id: '#CR-10020', customer: 'María F.', date: '07 May 2026', total: '22.00€', status: 'En camino' },
  { id: '#CR-10019', customer: 'Ana P.',   date: '06 May 2026', total: '68.00€', status: 'Procesando' },
  { id: '#CR-10018', customer: 'Sara L.',  date: '05 May 2026', total: '24.00€', status: 'Entregado' },
];
const STATUS_COLOR = { 'Entregado': 'status-green', 'En camino': 'status-orange', 'Procesando': 'status-purple' };

export default function AdminOverviewPage() {
  const { products } = useProducts();
  const { users } = useUsers();

  const activeUsers  = users.filter((u) => u.active).length;
  const totalRevenue = RECENT_ORDERS.reduce((acc, o) => acc + parseFloat(o.total), 0).toFixed(2);

  const stats = [
    { icon: Package,     iconClass: 'olive',  value: products.length, label: 'Productos en catálogo', change: 'En stock' },
    { icon: ShoppingBag, iconClass: 'orange', value: RECENT_ORDERS.length,   label: 'Pedidos recientes',   change: 'Últimos 7 días' },
    { icon: Users,       iconClass: 'purple', value: activeUsers,     label: 'Usuarios activos',    change: `${users.length} registrados` },
    { icon: TrendingUp,  iconClass: 'green',  value: `${totalRevenue}€`, label: 'Ingresos recientes', change: 'Últimos pedidos' },
  ];

  return (
    <div>
      <div className="admin-page-header">
        <h1 className="admin-page-title">Overview</h1>
        <p className="admin-page-subtitle">Panel de control de Curly Rebel — visión general de la aplicación</p>
      </div>

      {/* ① Información principal de la app */}
      <div className="admin-card overview-app-info">
        <div className="admin-card-header">
          <h2 className="admin-card-title">Información de la Aplicación</h2>
          <span className="live-badge">● En vivo</span>
        </div>
        <div className="app-info-grid">
          {APP_INFO.map(({ icon: Icon, label, value }) => (
            <div key={label} className="app-info-item">
              <Icon size={16} />
              <div>
                <p className="app-info-label">{label}</p>
                <p className="app-info-value">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ② Métricas reales */}
      <div className="admin-stats-grid mt-md">
        {stats.map(({ icon: Icon, iconClass, value, label, change }) => (
          <div className="stat-card" key={label}>
            <div className={`stat-card-icon ${iconClass}`}><Icon size={20} /></div>
            <p className="stat-card-value">{value}</p>
            <p className="stat-card-label">{label}</p>
            <p className="stat-card-change">{change}</p>
          </div>
        ))}
      </div>

      {/* ③ Últimos usuarios registrados */}
      <div className="admin-card mt-md">
        <div className="admin-card-header">
          <h2 className="admin-card-title">Últimos Usuarios Registrados</h2>
          <a href="/admin/customers" className="admin-link">
            Ver todos <ArrowUpRight size={14} />
          </a>
        </div>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Usuario</th>
              <th>Email</th>
              <th>Rizo</th>
              <th>Año</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {users.slice(0, 5).map((u) => (
              <tr key={u.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <div className="admin-avatar" style={{ width: 28, height: 28, fontSize: '0.72rem' }}>
                      {u.name?.charAt(0) ?? '?'}
                    </div>
                    <strong>{u.name}</strong>
                  </div>
                </td>
                <td className="text-muted">{u.email}</td>
                <td>{u.curlType ? <span className="tag-pill">{u.curlType}</span> : '—'}</td>
                <td className="text-muted">{u.joinedYear}</td>
                <td>
                  <span className={`status-badge ${u.active ? 'status-green' : 'status-red'}`}>
                    {u.active ? 'Activo' : 'Inactivo'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ④ Pedidos recientes + inventario rápido */}
      <div className="two-col-grid mt-md">
        <div className="admin-card">
          <div className="admin-card-header">
            <h2 className="admin-card-title">Pedidos Recientes</h2>
            <a href="/admin/orders" className="admin-link">Ver todos <ArrowUpRight size={14} /></a>
          </div>
          <table className="admin-table">
            <thead><tr><th>ID</th><th>Cliente</th><th>Total</th><th>Estado</th></tr></thead>
            <tbody>
              {RECENT_ORDERS.map((o) => (
                <tr key={o.id}>
                  <td className="order-id-cell">{o.id}</td>
                  <td>{o.customer}</td>
                  <td><strong>{o.total}</strong></td>
                  <td><span className={`status-badge ${STATUS_COLOR[o.status]}`}>{o.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="admin-card">
          <div className="admin-card-header">
            <h2 className="admin-card-title">Inventario Destacado</h2>
            <a href="/admin/products" className="admin-link">Gestionar <ArrowUpRight size={14} /></a>
          </div>
          <div className="product-quick-list">
            {products.slice(0, 4).map((p) => (
              <div key={p.id} className="product-quick-item">
                <img src={p.img} alt={p.name} className="product-quick-thumb"
                  onError={(e) => { e.target.style.background = '#f0ebe7'; e.target.src = ''; }} />
                <div className="product-quick-info">
                  <p className="product-quick-name">{p.name}</p>
                  <p className="product-quick-tag">{p.tag}</p>
                </div>
                <p className="product-quick-price">{Number(p.price).toFixed(2)}€</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
