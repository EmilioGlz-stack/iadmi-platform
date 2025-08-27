import React from 'react'
import { motion } from 'framer-motion'
import { 
  Home, 
  Shield, 
  Scale, 
  Calculator, 
  Bell, 
  Bot,
  ArrowRight
} from 'lucide-react'

const ServiceModules = () => {
  const services = [
    {
      id: 'domotica',
      icon: Home,
      title: 'Domótica',
      subtitle: 'Smart Home Automation',
      description: 'Sistemas inteligentes de automatización para propiedades modernas. Control de iluminación, clima, seguridad y energía desde una plataforma unificada.',
      features: ['Control remoto', 'Ahorro energético', 'Automatización inteligente'],
      gradient: 'from-blue-500 to-cyan-400',
      delay: 0
    },
    {
      id: 'seguridad',
      icon: Shield,
      title: 'Seguridad',
      subtitle: 'Security Services',
      description: 'Monitoreo 24/7, sistemas de videovigilancia inteligente y protocolos de seguridad avanzados para proteger propiedades y residentes.',
      features: ['Monitoreo 24/7', 'Video inteligente', 'Alertas instantáneas'],
      gradient: 'from-green-500 to-emerald-400',
      delay: 0.1
    },
    {
      id: 'legal',
      icon: Scale,
      title: 'Asesoría Legal',
      subtitle: 'Legal Advisory',
      description: 'Servicios jurídicos especializados en bienes raíces, contratos de arrendamiento y protección contra gentrificación.',
      features: ['Contratos seguros', 'Protección legal', 'Asesoría especializada'],
      gradient: 'from-purple-500 to-indigo-400',
      delay: 0.2
    },
    {
      id: 'contable',
      icon: Calculator,
      title: 'Contable',
      subtitle: 'Accounting Services',
      description: 'Gestión financiera integral, reportes automáticos, optimización fiscal y análisis de rentabilidad para propiedades.',
      features: ['Reportes automáticos', 'Optimización fiscal', 'Análisis ROI'],
      gradient: 'from-orange-500 to-red-400',
      delay: 0.3
    },
    {
      id: 'concierge',
      icon: Bell,
      title: 'Concierge',
      subtitle: 'Concierge Services',
      description: 'Servicios personalizados de conserjera, gestión de mantenimiento, atención a inquilinos y servicios de valor agregado.',
      features: ['Atención personalizada', 'Mantenimiento', 'Servicios premium'],
      gradient: 'from-pink-500 to-rose-400',
      delay: 0.4
    },
    {
      id: 'ai-admin',
      icon: Bot,
      title: 'Administrador Inteligente',
      subtitle: 'Personalized AI Administrator',
      description: 'IA personalizada que aprende de tus propiedades, automatiza tareas administrativas y optimiza la gestión en tiempo real.',
      features: ['IA personalizada', 'Automatización total', 'Aprendizaje continuo'],
      gradient: 'from-yellow-500 to-amber-400',
      delay: 0.5
    }
  ]

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-gray-900 to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-semibold text-white mb-4">
            Servicios
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
              {' '}Inteligentes
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-normal leading-relaxed">
            Seis módulos especializados que revolucionan la administración inmobiliaria 
            y combaten la gentrificación a través de la tecnología.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: service.delay }}
              whileHover={{ 
                y: -10, 
                boxShadow: '0 25px 50px rgba(0, 0, 0, 0.3)',
                scale: 1.02
              }}
              viewport={{ once: true }}
              className="group relative bg-gray-800/60 backdrop-blur-sm border border-gray-600/50 rounded-2xl p-6 overflow-hidden cursor-pointer transition-all duration-300 hover:border-yellow-500/50 hover:bg-gray-700/40"
            >
              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
              
              {/* Icon */}
              <div className={`relative z-10 inline-flex p-4 rounded-2xl bg-gradient-to-br ${service.gradient} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <div className="relative z-10 space-y-4">
                <div>
                  <h3 className="text-2xl font-semibold text-white mb-1 group-hover:text-yellow-400 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-400 font-normal">
                    {service.subtitle}
                  </p>
                </div>

                <p className="text-gray-300 leading-relaxed font-normal">
                  {service.description}
                </p>

                {/* Features */}
                <div className="space-y-2">
                  {service.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2 text-sm">
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${service.gradient}`} />
                      <span className="text-gray-300 font-normal">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <motion.button
                  whileHover={{ x: 5 }}
                  className="flex items-center space-x-2 text-yellow-400 font-medium group-hover:text-yellow-300 transition-colors duration-300 mt-6"
                >
                  <span>Explorar Servicio</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </motion.button>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-br from-yellow-400/10 to-transparent rounded-full group-hover:scale-150 transition-transform duration-700" />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-gradient-to-tr from-yellow-600/5 to-transparent rounded-full group-hover:scale-125 transition-transform duration-700" />
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center space-x-4 px-8 py-4 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full text-black font-semibold hover:shadow-lg hover:shadow-yellow-500/25 transition-all duration-300 cursor-pointer group"
          >
            <span>Solicitar Demo Personalizado</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ServiceModules