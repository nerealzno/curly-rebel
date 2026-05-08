import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/layout/Navbar';
import { User, FileText, ShoppingCart, Settings, LogOut } from 'lucide-react';
import './DashboardLayout.css';


const TABS = [
  { to: '/dashboard',              icon: User,         label: 'Mi Perfil',      end: true },
  { to: '/dashboard/historial',    icon: FileText,     label: 'Historial'             },
  { to: '/dashboard/rutina',       icon: ShoppingCart, label: 'Mi Rutina Curly'       },
  { to: '/dashboard/preferencias', icon: Settings,     label: 'Preferencias'          },
];

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const initials = user?.name
    ? user.name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()
    : '?';

  return (
    <div className="dash-shell">
      <Navbar />
      <main className="dash-main content-container">

        {/* Header */}
        <div className="dash-header">
          <div>
            <h2 className="dash-title">Tu Espacio Curly</h2>
            <p className="dash-subtitle">Bienvenida, <strong>{user?.name ?? 'Rebelde'}</strong></p>
          </div>
          <button className="dash-logout-btn" onClick={handleLogout}>
            <LogOut size={15} /> Cerrar sesión
          </button>
        </div>

        <div className="wavy-divider" />

        {/* Body */}
        <div className="dash-body">
          {/* Sidebar */}
          <aside className="dash-sidebar">
            <div className="dash-profile-summary">
              <div className="dash-avatar">{initials}</div>
              <div>
                <p className="dash-user-name">{user?.name ?? 'Usuario'}</p>
                <span className="dash-member-since">
                  MIEMBRO DESDE {user?.joinedYear ?? new Date().getFullYear()}
                </span>
              </div>
            </div>

            <nav className="dash-nav">
              {TABS.map(({ to, icon: Icon, label, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  className={({ isActive }) => `dash-nav-item ${isActive ? 'active' : ''}`}
                >
                  <Icon size={18} />
                  <span>{label}</span>
                </NavLink>
              ))}
            </nav>
          </aside>

          {/* Content */}
          <div className="dash-content">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}
