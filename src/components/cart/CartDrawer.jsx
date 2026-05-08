import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import Button from '../ui/Button';
import './CartDrawer.css';

export default function CartDrawer() {
  const { isCartOpen, setIsCartOpen, cartItems, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();

  const handleCheckout = () => {
    alert("¡Gracias por tu compra! Tu pedido se ha procesado con éxito.");
    clearCart();
    setIsCartOpen(false);
  };

  if (!isCartOpen) return null;

  return (
    <>
      <div className="cart-overlay" onClick={() => setIsCartOpen(false)}></div>
      <div className={`cart-drawer ${isCartOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h3>Tu Carrito</h3>
          <button className="close-btn" onClick={() => setIsCartOpen(false)}>
            <X size={24} />
          </button>
        </div>

        <div className="cart-body">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <ShoppingBag size={48} className="mb-sm text-tertiary" />
              <p>Tu carrito está vacío.</p>
              <Button 
                variant="secondary" 
                className="mt-md" 
                onClick={() => setIsCartOpen(false)}
              >
                Seguir comprando
              </Button>
            </div>
          ) : (
            <div className="cart-items-list">
              {cartItems.map(item => (
                <div key={item.id} className="cart-item">
                  <img src={item.img || item.image} alt={item.name} className="cart-item-img" />
                  <div className="cart-item-details">
                    <h4>{item.name}</h4>
                    <span className="cart-item-price">{item.price.toFixed(2)}€</span>
                    <div className="cart-quantity-controls">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus size={14}/></button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus size={14}/></button>
                    </div>
                  </div>
                  <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                    <X size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total flex-between mb-sm">
              <span>Total</span>
              <span>{cartTotal.toFixed(2)}€</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Button variant="primary" style={{ width: '100%' }} onClick={handleCheckout}>Finalizar Compra</Button>
              <Button variant="secondary" style={{ width: '100%' }} onClick={() => setIsCartOpen(false)}>Seguir Comprando</Button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
