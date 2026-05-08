import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer content-container">
      <div className="footer-top-row">
        <div className="footer-brand">
          <span className="footer-logo">Curly Rebel</span>
          <p className="mt-sm">Rebélate contra los estándares. Abraza tu textura natural.</p>
        </div>
      </div>
      
      <div className="footer-main-row">
        <div className="footer-links-group">
          <div className="footer-links">
            <h4>TIENDA</h4>
            <ul>
              <li><Link to="/">Todos los productos</Link></li>
              <li><Link to="/">Rutina 3 Pasos</Link></li>
              <li><Link to="/">Accesorios</Link></li>
            </ul>
          </div>
          <div className="footer-links">
            <h4>EL MÉTODO</h4>
            <ul>
              <li><Link to="/">Porosidad</Link></li>
              <li><Link to="/">Patrones</Link></li>
              <li><Link to="/">Ingredientes</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-newsletter">
          <h4>ÚNETE AL CLUB REBELDE</h4>
          <p className="mt-sm mb-md" style={{ opacity: 0.8 }}>Suscríbete para recibir trucos sobre tu porosidad, ofertas secretas y lanzamientos antes que nadie.</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Tu correo electrónico..." className="newsletter-input" />
            <button className="newsletter-btn">→</button>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2024 Curly Rebel. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
