import { User, FileText, ShoppingCart, Settings } from 'lucide-react';
import './Sidebar.css';

export default function Sidebar({ activeTab = 'perfil' }) {
  return (
    <aside className="dashboard-sidebar">
      <div className="profile-summary">
         <h3>Elena Rebel</h3>
         <span className="member-since">MIEMBRO DESDE 2023</span>
      </div>
      <ul className="sidebar-menu">
        <li className={activeTab === 'perfil' ? 'active' : ''}><User size={20} /> Perfil</li>
        <li className={activeTab === 'historial' ? 'active' : ''}><FileText size={20} /> Historial</li>
        <li className={activeTab === 'suscripciones' ? 'active' : ''}><ShoppingCart size={20} /> Suscripciones</li>
        <li className={activeTab === 'preferencias' ? 'active' : ''}><Settings size={20} /> Preferencias</li>
      </ul>
    </aside>
  );
}
