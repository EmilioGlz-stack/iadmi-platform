import React, { useEffect, useRef } from 'react';

export default function ProblemasCrecientes() {
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          const counter = entry.target.querySelector('.counter');
          if (counter) {
            const target = parseInt(counter.dataset.target);
            const duration = 2500;
            const step = target / (duration / 16);
            let current = 0;
            
            const timer = setInterval(() => {
              current += step;
              if (current >= target) {
                current = target;
                clearInterval(timer);
              }
              counter.textContent = Math.floor(current);
            }, 16);
          }
        }
      });
    }, { threshold: 0.15 });

    cardsRef.current.forEach(card => observer.observe(card));
    
    return () => {
      cardsRef.current.forEach(card => observer.unobserve(card));
    };
  }, []);

  return (
    <section className="tech-gradient relative overflow-hidden min-h-screen flex items-center justify-center py-20">
      <div className="animated-line" style={{ color: '#FBBF24' }}></div>
      
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div 
            ref={el => cardsRef.current[0] = el} 
            className="problem-card glass-effect metric-card card-hover p-8 rounded-2xl opacity-0 transform translate-y-10 transition-all duration-700"
          >
            <div className="text-center mb-6">
              <div className="text-6xl font-black mb-4 text-yellow-400">
                +<span className="counter" data-target="47">0</span>%
              </div>
              <h3 className="text-2xl font-bold text-white">Precios de la Vivienda</h3>
            </div>
            <p className="text-gray-300 text-center">Incremento promedio en zonas metropolitanas</p>
          </div>
          
          <div 
            ref={el => cardsRef.current[1] = el} 
            className="problem-card glass-effect metric-card card-hover p-8 rounded-2xl opacity-0 transform translate-y-10 transition-all duration-700"
          >
            <div className="text-center mb-6">
              <div className="text-6xl font-black mb-4 text-yellow-400">
                +<span className="counter" data-target="62">0</span>%
              </div>
              <h3 className="text-2xl font-bold text-white">Desplazados</h3>
            </div>
            <p className="text-gray-300 text-center">Familias obligadas a mudarse por costos</p>
          </div>
          
          <div 
            ref={el => cardsRef.current[2] = el} 
            className="problem-card glass-effect metric-card card-hover p-8 rounded-2xl opacity-0 transform translate-y-10 transition-all duration-700"
          >
            <div className="text-center mb-6">
              <div className="text-6xl font-black mb-4 text-yellow-400">
                +<span className="counter" data-target="89">0</span>%
              </div>
              <h3 className="text-2xl font-bold text-white">Especulación</h3>
            </div>
            <p className="text-gray-300 text-center">Propiedades compradas para inversión</p>
          </div>
        </div>
      </div>
    </section>
  );
}

 "Crear componente ProblemasCrecientes"
