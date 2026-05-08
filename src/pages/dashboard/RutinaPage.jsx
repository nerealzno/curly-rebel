import { Droplets, Wind, Sun, Star } from 'lucide-react';
import './UserDashboard.css';

const STEPS = [
  { step: 1, icon: Droplets, title: 'Lavar',         desc: 'Shampoo Curl Control — masajea el cuero cabelludo durante 2 min.', product: 'Shampoo Curl Control',    color: '#e0f2fe' },
  { step: 2, icon: Droplets, title: 'Acondicionar',  desc: 'Acondicionador Profundo — deja actuar 5-10 min con mascarilla.', product: 'Acondicionador Profundo',  color: '#f0fdf4' },
  { step: 3, icon: Wind,     title: 'Definir',       desc: 'Gel Definición Extra — aplica rizo a rizo con el cabello húmedo.', product: 'Gel Definición Extra',    color: '#fdf4ff' },
  { step: 4, icon: Sun,      title: 'Sellar',        desc: 'Sérum Brillo Rebelde — unas gotas para activar el brillo final.', product: 'Sérum Brillo Rebelde',    color: '#fff7ed' },
];

export default function RutinaPage() {
  return (
    <div className="user-page">
      <div className="user-page-header">
        <h3>Mi Rutina Curly</h3>
        <p>Protocolo personalizado — Hidratación Profunda</p>
      </div>

      <div className="rutina-steps">
        {STEPS.map(({ step, icon: Icon, title, desc, product, color }) => (
          <div key={step} className="rutina-step" style={{ '--step-color': color }}>
            <div className="step-number">{step}</div>
            <div className="step-icon-wrap" style={{ background: color }}>
              <Icon size={22} color="var(--tertiary)" />
            </div>
            <div className="step-body">
              <h4 className="step-title">{title}</h4>
              <p className="step-desc">{desc}</p>
              <span className="step-product-tag">{product}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="user-card rutina-tip">
        <Star size={18} color="var(--tertiary)" />
        <div>
          <p className="tip-title">Consejo del día</p>
          <p className="tip-body">Recuerda hacer el squish-to-condish en la ducha para maximizar la hidratación. ¡Tus rizos te lo agradecerán!</p>
        </div>
      </div>
    </div>
  );
}
