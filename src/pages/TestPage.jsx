import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Blob } from '../components/ui/Blobs';
import { WavyDividerSmall } from '../components/ui/WavyDivider';
import { useCart } from '../context/CartContext';
import { CheckCircle2, ShoppingCart, RefreshCw } from 'lucide-react';
import './TestPage.css';

export default function TestPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [isCalculating, setIsCalculating] = useState(false);
  
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const questions = [
    {
      id: 'pattern',
      title: '¿Cómo definirías tu patrón de rizo?',
      options: [
        { id: '2', label: 'Ondulado (Tipo 2)', desc: 'Ondas sueltas tipo S que nacen desde más abajo.' },
        { id: '3', label: 'Rizado (Tipo 3)', desc: 'Tirabuzones o espirales bien marcadas desde la raíz.' },
        { id: '4', label: 'Afro (Tipo 4)', desc: 'Espirales muy cerradas, zigzag o textura muy densa.' }
      ]
    },
    {
      id: 'thickness',
      title: '¿Cuál es el grosor de cada hebra de tu cabello?',
      options: [
        { id: 'fino', label: 'Fino', desc: 'Apenas lo notas al frotar una hebra entre tus dedos. Pierde volumen rápido.' },
        { id: 'medio', label: 'Medio', desc: 'Lo notas entre los dedos, tiene cuerpo natural.' },
        { id: 'grueso', label: 'Grueso', desc: 'Se siente como un hilo grueso. Es fuerte pero propenso a resecarse.' }
      ]
    },
    {
      id: 'porosity',
      title: '¿Cuánto tarda tu pelo en mojarse por completo y en secarse?',
      options: [
        { id: 'baja', label: 'Tarda mucho en mojarse y en secar', desc: 'Porosidad Baja: Las cutículas están muy cerradas. Repela el agua.' },
        { id: 'media', label: 'Tiempo normal', desc: 'Porosidad Media: Absorbe y retiene la hidratación fácilmente.' },
        { id: 'alta', label: 'Se moja rápido y se seca volando', desc: 'Porosidad Alta: Cutículas abiertas. Absorbe rápido pero pierde el agua igual de rápido.' }
      ]
    },
    {
      id: 'damage',
      title: '¿Has sometido tu cabello a tratamientos químicos o calor extremo?',
      options: [
        { id: 'virgen', label: 'No, está natural', desc: 'Cabello sano, sin tintes ni decoloraciones.' },
        { id: 'tinte', label: 'Sí, tinte o mechas', desc: 'Lleva algo de proceso químico, necesita cuidado extra.' },
        { id: 'danado', label: 'Muy dañado', desc: 'Decoloraciones fuertes, alisados o mucho uso de plancha.' }
      ]
    },
    {
      id: 'goal',
      title: '¿Cuál es tu principal objetivo ahora mismo?',
      options: [
        { id: 'volumen', label: 'Volumen Extremo', desc: 'Quiero que mi cabello ocupe espacio y tenga movimiento libre.' },
        { id: 'definicion', label: 'Definición Máxima', desc: 'Busco rizos marcados, sin frizz y que aguanten varios días.' },
        { id: 'reparacion', label: 'Reparación e Hidratación', desc: 'Mi prioridad es que deje de romperse y vuelva a brillar.' }
      ]
    }
  ];

  const handleSelect = (optionId) => {
    const questionId = questions[currentStep].id;
    const newAnswers = { ...answers, [questionId]: optionId };
    setAnswers(newAnswers);
    
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Finished, calculate results
      setIsCalculating(true);
      setShowResult(true);
      
      // Simulate calculation time for UX
      setTimeout(() => {
        setIsCalculating(false);
      }, 2000);
    }
  };

  // Simple logic to determine the recommended products
  const getRecommendedProducts = () => {
    let recommendations = [];
    
    // Base cleaner based on thickness and porosity
    if (answers.thickness === 'fino' || answers.porosity === 'baja') {
      recommendations.push({ id: 1, name: "Shampoo Curl Control", price: 22.00, tag: "Limpieza Suave", img: "/images/products/product_shampoo.png" });
    } else {
      recommendations.push({ id: 1, name: "Shampoo Hydration Max", price: 22.00, tag: "Limpieza Profunda", img: "/images/products/product_shampoo.png" });
    }

    // Conditioner / Mask based on damage and porosity
    if (answers.damage === 'danado' || answers.porosity === 'alta' || answers.goal === 'reparacion') {
      recommendations.push({ id: 5, name: "Mascarilla Reparadora", price: 30.00, tag: "Tratamiento", img: "/images/products/product_mask.png" });
    } else {
      recommendations.push({ id: 2, name: "Acondicionador Profundo", price: 24.00, tag: "Hidratación", img: "/images/products/product_conditioner.png" });
    }

    // Styler based on goal and pattern
    if (answers.goal === 'volumen') {
      recommendations.push({ id: 7, name: "Mousse Volumen Aéreo", price: 18.00, tag: "Fijación Ligera", img: "/images/products/product_mousse.png" });
    } else if (answers.pattern === '4' || answers.goal === 'definicion') {
      recommendations.push({ id: 3, name: "Gel Definición Extra", price: 20.00, tag: "Fijación Fuerte", img: "/images/products/product_gel.png" });
    }

    // Sealant for high porosity or thick hair
    if (answers.porosity === 'alta' || answers.thickness === 'grueso') {
      recommendations.push({ id: 4, name: "Sérum Brillo Rebelde", price: 26.00, tag: "Sellado", img: "/images/products/product_serum.png" });
    }

    return recommendations;
  };

  const addRoutineToCart = () => {
    const products = getRecommendedProducts();
    products.forEach(p => addToCart(p));
  };

  return (
    <div className="test-page content-container pt-xl pb-xl" style={{ position: 'relative', minHeight: '80vh' }}>
      <Blob color="secondary" style={{ top: '10%', right: '10%', width: '40vw', height: '40vw' }} />
      <Blob color="primary" style={{ bottom: '10%', left: '5%', width: '30vw', height: '30vw' }} />
      
      <div className="test-container mx-auto" style={{ position: 'relative', zIndex: 10 }}>
         
         {!showResult ? (
           <>
             <div className="text-center mb-xl">
                <span className="eyebrow">DIAGNÓSTICO REBELDE</span>
                <h1 className="mt-sm">Encuentra tu rutina perfecta</h1>
                <WavyDividerSmall className="mx-auto" />
                <div className="progress-bar mt-md">
                  <div className="progress-fill" style={{ width: `${((currentStep) / questions.length) * 100}%` }}></div>
                </div>
                <p className="subtitle mx-auto mt-sm">Paso {currentStep + 1} de {questions.length}</p>
             </div>

             <Card className="quiz-card" style={{ animation: 'fadeIn 0.5s ease-out' }}>
                <h2 className="text-center mb-lg">{questions[currentStep].title}</h2>
                <div className="options-grid">
                   {questions[currentStep].options.map((opt) => (
                     <button 
                       key={opt.id} 
                       className="option-btn" 
                       onClick={() => handleSelect(opt.id)}
                     >
                        <h4>{opt.label}</h4>
                        <p>{opt.desc}</p>
                     </button>
                   ))}
                </div>
             </Card>

             <div className="flex-center mt-lg">
                {currentStep > 0 && (
                  <Button variant="secondary" onClick={() => setCurrentStep(currentStep - 1)}>
                    Volver
                  </Button>
                )}
             </div>
           </>
         ) : (
           <div className="results-container text-center" style={{ animation: 'fadeIn 0.8s ease-out' }}>
             {isCalculating ? (
               <div className="calculating-state py-xl">
                 <RefreshCw size={64} className="spin text-primary mx-auto mb-md" />
                 <h2>Analizando tus respuestas...</h2>
                 <p className="text-variant mt-sm">Creando la alquimia perfecta para tus rizos.</p>
               </div>
             ) : (
               <>
                 <span className="eyebrow text-tertiary">RESULTADO 100% PERSONALIZADO</span>
                 <h1 className="mt-sm mb-md">Tu Rutina Ideal</h1>
                 <p className="subtitle mx-auto mb-xl">
                   Basándonos en tu porosidad, patrón y objetivos, hemos formulado este cóctel botánico exacto para ti.
                 </p>
                 
                 <div className="grid-12 text-left mb-xl">
                   {getRecommendedProducts().map((product, idx) => (
                     <div key={idx} style={{ gridColumn: 'span 4' }}>
                        <Card hoverable className="product-card">
                          <div className="product-image-placeholder">
                            <img src={product.img} alt={product.name} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                          </div>
                          <div className="product-tag">{product.tag}</div>
                          <div className="product-info mt-sm">
                            <h4>{product.name}</h4>
                            <p className="price text-primary">{product.price.toFixed(2)}€</p>
                          </div>
                        </Card>
                     </div>
                   ))}
                 </div>

                 <Card className="summary-card mb-lg" style={{ backgroundColor: 'var(--surface-container-lowest)' }}>
                   <h3 className="mb-md">¿Por qué esta rutina?</h3>
                   <ul className="text-left" style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                     <li style={{ display: 'flex', gap: '12px' }}>
                       <CheckCircle2 color="var(--primary)" size={24} style={{ flexShrink: 0 }} />
                       <span>Tu nivel de porosidad requiere un balance específico entre agua y aceites selladores.</span>
                     </li>
                     <li style={{ display: 'flex', gap: '12px' }}>
                       <CheckCircle2 color="var(--primary)" size={24} style={{ flexShrink: 0 }} />
                       <span>El fijador seleccionado te dará el resultado exacto que buscas (volumen vs definición) sin pesar en tu grosor de cabello.</span>
                     </li>
                   </ul>
                 </Card>

                 <div className="flex-center" style={{ gap: '16px', flexWrap: 'wrap' }}>
                   <Button size="lg" onClick={addRoutineToCart} style={{ display: 'flex', gap: '8px' }}>
                     <ShoppingCart size={20} /> Añadir Rutina Completa al Carrito
                   </Button>
                   <Button variant="secondary" size="lg" onClick={() => { setShowResult(false); setCurrentStep(0); setAnswers({}); }}>
                     Repetir Test
                   </Button>
                 </div>
               </>
             )}
           </div>
         )}
      </div>
    </div>
  );
}
