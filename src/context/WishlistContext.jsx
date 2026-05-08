import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { db } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const WishlistContext = createContext();

export function useWishlist() {
  return useContext(WishlistContext);
}

export function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useState([]);
  const { user, isAuthenticated } = useAuth();

  // Cargar wishlist: de Firestore si logueado, de localStorage si no
  useEffect(() => {
    const loadWishlist = async () => {
      if (isAuthenticated && user?.id) {
        try {
          const snap = await getDoc(doc(db, 'wishlists', user.id));
          if (snap.exists()) {
            setWishlistItems(snap.data().items || []);
            return;
          }
        } catch (err) {
          console.warn('Error cargando wishlist de Firestore:', err);
        }
      }
      // Fallback: localStorage
      const saved = localStorage.getItem('curly_rebel_wishlist');
      if (saved) {
        try { setWishlistItems(JSON.parse(saved)); } catch (_) {}
      }
    };
    loadWishlist();
  }, [isAuthenticated, user?.id]);

  // Persistir: Firestore si logueado + siempre localStorage
  useEffect(() => {
    localStorage.setItem('curly_rebel_wishlist', JSON.stringify(wishlistItems));
    if (isAuthenticated && user?.id) {
      setDoc(doc(db, 'wishlists', user.id), { items: wishlistItems }, { merge: true })
        .catch((err) => console.warn('Error guardando wishlist:', err));
    }
  }, [wishlistItems, isAuthenticated, user?.id]);

  const toggleWishlist = (product) => {
    setWishlistItems(prev => {
      const isAlreadyInWishlist = prev.some(item => item.id === product.id);
      if (isAlreadyInWishlist) {
        return prev.filter(item => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const isInWishlist = (productId) => {
    return wishlistItems.some(item => item.id === productId);
  };

  const clearWishlist = () => setWishlistItems([]);

  const wishlistCount = wishlistItems.length;

  const value = {
    wishlistItems,
    toggleWishlist,
    isInWishlist,
    clearWishlist,
    wishlistCount
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}
