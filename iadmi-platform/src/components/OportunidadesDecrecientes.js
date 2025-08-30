import React, { useEffect, useRef } from 'react';

export default function OportunidadesDecrecientes() {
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
    <section className="cyber-gradient relative overflow-hidden min-h-screen flex items-center justify-center py-20">
      <div className="animated-line down" style={{ color: '#E53E3E' }}></div>
      
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div 
            ref={el => cardsRef.current[0] = el} 
            className="solution-card glass-effect-dark metric-card card-hover p-8 rounded-2xl opacity-0 transform translate-y-10 transition-all duration-700"
          >
            <div className="text-center mb-6">
              <div className="text-6xl font-black mb-4 text-red-500">
                -<span className="counter" data-target="35">0</span>%
              </div>
              <h3 className="text-2xl font-bold text-white">Opciones de Compra</h3>
            </div>
            <p className="text-gray-300 text-center">Reducción para millennials y Gen Z</p>
          </div>
          
          <div 
            ref={el => cardsRef.current[1] = el} 
            className="solution-card glass-effect-dark metric-card card-hover p-8 rounded-2xl opacity-0 transform translate-y-10 transition-all duration-700"
          >
            <div className="text-center mb-6">
              <div className="text-6xl font-black mb-4 text-red-500">
                -<span className="counter" data-target="42">0</span>%
              </div>
              <h3 className="text-2xl font-bold text-white">Créditos Aprobados</h3>
            </div>
            <p className="text-gray-300 text-center">Disminución en otorgamiento bancario</p>
          </div>
          
          <div 
            ref={el => cardsRef.current[2] = el} 
            className="solution-card glass-effect-dark metric-card card-hover p-8 rounded-2xl opacity-0 transform translate-y-10 transition-all duration-700"
          >
            <div className="text-center mb-6">
              <div className="text-6xl font-black mb-4 text-red-500">
                -<span className="counter" data-target="28">0</span>%
              </div>
              <h3 className="text-2xl font-bold text-white">Espacios de Renta</h3>
            </div>
            <p className="text-gray-300 text-center">Reducción en zonas universitarias</p>
          </div>
        </div>
      </div>
    </section>
  );
}

 "Crear componente OportunidadesDecrecientes"
