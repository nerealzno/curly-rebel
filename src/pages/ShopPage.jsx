import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, SlidersHorizontal, Heart } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { WavyDividerSmall } from '../components/ui/WavyDivider';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import './ShopPage.css';

const ProductCard = ({ product, addToCart, toggleWishlist, isInWishlist }) => {
  const [quantity, setQuantity] = useState(1);

  const increment = () => setQuantity(prev => prev + 1);
  const decrement = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  return (
    <Card hoverable className="product-card" style={{ position: 'relative' }}>
      <button 
        style={{
          position: 'absolute', 
          top: '12px', 
          right: '12px', 
          zIndex: 10,
          background: 'var(--surface)',
          border: 'none',
          borderRadius: '50%',
          width: '32px',
          height: '32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}
        onClick={() => toggleWishlist(product)}
      >
        <Heart size={18} fill={isInWishlist(product.id) ? "var(--error)" : "none"} color={isInWishlist(product.id) ? "var(--error)" : "var(--on-surface)"} />
      </button>
      <Link to={`/shop/${product.id}`} className="product-card-link">
        <div className="product-image-placeholder">
          <img src={product.img} alt={product.name} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        </div>
        <div className="product-tag">{product.tag}</div>
        <div className="product-info mt-sm">
          <h4 style={{ fontSize: '1.1rem', minHeight: '2.5rem' }}>{product.name}</h4>
          <p className="price text-primary mb-sm">{product.price.toFixed(2)}€</p>
        </div>
      </Link>
      <div style={{ padding: '0 1rem 1rem', display: 'flex', gap: '8px' }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          background: 'var(--surface-container-high)', 
          borderRadius: 'var(--radius-md)',
          padding: '4px'
        }}>
          <button 
            onClick={decrement}
            style={{ border: 'none', background: 'transparent', width: '28px', height: '28px', cursor: 'pointer', fontSize: '18px' }}
          >-</button>
          <span style={{ width: '24px', textAlign: 'center', fontSize: '14px', fontWeight: 'bold' }}>{quantity}</span>
          <button 
            onClick={increment}
            style={{ border: 'none', background: 'transparent', width: '28px', height: '28px', cursor: 'pointer', fontSize: '18px' }}
          >+</button>
        </div>
        <Button style={{ flex: 1 }} size="sm" onClick={() => { addToCart(product, quantity); setQuantity(1); }}>Añadir</Button>
      </div>
    </Card>
  );
};

export default function ShopPage() {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [activeCategory, setActiveCategory] = useState('Todos');

  const categories = ['Todos', 'Limpieza', 'Hidratación', 'Definición', 'Accesorios'];
  
  const products = [
    { id: 1, name: "Shampoo Curl Control", price: 22.00, tag: "Limpieza", img: "/images/products/product_shampoo.png" },
    { id: 2, name: "Acondicionador Profundo", price: 24.00, tag: "Hidratación", img: "/images/products/product_conditioner.png" },
    { id: 3, name: "Gel Definición Extra", price: 20.00, tag: "Definición", img: "/images/products/product_gel.png" },
    { id: 4, name: "Sérum Brillo Rebelde", price: 26.00, tag: "Definición", img: "/images/products/product_serum.png" },
    { id: 5, name: "Mascarilla Reparadora", price: 30.00, tag: "Hidratación", img: "/images/products/product_mask.png" },
    { id: 6, name: "Peine Púas Anchas", price: 12.00, tag: "Accesorios", img: "/images/products/product_comb.png" },
  ];

  const filteredProducts = activeCategory === 'Todos' 
    ? products 
    : products.filter(p => p.tag === activeCategory);

  return (
    <div className="shop-page content-container pt-xl pb-xl">
      <div className="shop-header text-center mb-xl">
         <h1>La Tienda Rebelde</h1>
         <WavyDividerSmall className="mx-auto" />
         <p className="subtitle mx-auto mt-sm">Fórmulas orgánicas diseñadas para cada tipo de patrón y porosidad.</p>
      </div>

      <div className="shop-toolbar flex-between mb-lg">
         <div className="search-bar">
            <Search size={20} className="search-icon" />
            <input type="text" placeholder="Buscar productos..." className="search-input" />
         </div>
         <Button variant="secondary" className="btn-sm" style={{ display: 'flex', gap: '8px' }}>
            <SlidersHorizontal size={16} /> Filtros
         </Button>
      </div>

      <div className="grid-12" style={{ gap: 'var(--spacing-xl)' }}>
        <aside className="shop-sidebar">
           <h3 className="mb-sm">Categorías</h3>
           <ul className="category-list">
             {categories.map(cat => (
               <li 
                 key={cat} 
                 className={activeCategory === cat ? 'active' : ''}
                 onClick={() => setActiveCategory(cat)}
               >
                 {cat}
               </li>
             ))}
           </ul>
        </aside>
        
        <main className="shop-grid">
           {filteredProducts.map((product) => (
             <ProductCard 
               key={product.id} 
               product={product} 
               addToCart={addToCart} 
               toggleWishlist={toggleWishlist} 
               isInWishlist={isInWishlist} 
             />
           ))}
        </main>
      </div>
    </div>
  );
}
