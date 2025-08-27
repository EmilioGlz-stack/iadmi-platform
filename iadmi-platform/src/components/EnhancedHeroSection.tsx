import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Zap, Shield, Target } from 'lucide-react'

const EnhancedHeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-900">
      {/* Animated Cyberpunk Background */}
      <div className="absolute inset-0 z-0">
        <div className="relative w-full h-full">
          {/* Main Background Image */}
          <motion.div
            initial={{ scale: 1.1 }}
            animate={{ 
              scale: [1.1, 1.2, 1.1],
              filter: ['brightness(0.3)', 'brightness(0.4)', 'brightness(0.3)']
            }}
            transition={{ 
              duration: 8, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="absolute inset-0"
          >
            <img
              src="/images/futuro4.jpg"
              alt="Cyberpunk cityscape"
              className="w-full h-full object-cover"
            />
          </motion.div>
          
          {/* Animated Grid Overlay */}
          <motion.div 
            className="absolute inset-0 opacity-20"
            animate={{
              opacity: [0.15, 0.25, 0.15]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div 
              className="absolute inset-0 bg-grid-pattern"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(255, 215, 0, 0.03) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255, 215, 0, 0.03) 1px, transparent 1px)
                `,
                backgroundSize: '60px 60px'
              }}
            />
          </motion.div>

          {/* Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900/90 via-gray-800/70 to-gray-900/95" />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/50 via-transparent to-gray-900/50" />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-6xl md:text-8xl font-extrabold leading-tight"
          >
            <span className="block bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent drop-shadow-2xl">
              iAdmi
            </span>
            <span className="block text-white text-4xl md:text-5xl font-normal mt-2">
              Plataforma Inteligente
            </span>
          </motion.h1>

          {/* Mission Statement - Reduced to 2-3 lines */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="max-w-4xl mx-auto space-y-6"
          >
            <h2 className="text-2xl md:text-3xl font-semibold text-white leading-relaxed">
              Combatiendo la gentrificación a través de la
              <span className="text-yellow-400"> innovación tecnológica</span>
            </h2>
          </motion.div>

          {/* Key Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-8 mt-12"
          >
            {[
              { icon: Zap, text: 'Tecnología Disruptiva' },
              { icon: Shield, text: 'Protección Comunitaria' },
              { icon: Target, text: 'Impacto Social Real' }
            ].map((feature, index) => (
              <motion.div 
                key={index} 
                className="flex items-center space-x-3 text-white"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="p-3 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full shadow-lg">
                  <feature.icon className="w-6 h-6 text-black" />
                </div>
                <span className="font-medium text-lg">{feature.text}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-12"
          >
            <motion.button
              whileHover={{ 
                scale: 1.05, 
                boxShadow: '0 20px 40px rgba(255, 215, 0, 0.3)' 
              }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-semibold text-lg rounded-full flex items-center space-x-2 shadow-2xl hover:shadow-yellow-500/25 transition-all duration-300"
            >
              <span>Comenzar Ahora</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border-2 border-yellow-400 text-yellow-400 font-semibold text-lg rounded-full hover:bg-yellow-400 hover:text-black transition-all duration-300 backdrop-blur-sm"
            >
              Ver Demo
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-16 border-t border-gray-700/50"
          >
            {[
              { number: '10,000+', label: 'Propiedades Gestionadas' },
              { number: '95%', label: 'Reducción en Costos Administrativos' },
              { number: '500+', label: 'Comunidades Protegidas' }
            ].map((stat, index) => (
              <motion.div 
                key={index} 
                className="text-center"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="text-4xl font-semibold text-yellow-400 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-300 font-normal">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div 
          className="w-6 h-10 border-2 border-yellow-400 rounded-full flex justify-center backdrop-blur-sm bg-white/5"
          whileHover={{ scale: 1.1 }}
        >
          <div className="w-1 h-3 bg-yellow-400 rounded-full mt-2 animate-pulse" />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default EnhancedHeroSection