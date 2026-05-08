import { Link } from 'react-router-dom';
import { Leaf } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="glass-nav navbar">
      <div className="content-container flex-between">
        <Link to="/" className="brand-logo flex-center">
          <Leaf size={28} color="var(--primary)" />
          <span>Curly Rebel</span>
        </Link>
        <div className="nav-links">
          <Link to="/" className="nav-link">Shop</Link>
          <Link to="/dashboard" className="nav-link">Dashboard</Link>
        </div>
        <div className="nav-actions flex-center">
          <Link to="/login" className="btn btn-secondary nav-btn">Login</Link>
        </div>
      </div>
    </nav>
  );
}
