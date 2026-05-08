import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Heart } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from '../ui/Button';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import './Navbar.css';

export default function Navbar() {
  const { itemCount, toggleCart } = useCart();
  const { wishlistCount } = useWishlist();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container content-container">
        <Link to="/" className="navbar-logo">
          Curly Rebel
        </Link>
        
        <div className={`navbar-links ${mobileMenuOpen ? 'open' : ''}`}>
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Inicio</Link>
          <Link to="/shop" className={location.pathname.startsWith('/shop') ? 'active' : ''}>Tienda</Link>
          <Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>Nosotros</Link>
          
          <div className="navbar-actions mobile-only">
            <Link to="/login"><Button variant="secondary" className="btn-full mt-sm">Mi Cuenta</Button></Link>
          </div>
        </div>

        <div className="navbar-actions desktop-only">
          <Link to="/wishlist" className="icon-btn cart-btn" aria-label="Wishlist">
            <Heart size={24} />
            {wishlistCount > 0 && <span className="cart-badge">{wishlistCount}</span>}
          </Link>
          <button className="icon-btn cart-btn" aria-label="Cart" onClick={toggleCart}>
            <ShoppingCart size={24} />
            {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
          </button>
          <Link to="/login">
            <button className="icon-btn" aria-label="User Account">
              <User size={24} />
            </button>
          </Link>
        </div>

        <button 
          className="mobile-menu-btn" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
    </nav>
  );
}
