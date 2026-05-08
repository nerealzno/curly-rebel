import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { ShoppingCart } from 'lucide-react';
import './DashboardPage.css';

export default function DashboardPage() {
  return (
    <div className="dashboard-content">
      <Card hoverable className="orders-card">
        <div className="flex-between mb-sm">
           <h3>Pedidos Recientes</h3>
           <a href="#" className="view-all-link">Ver todo el historial</a>
        </div>
        
        <div className="order-list mt-md">
          {[
            { id: '#CR-98421', date: '14 Oct, 2024', status: 'Entregado', total: '46.00€', items: 2 },
            { id: '#CR-97210', date: '02 Sep, 2024', status: 'Entregado', total: '24.00€', items: 1 }
          ].map((order, idx) => (
            <div key={idx} className="order-item flex-between">
              <div className="order-info">
                <span className="order-id">{order.id}</span>
                <span className="order-date">{order.date} • {order.items} artículo(s)</span>
              </div>
              <div className="order-total">{order.total}</div>
              <div className="order-status flex-center">
                <div className="status-dot delivered"></div>
                {order.status}
              </div>
              <Button variant="secondary" size="sm">Ver Detalles</Button>
            </div>
          ))}
        </div>
      </Card>

      <Card hoverable className="subscription-card mt-lg">
         <h3>Mi Rutina Curly</h3>
         <p className="subtitle mt-sm mb-lg">Actualmente siguiendo el protocolo "Hidratación Profunda 3B". Recuerda sellar con aceite ligero hoy.</p>
         <div className="flex-between">
            <Button size="sm">Ver Paso a Paso</Button>
            <Button variant="secondary" size="sm">Editar Perfil</Button>
         </div>
      </Card>

      <Card className="cta-card mt-lg" style={{backgroundColor: 'var(--primary-container)'}}>
         <div className="flex-between align-center" style={{gap: '16px'}}>
            <div className="flex-center" style={{gap: '16px'}}>
              <div className="icon-circle">
                <ShoppingCart size={24} color="var(--primary-container)" />
              </div>
              <div>
                 <h3 style={{color: 'var(--on-primary-container)'}}>NUEVO PEDIDO</h3>
                 <p style={{color: 'var(--on-primary-container)', opacity: 0.8}}>¿Necesitas reponer favoritos?</p>
              </div>
            </div>
            <Button variant="secondary" style={{borderColor: 'var(--on-primary-container)', color: 'var(--on-primary-container)'}}>Ir a Tienda</Button>
         </div>
      </Card>
    </div>
  );
}
