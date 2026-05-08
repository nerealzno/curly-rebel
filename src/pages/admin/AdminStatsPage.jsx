import { TrendingUp, TrendingDown } from 'lucide-react';
import './AdminPages.css';

const MONTHLY = [
  { month: 'Ene', revenue: 980,  orders: 22 },
  { month: 'Feb', revenue: 1120, orders: 27 },
  { month: 'Mar', revenue: 1340, orders: 31 },
  { month: 'Abr', revenue: 1560, orders: 35 },
  { month: 'May', revenue: 1842, orders: 38 },
];

const TOP_PRODUCTS = [
  { name: 'Shampoo Curl Control',    sales: 58, revenue: '1.276€' },
  { name: 'Acondicionador Profundo', sales: 47, revenue: '1.128€' },
  { name: 'Gel Definición Extra',    sales: 39, revenue: '780€'   },
  { name: 'Sérum Brillo Rebelde',    sales: 31, revenue: '806€'   },
];

const maxRevenue = Math.max(...MONTHLY.map(m => m.revenue));

export default function AdminStatsPage() {
  return (
    <div>
      <div className="admin-page-header">
        <h1 className="admin-page-title">Estadísticas</h1>
        <p className="admin-page-subtitle">Resumen de rendimiento de la tienda</p>
      </div>

      {/* Revenue chart (CSS bar chart) */}
      <div className="admin-card">
        <h2 className="admin-card-title" style={{ marginBottom: '1.5rem' }}>Ingresos mensuales</h2>
        <div className="bar-chart">
          {MONTHLY.map((m) => {
            const pct = (m.revenue / maxRevenue) * 100;
            return (
              <div key={m.month} className="bar-col">
                <p className="bar-value">{m.revenue}€</p>
                <div className="bar-track">
                  <div className="bar-fill" style={{ height: `${pct}%` }} />
                </div>
                <p className="bar-label">{m.month}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="two-col-grid mt-md">
        {/* Top products */}
        <div className="admin-card">
          <h2 className="admin-card-title" style={{ marginBottom: '1rem' }}>Top Productos</h2>
          <div className="top-products-list">
            {TOP_PRODUCTS.map((p, i) => {
              const pct = (parseInt(p.sales) / TOP_PRODUCTS[0].sales) * 100;
              return (
                <div key={p.name} className="top-product-row">
                  <span className="top-rank">#{i + 1}</span>
                  <div className="top-product-info">
                    <p className="top-product-name">{p.name}</p>
                    <div className="top-product-bar">
                      <div className="top-product-bar-fill" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p className="top-product-revenue">{p.revenue}</p>
                    <p className="text-muted" style={{ fontSize: '0.75rem' }}>{p.sales} uds</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* KPIs */}
        <div className="admin-card">
          <h2 className="admin-card-title" style={{ marginBottom: '1rem' }}>KPIs Clave</h2>
          <div className="kpi-list">
            {[
              { label: 'Tasa de conversión',   value: '3.8%',  trend: 'up',   change: '+0.4%' },
              { label: 'Valor medio del pedido',value: '48.5€', trend: 'up',   change: '+5.2€' },
              { label: 'Tasa de abandono',      value: '62%',   trend: 'down', change: '-3%'  },
              { label: 'Satisfacción cliente',  value: '4.7★',  trend: 'up',   change: '+0.2' },
              { label: 'Nuevos clientes/mes',   value: '8',     trend: 'up',   change: '+2'   },
            ].map(({ label, value, trend, change }) => (
              <div key={label} className="kpi-row">
                <p className="kpi-label">{label}</p>
                <div className="kpi-right">
                  <p className="kpi-value">{value}</p>
                  <span className={`kpi-change ${trend === 'up' ? 'up' : 'down'}`}>
                    {trend === 'up' ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
                    {change}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
