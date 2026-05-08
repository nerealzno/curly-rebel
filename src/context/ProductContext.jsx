import React, { createContext, useContext, useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, getDocs, doc, setDoc, updateDoc, deleteDoc } from 'firebase/firestore';

const ProductContext = createContext(null);

// Seed inicial — se usa si Firestore está vacío
const SEED_PRODUCTS = [
  { id: 'prod-1', name: 'Shampoo Curl Control', price: 22.0, tag: 'Paso 1', img: '/images/products/product_shampoo.png' },
  { id: 'prod-2', name: 'Acondicionador Profundo', price: 24.0, tag: 'Paso 2', img: '/images/products/product_conditioner.png' },
  { id: 'prod-3', name: 'Gel Definición Extra', price: 20.0, tag: 'Paso 3', img: '/images/products/product_gel.png' },
  { id: 'prod-4', name: 'Sérum Brillo Rebelde', price: 26.0, tag: 'Sellado', img: '/images/products/product_serum.png' },
];

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Cargar productos de Firestore
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const snapshot = await getDocs(collection(db, 'products'));
        if (!snapshot.empty) {
          const firestoreProducts = snapshot.docs.map((d) => ({
            id: d.id,
            ...d.data(),
          }));
          setProducts(firestoreProducts);
        } else {
          // Primera vez: subir seed a Firestore
          for (const p of SEED_PRODUCTS) {
            await setDoc(doc(db, 'products', p.id), {
              name: p.name,
              price: p.price,
              tag: p.tag,
              img: p.img,
            });
          }
          setProducts(SEED_PRODUCTS);
        }
      } catch (err) {
        console.warn('Error cargando productos de Firestore, usando seed:', err);
        setProducts(SEED_PRODUCTS);
      }
      setLoading(false);
    };
    fetchProducts();
  }, []);

  const addProduct = async (product) => {
    const id = `prod-${Date.now()}`;
    const newProduct = { ...product, id };
    try {
      await setDoc(doc(db, 'products', id), {
        name: product.name,
        price: product.price,
        tag: product.tag || '',
        img: product.img || '',
      });
    } catch (err) {
      console.warn('Error guardando producto en Firestore:', err);
    }
    setProducts((prev) => [...prev, newProduct]);
    return newProduct;
  };

  const updateProduct = async (id, updates) => {
    try {
      await updateDoc(doc(db, 'products', String(id)), updates);
    } catch (err) {
      console.warn('Error actualizando producto en Firestore:', err);
    }
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
  };

  const deleteProduct = async (id) => {
    try {
      await deleteDoc(doc(db, 'products', String(id)));
    } catch (err) {
      console.warn('Error eliminando producto de Firestore:', err);
    }
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <ProductContext.Provider value={{ products, loading, addProduct, updateProduct, deleteProduct }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};
