import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { User, Mail, Sparkles, Save } from 'lucide-react';
import './UserDashboard.css';

const CURL_TYPES = ['2A', '2B', '2C', '3A', '3B', '3C', '4A', '4B', '4C'];

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.name ?? '',
    email: user?.email ?? '',
    curlType: user?.curlType ?? '',
    bio: user?.bio ?? '',
  });
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile(form);
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const initials = user?.name
    ? user.name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()
    : '?';

  return (
    <div className="user-page">
      {saved && <div className="user-toast">✓ Perfil actualizado correctamente</div>}

      {/* Profile card */}
      <div className="profile-hero">
        <div className="profile-avatar-lg">{initials}</div>
        <div>
          <h3 className="profile-name">{user?.name}</h3>
          <p className="profile-email"><Mail size={13} /> {user?.email}</p>
          {user?.curlType && (
            <span className="curl-type-badge"><Sparkles size={12} /> Tipo {user.curlType}</span>
          )}
        </div>
        <button
          className={`edit-toggle-btn ${editing ? 'cancel' : ''}`}
          onClick={() => setEditing(!editing)}
        >
          {editing ? 'Cancelar' : 'Editar perfil'}
        </button>
      </div>

      {/* Edit form */}
      {editing ? (
        <form onSubmit={handleSave} className="user-card">
          <h4 className="card-section-title">Editar información</h4>
          <div className="form-grid">
            <div className="uf-group">
              <label><User size={13} /> Nombre completo</label>
              <input name="name" value={form.name} onChange={handleChange} required />
            </div>
            <div className="uf-group">
              <label><Mail size={13} /> Email</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} required />
            </div>
            <div className="uf-group">
              <label><Sparkles size={13} /> Tipo de rizo</label>
              <select name="curlType" value={form.curlType} onChange={handleChange}>
                <option value="">Selecciona tu tipo</option>
                {CURL_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="uf-group span-full">
              <label>Sobre mí / mi cabello</label>
              <textarea name="bio" value={form.bio} onChange={handleChange} rows={3} placeholder="Cuéntanos sobre tu cabello y tu rutina…" />
            </div>
          </div>
          <button type="submit" className="save-btn">
            <Save size={15} /> Guardar cambios
          </button>
        </form>
      ) : (
        <div className="user-card">
          <h4 className="card-section-title">Información de cuenta</h4>
          <div className="info-grid">
            <div className="info-row">
              <span className="info-label">Nombre</span>
              <span className="info-value">{user?.name ?? '—'}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Email</span>
              <span className="info-value">{user?.email ?? '—'}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Tipo de rizo</span>
              <span className="info-value">{user?.curlType ? `Tipo ${user.curlType}` : 'No especificado'}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Miembro desde</span>
              <span className="info-value">{user?.joinedYear ?? new Date().getFullYear()}</span>
            </div>
            {user?.bio && (
              <div className="info-row span-full">
                <span className="info-label">Sobre mí</span>
                <span className="info-value">{user.bio}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
