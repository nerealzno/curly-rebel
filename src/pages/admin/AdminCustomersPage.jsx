import { useState } from 'react';
import { useUsers } from '../../context/UsersContext';
import { Mail, ShoppingBag, User, UserX, UserCheck, Trash2, Search } from 'lucide-react';
import './AdminPages.css';

export default function AdminCustomersPage() {
  const { users, toggleUserActive, removeUser } = useUsers();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all'); // 'all' | 'active' | 'inactive'
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleToggle = (user) => {
    toggleUserActive(user.id);
    showToast(`${user.name} ${user.active ? 'desactivado' : 'activado'} correctamente`);
  };

  const handleDelete = (user) => {
    if (window.confirm(`¿Eliminar al usuario "${user.name}"? Esta acción no se puede deshacer.`)) {
      removeUser(user.id);
      showToast(`${user.name} eliminado`, 'error');
    }
  };

  const filtered = users.filter((u) => {
    const matchSearch = u.name?.toLowerCase().includes(search.toLowerCase())
      || u.email?.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all'
      ? true : filter === 'active' ? u.active : !u.active;
    return matchSearch && matchFilter;
  });

  const activeCount   = users.filter((u) => u.active).length;
  const inactiveCount = users.filter((u) => !u.active).length;

  return (
    <div>
      {/* Toast */}
      {toast && (
        <div className={`admin-toast ${toast.type}`}>
          {toast.msg}
        </div>
      )}

      <div className="admin-page-header">
        <h1 className="admin-page-title">Usuarios Registrados</h1>
        <p className="admin-page-subtitle">{users.length} usuarios en el sistema</p>
      </div>

      {/* Stats */}
      <div className="admin-stats-grid" style={{ gridTemplateColumns: 'repeat(3,1fr)', marginBottom: '1.25rem' }}>
        <div className="stat-card">
          <div className="stat-card-icon purple"><User size={20} /></div>
          <p className="stat-card-value">{users.length}</p>
          <p className="stat-card-label">Usuarios totales</p>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon green"><UserCheck size={20} /></div>
          <p className="stat-card-value">{activeCount}</p>
          <p className="stat-card-label">Activos</p>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon orange"><UserX size={20} /></div>
          <p className="stat-card-value">{inactiveCount}</p>
          <p className="stat-card-label">Inactivos</p>
        </div>
      </div>

      {/* Search + filter */}
      <div className="customers-toolbar">
        <div className="search-wrapper">
          <Search size={15} />
          <input
            className="admin-search-input"
            placeholder="Buscar por nombre o email…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: '2rem' }}
          />
        </div>
        <div className="filter-tabs">
          {[['all','Todos'], ['active','Activos'], ['inactive','Inactivos']].map(([val, label]) => (
            <button
              key={val}
              className={`filter-tab ${filter === val ? 'active' : ''}`}
              onClick={() => setFilter(val)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Users table */}
      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Usuario</th>
              <th>Email</th>
              <th>Tipo de rizo</th>
              <th>Rol</th>
              <th>Miembro desde</th>
              <th>Estado</th>
              <th style={{ textAlign: 'right' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr><td colSpan="7" className="empty-row">No se encontraron usuarios</td></tr>
            )}
            {filtered.map((u) => (
              <tr key={u.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <div className="admin-avatar" style={{ width: 32, height: 32, fontSize: '0.78rem' }}>
                      {u.name?.charAt(0)?.toUpperCase() ?? '?'}
                    </div>
                    <strong>{u.name}</strong>
                  </div>
                </td>
                <td className="text-muted">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Mail size={12} /> {u.email}
                  </div>
                </td>
                <td>
                  {u.curlType
                    ? <span className="tag-pill">{u.curlType}</span>
                    : <span className="text-muted">—</span>
                  }
                </td>
                <td>
                  <span className={`tag-pill ${u.role === 'admin' ? 'admin-tag' : ''}`}>
                    {u.role ?? 'user'}
                  </span>
                </td>
                <td className="text-muted">{u.joinedYear ?? '—'}</td>
                <td>
                  <span className={`status-badge ${u.active ? 'status-green' : 'status-red'}`}>
                    {u.active ? 'Activo' : 'Inactivo'}
                  </span>
                </td>
                <td>
                  <div className="action-btns">
                    <button
                      className={`icon-btn ${u.active ? 'edit' : 'activate'}`}
                      onClick={() => handleToggle(u)}
                      title={u.active ? 'Desactivar' : 'Activar'}
                    >
                      {u.active ? <UserX size={14} /> : <UserCheck size={14} />}
                    </button>
                    <button
                      className="icon-btn delete"
                      onClick={() => handleDelete(u)}
                      title="Eliminar usuario"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
