import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { db } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { user, isAuthenticated } = useAuth();

  // Cargar carrito: de Firestore si logueado, de localStorage si no
  useEffect(() => {
    const loadCart = async () => {
      if (isAuthenticated && user?.id) {
        try {
          const snap = await getDoc(doc(db, 'carts', user.id));
          if (snap.exists()) {
            setCartItems(snap.data().items || []);
            return;
          }
        } catch (err) {
          console.warn('Error cargando carrito de Firestore:', err);
        }
      }
      // Fallback: localStorage
      const saved = localStorage.getItem('curly_rebel_cart');
      if (saved) {
        try { setCartItems(JSON.parse(saved)); } catch (_) {}
      }
    };
    loadCart();
  }, [isAuthenticated, user?.id]);

  // Persistir: Firestore si logueado + siempre localStorage
  useEffect(() => {
    localStorage.setItem('curly_rebel_cart', JSON.stringify(cartItems));
    if (isAuthenticated && user?.id) {
      setDoc(doc(db, 'carts', user.id), { items: cartItems }, { merge: true })
        .catch((err) => console.warn('Error guardando carrito:', err));
    }
  }, [cartItems, isAuthenticated, user?.id]);

  const addToCart = (product, quantity = 1) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCartItems(prev => 
      prev.map(item => 
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const clearCart = () => setCartItems([]);

  const toggleCart = () => setIsCartOpen(!isCartOpen);

  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const itemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  const value = {
    cartItems,
    isCartOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    toggleCart,
    setIsCartOpen,
    cartTotal,
    itemCount
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}
