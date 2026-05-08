import { useState } from 'react';
import { ShieldCheck, Heart, Leaf, Sparkles, Feather, ChevronDown } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Blob } from '../components/ui/Blobs';
import { WavyDividerSmall } from '../components/ui/WavyDivider';
import { Link } from 'react-router-dom';
import './AboutPage.css';

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState(0);
  const [activeCard, setActiveCard] = useState(null);

  const faqs = [
    { q: "¿Sus productos son aptos para el Método Curly?", a: "Absolutamente. Formulamos estrictamente sin sulfatos agresivos, siliconas insolubles, ceras pesadas ni alcoholes secantes." },
    { q: "¿En cuánto tiempo veré resultados?", a: "La mayoría de nuestras rebeldes notan mayor hidratación desde el primer lavado, y una definición transformada tras 3-4 semanas de transición capilar." },
    { q: "¿Hacen envíos internacionales?", a: "Actualmente enviamos a toda Europa y América del Norte. Estamos trabajando para llegar pronto a toda Latinoamérica." }
  ];
  return (
    <div className="about-page">
      {/* Editorial Hero Section */}
      <section className="editorial-hero content-container">
        <div className="editorial-hero-grid">
          <div className="editorial-hero-text">
            <span className="eyebrow text-tertiary">NUESTRAS RAÍCES</span>
            <h1 className="editorial-hero-title mt-sm mb-md">Rebelándonos contra lo liso y aburrido.</h1>
            <p className="lead-text mb-xl">
              Curly Rebel nació de la frustración de no encontrar productos que entendieran la complejidad y belleza de los rizos. Somos más que una marca, somos un movimiento para liberar tu textura natural.
            </p>
          </div>
          <div className="editorial-hero-image-wrapper">
            <img src="/images/curly2.jpg" alt="Curly Rebel Aesthetic" className="editorial-hero-img" loading="eager" />
            <div className="editorial-badge">Fundada en 2026</div>
          </div>
        </div>
      </section>

      {/* Section 2: Minimalist Editorial Story */}
      <section className="minimal-story-section pt-xl pb-xl mt-xl">
        <div className="content-container">
          <div className="minimal-story-grid">
            
            {/* Left side: Editorial Image */}
            <div className="minimal-story-image-wrapper">
              <img src="/images/curly3.jpg" alt="Textura de cabello" className="minimal-story-image" loading="lazy" />
              <div className="minimal-image-caption">Rebeldes desde 2026.</div>
            </div>

            {/* Right side: Clean Typography */}
            <div className="minimal-story-content">
              <span className="eyebrow text-tertiary">NUESTRA HISTORIA</span>
              <h2 className="minimal-story-title mt-sm mb-lg">De la necesidad<br />a la revolución.</h2>
              
              <div className="minimal-story-text mb-xl">
                <p className="lead-text mb-md">
                  Todo empezó en una cocina, mezclando aceites esenciales, mantecas vegetales y aloe vera buscando la pócima perfecta para domar el frizz sin aplastar el volumen.
                </p>
                <p className="text-variant">
                  La industria nos decía que nuestro cabello estaba "desordenado". Nosotros decidimos que nuestro cabello estaba perfectamente bien; eran los productos los que estaban rotos.
                </p>
              </div>

              {/* Architectural Stats */}
              <div className="minimal-stats-grid">
                <div className="minimal-stat">
                  <h4>100%</h4>
                  <span>Orgánico</span>
                </div>
                <div className="minimal-stat">
                  <h4>0%</h4>
                  <span>Sulfatos</span>
                </div>
                <div className="minimal-stat">
                  <h4>+10k</h4>
                  <span>Rebeldes</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Section 3: Editorial Ingredients */}
      <section className="editorial-ingredients-section content-container mt-xl mb-xl pt-xl pb-xl">
        <div className="text-center mb-xl">
          <span className="eyebrow text-tertiary">LA MAGIA DETRÁS</span>
          <h2 className="editorial-heading mt-sm">Botánica de<br/>Alto Rendimiento.</h2>
        </div>
        
        <div className="ingredients-minimal-grid">
          
          <div className="ingredient-minimal-item">
            <div className="ingredient-number">01</div>
            <h4 className="mt-md mb-sm">Aloe Vera Puro</h4>
            <div className="editorial-divider-short mb-md"></div>
            <p className="text-variant">La base de nuestra hidratación. Aporta agua directamente al córtex del cabello, asegurando flexibilidad duradera.</p>
          </div>

          <div className="ingredient-minimal-item">
            <div className="ingredient-number">02</div>
            <h4 className="mt-md mb-sm">Aceite de Jojoba</h4>
            <div className="editorial-divider-short mb-md"></div>
            <p className="text-variant">El simulador natural del sebo capilar, perfecto para sellar la humedad sin pesar ni asfixiar el poro.</p>
          </div>

          <div className="ingredient-minimal-item">
            <div className="ingredient-number">03</div>
            <h4 className="mt-md mb-sm">Proteína de Seda</h4>
            <div className="editorial-divider-short mb-md"></div>
            <p className="text-variant">Estructura y fuerza para rizos que han perdido su rebote natural, reparando la cutícula desde dentro.</p>
          </div>

        </div>
      </section>

      {/* Values Section */}
      <section className="values-section-editorial pt-xl pb-xl mb-xl">
        <div className="values-wave-top">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z" fill="#FFE4FA"/>
          </svg>
        </div>
        <div className="content-container" style={{ position: 'relative', zIndex: 10 }}>
          
          <div className="values-header text-center mb-xl">
            <span className="eyebrow">NUESTRA FILOSOFÍA</span>
            <h2 className="mt-sm">Valores Fundamentales</h2>
          </div>

          {(() => {
            const values = [
              { id: 0, icon: <ShieldCheck size={36} />, title: "Toxic-Free", 
                desc: "Nuestras fórmulas están libres de sulfatos agresivos, siliconas secantes, ceras pesadas y alcoholes que dañan el rizo. Lo que tu cabello no necesita, no está en nuestro bote.",
                tag: "Sin sulfatos · Sin siliconas · Sin parabenos" },
              { id: 1, icon: <Heart size={36} />, title: "Cruelty Free", 
                desc: "El respeto es la base de la rebeldía. Amamos a los animales y por ello, todos nuestros tests se realizan exclusivamente en rizos humanos voluntarios, jamás en animales.",
                tag: "Certificado Leaping Bunny" },
              { id: 2, icon: <Leaf size={36} />, title: "Eco Conscious", 
                desc: "Devolvemos a la tierra lo que nos da. Utilizamos envases reciclados y reciclables, minimizando nuestra huella de carbono en cada etapa de producción y envío.",
                tag: "Packaging 100% reciclable" }
            ];
            const selected = activeCard ?? 0;
            const current = values[selected];

            return (
              <div className="values-tabs-wrapper">
                {/* Tab pills */}
                <div className="values-tabs">
                  {values.map(v => (
                    <button 
                      key={v.id}
                      className={`values-tab ${selected === v.id ? 'values-tab--active' : ''}`}
                      onClick={() => setActiveCard(v.id)}
                    >
                      <span className="values-tab-icon">{v.icon}</span>
                      <span>{v.title}</span>
                    </button>
                  ))}
                </div>

                {/* Content panel */}
                <div className="values-panel" key={selected}>
                  <div className="values-panel-left">
                    <span className="values-panel-num">0{selected + 1}</span>
                  </div>
                  <div className="values-panel-right">
                    <h3>{current.title}</h3>
                    <p className="mt-sm">{current.desc}</p>
                    <div className="values-panel-tag mt-lg">{current.tag}</div>
                  </div>
                </div>
              </div>
            );
          })()}

        </div>
      </section>

      {/* Editorial FAQ Section */}
      <section className="editorial-faq-section content-container mt-xl mb-xl pt-xl">
        <div className="editorial-faq-grid">
          <div className="editorial-faq-header">
            <span className="eyebrow text-tertiary">DUDAS COMUNES</span>
            <h2 className="editorial-heading mt-sm mb-md">Preguntas<br/>Frecuentes.</h2>
            <p className="lead-text">Resolver tus dudas es nuestro primer paso para empoderar tu cabello. Si no encuentras tu respuesta aquí, contáctanos.</p>
          </div>
          <div className="editorial-faq-list">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`editorial-faq-item ${openFaq === index ? 'active' : ''}`}
                onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
              >
                <div className="editorial-faq-question">
                  <h4>{faq.q}</h4>
                  <div className="editorial-faq-icon">
                    <span className="horizontal-line"></span>
                    <span className="vertical-line"></span>
                  </div>
                </div>
                <div className="editorial-faq-answer">
                  <p className="text-variant">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial CTA Banner */}
      <section className="editorial-cta-banner mt-xl">
        <div className="content-container">
          <div className="editorial-cta-content text-center">
            <span className="eyebrow text-tertiary">ÚNETE AL MOVIMIENTO</span>
            <h2 className="editorial-heading mt-md mb-md">¿Lista para unirte a la rebelión?</h2>
            <p className="lead-text" style={{ maxWidth: '600px', margin: '0 auto 3.5rem auto' }}>
              Descubre exactamente qué necesitan tus rizos en menos de 2 minutos con nuestro diagnóstico inteligente.
            </p>
            <Link to="/test" style={{ textDecoration: 'none' }}>
              <button className="editorial-cta-btn">Hacer Test Capilar <span className="arrow">→</span></button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
