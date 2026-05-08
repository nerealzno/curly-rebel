import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  BarChart2,
  LogOut,
  Sparkles,
} from 'lucide-react';
import './AdminLayout.css';

const NAV = [
  { to: '/admin', icon: LayoutDashboard, label: 'Overview' },
  { to: '/admin/products', icon: Package, label: 'Inventario' },
  { to: '/admin/orders', icon: ShoppingBag, label: 'Pedidos' },
  { to: '/admin/customers', icon: Users, label: 'Clientes' },
  { to: '/admin/stats', icon: BarChart2, label: 'Estadísticas' },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="admin-shell">
      {/* ── Sidebar ── */}
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <Sparkles size={20} />
          <span>Curly Rebel</span>
          <span className="admin-badge">Admin</span>
        </div>

        <nav className="admin-nav">
          {NAV.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/admin'}
              className={({ isActive }) =>
                `admin-nav-item ${isActive ? 'active' : ''}`
              }
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="admin-sidebar-footer">
          <div className="admin-user-info">
            <div className="admin-avatar">
              {user?.name?.charAt(0)?.toUpperCase() ?? 'A'}
            </div>
            <div>
              <p className="admin-user-name">{user?.name ?? 'Admin'}</p>
              <p className="admin-user-role">Administrador</p>
            </div>
          </div>
          <button className="admin-logout-btn" onClick={handleLogout}>
            <LogOut size={16} />
          </button>
        </div>
      </aside>

      {/* ── Main ── */}
      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}
