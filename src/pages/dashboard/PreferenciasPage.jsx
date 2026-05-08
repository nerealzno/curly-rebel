import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Bell, Heart, Eye, Save } from 'lucide-react';
import './UserDashboard.css';

export default function PreferenciasPage() {
  const { user, updateProfile } = useAuth();
  const [prefs, setPrefs] = useState({
    emailOffers: user?.prefs?.emailOffers ?? true,
    emailOrders: user?.prefs?.emailOrders ?? true,
    emailRoutine: user?.prefs?.emailRoutine ?? false,
    showWishlist: user?.prefs?.showWishlist ?? true,
    newsletter: user?.prefs?.newsletter ?? false,
  });
  const [saved, setSaved] = useState(false);

  const toggle = (key) => setPrefs((p) => ({ ...p, [key]: !p[key] }));

  const handleSave = () => {
    updateProfile({ prefs });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const SECTIONS = [
    {
      icon: Bell,
      title: 'Notificaciones por email',
      items: [
        { key: 'emailOffers',  label: 'Ofertas y descuentos exclusivos' },
        { key: 'emailOrders',  label: 'Actualizaciones de mis pedidos' },
        { key: 'emailRoutine', label: 'Recordatorios de mi rutina curly' },
        { key: 'newsletter',   label: 'Newsletter mensual de Curly Rebel' },
      ],
    },
    {
      icon: Eye,
      title: 'Privacidad',
      items: [
        { key: 'showWishlist', label: 'Mostrar mi wishlist públicamente' },
      ],
    },
  ];

  return (
    <div className="user-page">
      {saved && <div className="user-toast">✓ Preferencias guardadas</div>}

      <div className="user-page-header">
        <h3>Preferencias</h3>
        <p>Gestiona tus notificaciones y privacidad</p>
      </div>

      {SECTIONS.map(({ icon: Icon, title, items }) => (
        <div key={title} className="user-card prefs-card">
          <h4 className="card-section-title">
            <Icon size={16} /> {title}
          </h4>
          <div className="prefs-list">
            {items.map(({ key, label }) => (
              <label key={key} className="pref-row">
                <span>{label}</span>
                <div
                  className={`toggle-switch ${prefs[key] ? 'on' : ''}`}
                  onClick={() => toggle(key)}
                >
                  <div className="toggle-thumb" />
                </div>
              </label>
            ))}
          </div>
        </div>
      ))}

      <div className="user-card danger-zone">
        <Heart size={16} color="#c62828" />
        <div>
          <p className="danger-title">Zona de peligro</p>
          <p className="danger-desc">Estas acciones son permanentes y no se pueden deshacer.</p>
        </div>
        <button className="danger-btn">Eliminar mi cuenta</button>
      </div>

      <button className="save-btn mt-standalone" onClick={handleSave}>
        <Save size={15} /> Guardar preferencias
      </button>
    </div>
  );
}
