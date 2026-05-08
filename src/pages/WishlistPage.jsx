import { Link } from 'react-router-dom';
import { Heart, ShoppingCart } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { WavyDividerSmall } from '../components/ui/WavyDivider';

export default function WishlistPage() {
  const { wishlistItems, toggleWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <div className="content-container pt-xl pb-xl">
      <div className="text-center mb-xl">
        <h1>Tu Lista de Deseos</h1>
        <WavyDividerSmall className="mx-auto" />
        <p className="subtitle mx-auto mt-sm">Tus productos favoritos guardados para más tarde.</p>
      </div>

      {wishlistItems.length === 0 ? (
        <div className="text-center" style={{ padding: '60px 0' }}>
          <Heart size={64} className="mx-auto text-on-surface-variant mb-md" />
          <h3>Aún no tienes favoritos</h3>
          <p className="text-variant mb-md">Explora nuestra tienda y guarda los productos que más te gusten.</p>
          <Link to="/shop">
            <Button>Ir a la tienda</Button>
          </Link>
        </div>
      ) : (
        <>
          <div className="flex-between mb-lg">
            <p>Tienes {wishlistItems.length} producto(s) en tu lista.</p>
            <Button variant="secondary" size="sm" onClick={clearWishlist}>Vaciar Lista</Button>
          </div>
          
          <div className="grid-12">
            {wishlistItems.map((product) => (
              <div key={product.id} style={{ gridColumn: 'span 3' }}>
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
                     <Heart size={18} fill="var(--error)" color="var(--error)" />
                   </button>
                   
                   <div className="product-image-placeholder">
                     <img src={product.img} alt={product.name} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                   </div>
                   <div className="product-tag">{product.tag}</div>
                   <div className="product-info mt-sm">
                     <h4>{product.name}</h4>
                     <p className="price text-primary">{product.price.toFixed(2)}€</p>
                     <Button 
                       className="btn-full mt-sm" 
                       size="sm" 
                       onClick={() => addToCart(product)}
                       style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}
                     >
                       <ShoppingCart size={16} /> Añadir al Carrito
                     </Button>
                   </div>
                 </Card>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
