import { useState } from 'react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Blob } from '../components/ui/Blobs';
import { WavyDividerSmall } from '../components/ui/WavyDivider';
import { Sparkles, Droplet, Wind, ArrowRight, Heart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import './IndexPage.css';

export default function IndexPage() {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [activeMethod, setActiveMethod] = useState(0);
  const [selectedQuizType, setSelectedQuizType] = useState(null);
  
  return (
    <div className="index-page">
      {/* Hero Section */}
      <section className="hero-section content-container">
        <Blob color="primary" className="hero-blob" style={{ top: '-10%', right: '-5%', width: '40vw', height: '40vw' }} />
        <Blob color="secondary" className="hero-blob" style={{ bottom: '-10%', left: '-5%', width: '30vw', height: '30vw' }} />
        
        <div className="hero-content grid-12">
          <div className="hero-text" style={{ gridColumn: 'span 7' }}>
            <span className="eyebrow">CURLY REBEL | Love your texture</span>
            <h1 className="mt-sm">Rebélate contra lo liso.<br/>Abraza tu textura.</h1>
            <p className="mt-md subtitle">Descubre el poder de tu textura natural con nuestra línea de cuidado orgánico para rizos. Formulado botánicamente para hidratar, definir y liberar.</p>
            <div className="hero-actions mt-lg">
              <Button size="lg" className="mr-sm">Comprar Colección</Button>
              <Link to="/test">
                <Button size="lg" variant="secondary">Hacer el Test</Button>
              </Link>
            </div>
          </div>
          <div className="hero-image-container" style={{ gridColumn: 'span 5' }}>
             <div className="image-mask">
                <img src="/images/curly1.jpg" alt="Modelo con rizos espectaculares" />
             </div>
          </div>
        </div>
      </section>

      {/* Features Section - Interactive Accordion Redesign */}
      <section className="rebel-method-interactive-section content-container mt-xl mb-xl">
        <div className="text-center mb-xl">
           <span className="eyebrow text-tertiary">DESCUBRE LA MAGIA</span>
           <h2 className="editorial-heading mt-sm">El Método Rebelde.</h2>
           <WavyDividerSmall className="mx-auto" />
        </div>
        
        <div className="rebel-method-accordion">
          {[
            { num: "01", icon: <Droplet size={32} />, title: "Limpia & Purifica", desc: "Purifica el cuero cabelludo sin arrastrar los aceites naturales vitales para tu textura. Nuestra fórmula sin sulfatos respeta el manto ácido natural para que tu rizo nazca sano y fuerte." },
            { num: "02", icon: <Sparkles size={32} />, title: "Hidrata & Repara", desc: "Infusión profunda de nutrientes botánicos para recuperar la elasticidad natural. Actúa desde el interior de la hebra para un rizo jugoso, elástico y profundamente nutrido." },
            { num: "03", icon: <Wind size={32} />, title: "Estiliza & Fija", desc: "Fijación flexible sin acartonar. Movimiento libre y definición duradera con polímeros naturales que bloquean el encrespamiento incluso en alta humedad." }
          ].map((feat, idx) => (
            <div 
              key={idx} 
              className={`rebel-accordion-item ${activeMethod === idx ? 'active' : ''}`}
              onClick={() => setActiveMethod(idx)}
              onMouseEnter={() => setActiveMethod(idx)}
            >
               <div className="accordion-header">
                 <div className="accordion-title-wrap">
                   <span className="accordion-num">{feat.num}</span>
                   <h3>{feat.title}</h3>
                 </div>
                 <div className="accordion-icon">{feat.icon}</div>
               </div>
               
               <div className="accordion-body-wrapper">
                 <div className="accordion-body">
                   <p className="text-variant">{feat.desc}</p>
                 </div>
               </div>
            </div>
          ))}
        </div>
      </section>

      {/* Curly Method Section — Editorial */}
      <section className="curly-method-section content-container mt-xl mb-xl">
        {/* Header — full width */}
        <div className="curly-method-header text-center mb-xl">
          <span className="eyebrow text-tertiary">EL MÉTODO CURLY</span>
          <h2 className="mt-sm">¿Qué es el Método Curly Girl?</h2>
          <WavyDividerSmall className="mx-auto" />
          <p className="curly-method-intro mx-auto mt-md">
            El Método Curly Girl (MCG) es una rutina de cuidado capilar creada por Lorraine Massey que revolucionó la forma en que entendemos el cabello rizado. Se basa en eliminar los ingredientes agresivos y abrazar la textura natural de tu melena.
          </p>
        </div>

        {/* Two-column: Image + Rules */}
        <div className="curly-method-grid">
          <div className="curly-method-image-col">
            <div className="curly-method-image-wrapper">
              <img src="/images/curly4.jpg" alt="Método Curly Girl" className="curly-method-img" loading="lazy" />
              <div className="curly-method-badge">Método Curly Girl</div>
            </div>
          </div>

          <div className="curly-method-content-col">
            <div className="curly-rules-list">
              {[
                { num: "01", title: "Adiós a los sulfatos", desc: "Los sulfatos eliminan los aceites naturales que tus rizos necesitan para mantenerse hidratados y definidos." },
                { num: "02", title: "Cero siliconas insolubles", desc: "Las siliconas crean una capa artificial que impide la hidratación real. Opta por ingredientes solubles en agua." },
                { num: "03", title: "No al calor directo", desc: "Olvídate de planchas y secadores directos. Usa difusor a temperatura media o seca al aire para rizos sanos." },
                { num: "04", title: "Hidratación constante", desc: "El rizo necesita agua y nutrientes. Utiliza acondicionadores ricos, mascarillas semanales y leave-in a diario." },
                { num: "05", title: "Técnica de estilizado", desc: "Aprende el scrunch, plopping y finger coiling. La técnica es tan importante como el producto que uses." }
              ].map((rule, idx) => (
                <div key={idx} className="curly-rule-item">
                  <span className="curly-rule-num">{rule.num}</span>
                  <div className="curly-rule-content">
                    <h4>{rule.title}</h4>
                    <p className="text-variant">{rule.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="curly-method-cta mt-lg">
              <Link to="/test">
                <Button size="md">Descubre tu rutina ideal</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="products-section content-container mt-xl mb-xl">
        <div className="flex-between mb-lg">
           <h2>La Rutina Esencial</h2>
           <Button variant="secondary" style={{ display: 'flex', gap: '8px' }}>Ver todo <ArrowRight size={16}/></Button>
        </div>
        
        <div className="grid-12">
           {[
             { id: 1, name: "Shampoo Curl Control", price: 22.00, tag: "Paso 1", img: "/images/products/product_shampoo.png" },
             { id: 2, name: "Acondicionador Profundo", price: 24.00, tag: "Paso 2", img: "/images/products/product_conditioner.png" },
             { id: 3, name: "Gel Definición Extra", price: 20.00, tag: "Paso 3", img: "/images/products/product_gel.png" },
             { id: 4, name: "Sérum Brillo Rebelde", price: 26.00, tag: "Sellado", img: "/images/products/product_serum.png" }
           ].map((product) => (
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
                     <Heart size={18} fill={isInWishlist(product.id) ? "var(--error)" : "none"} color={isInWishlist(product.id) ? "var(--error)" : "var(--on-surface)"} />
                   </button>
                  <Link to={`/shop/${product.id}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
                    <div className="product-image-placeholder">
                      <img src={product.img} alt={product.name} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                    </div>
                    <div className="product-tag">{product.tag}</div>
                    <div className="product-info mt-sm">
                      <h4>{product.name}</h4>
                      <p className="price text-primary">{product.price.toFixed(2)}€</p>
                    </div>
                  </Link>
                  <div style={{ padding: '0 1rem 1rem' }}>
                    <Button className="btn-full" size="sm" onClick={() => addToCart(product)}>Añadir al Carrito</Button>
                  </div>
                </Card>
             </div>
           ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section content-container mt-xl mb-xl">
        <div className="text-center mb-xl">
           <span className="eyebrow text-tertiary">TESTIMONIOS</span>
           <h2 className="editorial-heading mt-sm">Voces de la Rebelión.</h2>
           <WavyDividerSmall className="mx-auto" />
        </div>
        
        <div className="testimonials-grid">
          {[
            { name: "Lucía M.", review: "Desde que uso el Método Rebelde, mis rizos han recuperado su forma natural. ¡Nunca los había visto tan definidos y con tanto brillo! El serum es magia pura.", rating: 5 },
            { name: "Elena G.", review: "Por fin productos que no pesan. Mi pelo es muy fino y ondulado, y la mayoría de cremas lo aplastaban. La mascarilla ligera me ha devuelto el volumen perdido.", rating: 5 },
            { name: "Marta R.", review: "La transición fue dura, pero la asesoría y estos productos lo hicieron todo más fácil. Olor increíble y resultados desde el primer lavado. Un 10 absoluto.", rating: 5 }
          ].map((testimonial, idx) => (
            <Card key={idx} className="testimonial-card">
              <div className="stars flex mb-md">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="var(--primary)" color="var(--primary)" />
                ))}
              </div>
              <p className="testimonial-quote text-variant mb-md">"{testimonial.review}"</p>
              <div className="testimonial-author text-tertiary font-bold">— {testimonial.name}</div>
            </Card>
          ))}
        </div>
      </section>

      {/* Interactive Final CTA Banner */}
      <section className="cta-interactive-section mb-xl mx-auto content-container">
        <div className="cta-interactive-content text-center">
          <span className="eyebrow text-tertiary mb-sm d-inline-block">DIAGNÓSTICO PERSONALIZADO</span>
          <h2 className="editorial-heading text-on-primary-container mb-sm">¿Cuál es tu patrón?</h2>
          <p className="mb-lg" style={{ maxWidth: '400px', margin: '0 auto', color: 'rgba(89, 108, 0, 0.7)' }}>
            Selecciona tu tipo de cabello para comenzar el test y descubrir tu rutina exacta.
          </p>
          
          <div className="hair-type-selector mt-lg mb-lg">
            {[
              { id: 'ondulado', label: 'Ondulado', icon: '〰️' },
              { id: 'rizado', label: 'Rizado', icon: '➿' },
              { id: 'afro', label: 'Afro', icon: '➰' }
            ].map((type) => (
              <button 
                key={type.id}
                className={`hair-type-pill ${selectedQuizType === type.id ? 'selected' : ''} ${selectedQuizType !== null && selectedQuizType !== type.id ? 'dimmed' : ''}`}
                onClick={() => setSelectedQuizType(type.id)}
              >
                <div className="pill-icon">{type.icon}</div>
                <div className="pill-label">{type.label}</div>
              </button>
            ))}
          </div>

          <div className={`cta-action-wrapper ${selectedQuizType !== null ? 'visible' : ''}`}>
            <Link to={`/test?tipo=${selectedQuizType}`}>
              <Button variant="primary" size="lg" className="cta-interactive-btn">
                Comenzar Test <ArrowRight size={18} className="ml-xs" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
