import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, Star, ChevronRight, Minus, Plus, Leaf, Droplet, ShieldCheck, Truck, RotateCcw, Award, ArrowLeft } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { WavyDividerSmall } from '../components/ui/WavyDivider';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import './ProductDetailPage.css';

// Extended product catalog with full details
const PRODUCT_CATALOG = [
  {
    id: 1,
    name: "Shampoo Curl Control",
    price: 22.00,
    tag: "Limpieza",
    img: "/images/products/product_shampoo.png",
    description: "Limpieza suave y respetuosa sin sulfatos agresivos. Nuestra fórmula botánica purifica el cuero cabelludo eliminando residuos sin arrastrar los aceites naturales que tus rizos necesitan para mantenerse definidos e hidratados.",
    longDescription: "Formulado específicamente para cabellos rizados, ondulados y afro, este champú sin sulfatos utiliza tensioactivos derivados del coco para una limpieza eficaz pero delicada. Respeta el manto ácido natural del cuero cabelludo mientras elimina la acumulación de producto, contaminación y exceso de grasa.",
    ingredients: ["Aqua", "Aloe Barbadensis Leaf Juice", "Cocamidopropyl Betaine", "Glycerin", "Panthenol", "Jojoba Oil", "Rosemary Extract", "Vitamin E"],
    usage: "Aplica sobre el cabello mojado. Masajea suavemente el cuero cabelludo con las yemas de los dedos. Enjuaga bien. Para mejores resultados, continúa con el Acondicionador Profundo.",
    volume: "300ml",
    rating: 4.8,
    reviewCount: 127,
    badges: ["Sin Sulfatos", "Vegano", "Cruelty Free"],
    category: "Limpieza"
  },
  {
    id: 2,
    name: "Acondicionador Profundo",
    price: 24.00,
    tag: "Hidratación",
    img: "/images/products/product_conditioner.png",
    description: "Hidratación intensiva que penetra la cutícula para devolver la elasticidad perdida. Tu rizo recuperará su rebote natural y un brillo espectacular desde la primera aplicación.",
    longDescription: "Este acondicionador de alto rendimiento combina manteca de karité, aceite de argán y proteínas de seda para restaurar la estructura interna del cabello. Ideal para rizos deshidratados, porosos o dañados por tratamientos químicos.",
    ingredients: ["Aqua", "Cetearyl Alcohol", "Shea Butter", "Argan Oil", "Hydrolyzed Silk Protein", "Coconut Oil", "Aloe Vera", "Chamomile Extract"],
    usage: "Después del shampoo, aplica de medios a puntas evitando la raíz. Desenreda con peine de púas anchas. Deja actuar 3-5 minutos. Enjuaga con agua fría para sellar la cutícula.",
    volume: "300ml",
    rating: 4.9,
    reviewCount: 203,
    badges: ["Sin Siliconas", "Orgánico", "Cruelty Free"],
    category: "Hidratación"
  },
  {
    id: 3,
    name: "Gel Definición Extra",
    price: 20.00,
    tag: "Definición",
    img: "/images/products/product_gel.png",
    description: "Fijación flexible sin efecto acartonado. Define cada rizo con precisión y bloquea el encrespamiento incluso en condiciones de alta humedad, manteniendo el movimiento natural.",
    longDescription: "Gel de definición con polímeros naturales derivados del lino y la semilla de chía. Proporciona una fijación fuerte pero flexible que resiste la humedad durante todo el día. Se puede aplicar sobre cabello mojado o seco para refrescar los rizos entre lavados.",
    ingredients: ["Aqua", "Flaxseed Extract", "Chia Seed Gel", "PVP", "Glycerin", "Aloe Vera Juice", "Essential Oil Blend", "Citric Acid"],
    usage: "Sobre cabello mojado, aplica una cantidad generosa sección por sección. Utiliza la técnica scrunch para formar los rizos. Deja secar al aire o con difusor. Rompe el cast cuando esté completamente seco.",
    volume: "250ml",
    rating: 4.7,
    reviewCount: 156,
    badges: ["Fijación Fuerte", "Sin Alcohol", "Vegano"],
    category: "Definición"
  },
  {
    id: 4,
    name: "Sérum Brillo Rebelde",
    price: 26.00,
    tag: "Sellado",
    img: "/images/products/product_serum.png",
    description: "El toque final perfecto. Sella la hidratación, aporta un brillo espectacular y protege contra el daño ambiental. Unas pocas gotas transforman completamente el acabado de tus rizos.",
    longDescription: "Sérum ligero y no graso formulado con aceite de argán orgánico, vitamina E y extracto de camelia. Sella la cutícula del cabello para retener la hidratación, aportando un brillo natural sin pesar. También actúa como protector térmico hasta 230°C.",
    ingredients: ["Argan Oil", "Camellia Oil", "Vitamin E", "Jojoba Oil", "Cyclomethicone", "Dimethiconol", "Fragrance Blend"],
    usage: "Frota 2-3 gotas entre las palmas. Aplica sobre las puntas y medios del cabello seco o húmedo. No enjuagar. Perfecto como paso final de tu rutina o para refrescar entre lavados.",
    volume: "50ml",
    rating: 4.9,
    reviewCount: 89,
    badges: ["Protector Térmico", "Orgánico", "Sin Parabenos"],
    category: "Definición"
  },
  {
    id: 5,
    name: "Mascarilla Reparadora",
    price: 30.00,
    tag: "Hidratación",
    img: "/images/products/product_mask.png",
    description: "Tratamiento intensivo semanal que repara y reconstruye el cabello dañado desde su interior. Devuelve la fuerza, elasticidad y vitalidad perdida a tus rizos.",
    longDescription: "Mascarilla de tratamiento profundo con una alta concentración de manteca de karité, proteínas de trigo hidrolizadas y aceite de aguacate. Diseñada para cabellos muy dañados, con alta porosidad o en proceso de transición capilar. Uso semanal recomendado.",
    ingredients: ["Aqua", "Shea Butter", "Avocado Oil", "Hydrolyzed Wheat Protein", "Honey Extract", "Keratin", "Coconut Oil", "Rosemary Oil"],
    usage: "Aplica generosamente sobre cabello limpio y húmedo de medios a puntas. Cubre con un gorro térmico. Deja actuar 15-30 minutos. Enjuaga bien con agua tibia. Usa una vez por semana.",
    volume: "250ml",
    rating: 4.8,
    reviewCount: 174,
    badges: ["Reparación Profunda", "Orgánico", "Sin Sulfatos"],
    category: "Hidratación"
  },
  {
    id: 6,
    name: "Peine Púas Anchas",
    price: 12.00,
    tag: "Accesorios",
    img: "/images/products/product_comb.png",
    description: "Peine de madera natural con púas extra anchas, diseñado específicamente para desenredar cabello rizado sin romper el patrón de rizo ni causar frizz.",
    longDescription: "Fabricado en madera de sándalo sostenible con un acabado ultra suave. Las púas anchas y redondeadas se deslizan sin enganchar, desenredando con mínima rotura. La madera natural ayuda a distribuir los aceites del cuero cabelludo y reduce la electricidad estática.",
    ingredients: ["Madera de Sándalo Sostenible", "Acabado con Aceite de Jojoba"],
    usage: "Úsalo sobre cabello húmedo con acondicionador para desenredar de puntas a raíz. También ideal para distribuir producto de styling. Limpia con un paño húmedo. Evita sumergir en agua.",
    volume: "1 unidad",
    rating: 4.6,
    reviewCount: 63,
    badges: ["Madera Natural", "Eco-Friendly", "Artesanal"],
    category: "Accesorios"
  }
];

const REVIEWS = [
  { name: "Lucía M.", rating: 5, date: "Hace 2 semanas", text: "¡Increíble! Desde el primer uso noté la diferencia. Mis rizos tienen más definición y brillo que nunca. Totalmente recomendado.", verified: true },
  { name: "Elena G.", rating: 5, date: "Hace 1 mes", text: "Por fin un producto que no pesa mi pelo fino. Perfecto para onduladas que quieren definición sin perder volumen.", verified: true },
  { name: "Marta R.", rating: 4, date: "Hace 1 mes", text: "Muy buena calidad y olor increíble. Le quito una estrella porque el envío tardó un poco más de lo esperado, pero el producto es top.", verified: true },
  { name: "Carmen S.", rating: 5, date: "Hace 2 meses", text: "Llevo 3 meses usándolo y la transformación de mis rizos es brutal. Mi cabello nunca había estado tan sano.", verified: true },
  { name: "Ana P.", rating: 5, date: "Hace 3 meses", text: "El mejor producto para rizos que he probado en años. La fórmula es suave pero súper efectiva.", verified: false },
];

export default function ProductDetailPage() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('descripcion');
  const [addedToCart, setAddedToCart] = useState(false);

  const product = PRODUCT_CATALOG.find(p => p.id === parseInt(productId));

  // Scroll to top on product change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setQuantity(1);
    setActiveTab('descripcion');
    setAddedToCart(false);
  }, [productId]);

  if (!product) {
    return (
      <div className="content-container pt-xl pb-xl text-center" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <h2>Producto no encontrado</h2>
        <p className="text-variant mt-sm mb-lg">El producto que buscas no existe o ha sido eliminado.</p>
        <Link to="/shop"><Button>Volver a la tienda</Button></Link>
      </div>
    );
  }

  const relatedProducts = PRODUCT_CATALOG.filter(p => p.id !== product.id).slice(0, 3);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  };

  const increment = () => setQuantity(prev => prev + 1);
  const decrement = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  // Calculate average stars for display
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <Star
          key={i}
          size={16}
          fill={i < Math.floor(rating) ? "var(--primary)" : "none"}
          color={i < Math.floor(rating) ? "var(--primary)" : "var(--outline-variant)"}
        />
      );
    }
    return stars;
  };

  return (
    <div className="product-detail-page">
      {/* Breadcrumb */}
      <div className="content-container pt-lg">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Inicio</Link>
          <ChevronRight size={14} />
          <Link to="/shop">Tienda</Link>
          <ChevronRight size={14} />
          <span className="current">{product.name}</span>
        </nav>
      </div>

      {/* Main Product Section */}
      <section className="product-detail-main content-container pt-lg pb-xl">
        <div className="product-detail-grid">
          
          {/* Product Image */}
          <div className="product-detail-gallery">
            <div className="product-main-image">
              <img src={product.img} alt={product.name} />
              <div className="product-badges-overlay">
                {product.badges.map((badge, idx) => (
                  <span key={idx} className="product-badge-pill">{badge}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="product-detail-info">
            <span className="product-detail-tag">{product.tag}</span>
            <h1 className="product-detail-title">{product.name}</h1>
            
            <div className="product-detail-rating">
              <div className="stars-row">
                {renderStars(product.rating)}
              </div>
              <span className="rating-number">{product.rating}</span>
              <span className="rating-count">({product.reviewCount} reseñas)</span>
            </div>

            <p className="product-detail-description">{product.description}</p>

            <div className="product-detail-price-row">
              <span className="product-detail-price">{product.price.toFixed(2)}€</span>
              <span className="product-detail-volume">{product.volume}</span>
            </div>

            {/* Quantity & Actions */}
            <div className="product-detail-actions">
              <div className="quantity-selector">
                <button onClick={decrement} className="qty-btn" aria-label="Reducir cantidad">
                  <Minus size={18} />
                </button>
                <span className="qty-value">{quantity}</span>
                <button onClick={increment} className="qty-btn" aria-label="Aumentar cantidad">
                  <Plus size={18} />
                </button>
              </div>
              <button 
                className={`add-to-cart-btn ${addedToCart ? 'added' : ''}`} 
                onClick={handleAddToCart}
              >
                <ShoppingCart size={20} />
                {addedToCart ? '¡Añadido!' : 'Añadir al Carrito'}
              </button>
              <button 
                className="wishlist-btn-detail" 
                onClick={() => toggleWishlist(product)}
                aria-label="Añadir a favoritos"
              >
                <Heart 
                  size={22} 
                  fill={isInWishlist(product.id) ? "var(--error)" : "none"} 
                  color={isInWishlist(product.id) ? "var(--error)" : "var(--on-surface)"} 
                />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="trust-badges">
              <div className="trust-badge-item">
                <Truck size={20} />
                <span>Envío gratis +35€</span>
              </div>
              <div className="trust-badge-item">
                <RotateCcw size={20} />
                <span>Devolución 30 días</span>
              </div>
              <div className="trust-badge-item">
                <Award size={20} />
                <span>Garantía de calidad</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="product-tabs-section content-container pb-xl">
        <div className="product-tabs-nav">
          <button 
            className={`tab-btn ${activeTab === 'descripcion' ? 'active' : ''}`}
            onClick={() => setActiveTab('descripcion')}
          >
            Descripción
          </button>
          <button 
            className={`tab-btn ${activeTab === 'ingredientes' ? 'active' : ''}`}
            onClick={() => setActiveTab('ingredientes')}
          >
            Ingredientes
          </button>
          <button 
            className={`tab-btn ${activeTab === 'uso' ? 'active' : ''}`}
            onClick={() => setActiveTab('uso')}
          >
            Modo de Uso
          </button>
          <button 
            className={`tab-btn ${activeTab === 'resenas' ? 'active' : ''}`}
            onClick={() => setActiveTab('resenas')}
          >
            Reseñas ({product.reviewCount})
          </button>
        </div>

        <div className="product-tab-content">
          {activeTab === 'descripcion' && (
            <div className="tab-panel fade-in">
              <p className="tab-lead-text">{product.longDescription}</p>
              <div className="product-features-grid">
                <div className="product-feature">
                  <Leaf size={28} className="feature-icon" />
                  <h4>100% Orgánico</h4>
                  <p>Ingredientes de origen natural y sostenible.</p>
                </div>
                <div className="product-feature">
                  <ShieldCheck size={28} className="feature-icon" />
                  <h4>Dermatológicamente Testado</h4>
                  <p>Seguro para pieles sensibles y cueros cabelludos delicados.</p>
                </div>
                <div className="product-feature">
                  <Droplet size={28} className="feature-icon" />
                  <h4>Hidratación Duradera</h4>
                  <p>Fórmula que retiene la humedad hasta 72 horas.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'ingredientes' && (
            <div className="tab-panel fade-in">
              <p className="tab-lead-text mb-lg">Nuestra fórmula está compuesta por ingredientes cuidadosamente seleccionados para maximizar el cuidado de tu textura natural.</p>
              <div className="ingredients-list">
                {product.ingredients.map((ing, idx) => (
                  <span key={idx} className="ingredient-chip">{ing}</span>
                ))}
              </div>
              <div className="ingredients-note mt-lg">
                <Leaf size={18} />
                <span>Sin sulfatos · Sin siliconas · Sin parabenos · Sin alcoholes secantes</span>
              </div>
            </div>
          )}

          {activeTab === 'uso' && (
            <div className="tab-panel fade-in">
              <p className="tab-lead-text">{product.usage}</p>
              <div className="usage-steps mt-lg">
                {product.usage.split('. ').filter(s => s.trim()).map((step, idx) => (
                  <div key={idx} className="usage-step">
                    <div className="step-number">{idx + 1}</div>
                    <p>{step.trim().endsWith('.') ? step.trim() : step.trim() + '.'}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'resenas' && (
            <div className="tab-panel fade-in">
              <div className="reviews-summary mb-xl">
                <div className="reviews-score">
                  <span className="big-score">{product.rating}</span>
                  <div>
                    <div className="stars-row">{renderStars(product.rating)}</div>
                    <span className="review-total">{product.reviewCount} reseñas</span>
                  </div>
                </div>
              </div>
              <div className="reviews-list">
                {REVIEWS.map((review, idx) => (
                  <div key={idx} className="review-item">
                    <div className="review-header">
                      <div className="review-author">
                        <div className="review-avatar">{review.name.charAt(0)}</div>
                        <div>
                          <strong>{review.name}</strong>
                          {review.verified && <span className="verified-badge">✓ Compra verificada</span>}
                        </div>
                      </div>
                      <span className="review-date">{review.date}</span>
                    </div>
                    <div className="stars-row mt-sm mb-sm">{renderStars(review.rating)}</div>
                    <p className="review-text">{review.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Related Products */}
      <section className="related-products-section content-container pb-xl">
        <div className="text-center mb-xl">
          <span className="eyebrow text-tertiary">COMPLETA TU RUTINA</span>
          <h2 className="editorial-heading mt-sm">Productos Relacionados</h2>
          <WavyDividerSmall className="mx-auto" />
        </div>

        <div className="related-products-grid">
          {relatedProducts.map((relProduct) => (
            <Link to={`/shop/${relProduct.id}`} key={relProduct.id} className="related-product-link">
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
                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleWishlist(relProduct); }}
                >
                  <Heart size={18} fill={isInWishlist(relProduct.id) ? "var(--error)" : "none"} color={isInWishlist(relProduct.id) ? "var(--error)" : "var(--on-surface)"} />
                </button>
                <div className="product-image-placeholder">
                  <img src={relProduct.img} alt={relProduct.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div className="product-tag">{relProduct.tag}</div>
                <div className="product-info mt-sm">
                  <h4>{relProduct.name}</h4>
                  <p className="price text-primary">{relProduct.price.toFixed(2)}€</p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
