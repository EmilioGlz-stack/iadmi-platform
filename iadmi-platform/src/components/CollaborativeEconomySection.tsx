import React from 'react'
import { motion } from 'framer-motion'
import {
  Users,
  GraduationCap,
  Heart,
  Shield,
  Clock,
  Star,
  MessageCircle,
  CheckCircle,
  UserCheck
} from 'lucide-react'

const CollaborativeEconomySection = () => {
  const features = [
    {
      icon: GraduationCap,
      title: 'Administradores Universitarios',
      description: 'Estudiantes capacitados gestionan cada espacio con profesionalismo y dedicación',
      benefits: ['Atención personalizada', 'Horarios flexibles', 'Costos reducidos']
    },
    {
      icon: Users,
      title: 'Red de Roomies',
      description: 'Comunidad de jóvenes profesionales que colaboran en la gestión de espacios',
      benefits: ['Soporte 24/7', 'Networking natural', 'Experiencias compartidas']
    },
    {
      icon: Heart,
      title: 'Enfoque Humano',
      description: 'Priorizamos las relaciones personales y el sentido de comunidad',
      benefits: ['Trato cercano', 'Confianza mutua', 'Apoyo colaborativo']
    }
  ]

  const studentBenefits = [
    {
      icon: CheckCircle,
      text: 'Experiencia laboral real en administración'
    },
    {
      icon: CheckCircle,
      text: 'Ingresos flexibles compatibles con estudios'
    },
    {
      icon: CheckCircle,
      text: 'Red de contactos profesionales'
    },
    {
      icon: CheckCircle,
      text: 'Desarrollo de habilidades de liderazgo'
    }
  ]

  const clientBenefits = [
    {
      icon: Star,
      text: 'Atención personalizada y dedicada'
    },
    {
      icon: Shield,
      text: 'Administradores verificados y capacitados'
    },
    {
      icon: Clock,
      text: 'Disponibilidad extendida y flexible'
    },
    {
      icon: MessageCircle,
      text: 'Comunicación directa y ágil'
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-[#1a1a1a] to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-semibold text-white mb-6">
            Economía
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
              {' '}Colaborativa
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto font-normal leading-relaxed">
            Revolucionamos la gestión inmobiliaria con una red de estudiantes universitarios 
            que actúan como administradores inteligentes, creando valor compartido para todos.
          </p>
        </motion.div>

        {/* Main Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-yellow-400/10 to-yellow-600/5 rounded-2xl p-8 border border-yellow-500/20 hover:border-yellow-500/40 transition-all duration-300"
              >
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-xl mr-4">
                    <IconComponent className="w-6 h-6 text-black" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                </div>
                
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {feature.description}
                </p>
                
                <div className="space-y-2">
                  {feature.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-center text-sm text-yellow-300">
                      <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full mr-3" />
                      {benefit}
                    </div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Roomies as Administrators Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl p-12 mb-20"
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-3 mb-4">
              <div className="p-3 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full">
                <UserCheck className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-3xl md:text-4xl font-semibold text-gray-800">
                Roomies como Administradores
              </h3>
            </div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Nuestro modelo revolucionario conecta estudiantes universitarios talentosos 
              con propietarios de espacios, creando una red de administración colaborativa.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Student Benefits */}
            <div>
              <h4 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center">
                <GraduationCap className="w-6 h-6 mr-3 text-yellow-600" />
                Beneficios para Estudiantes
              </h4>
              <div className="space-y-4">
                {studentBenefits.map((benefit, index) => {
                  const IconComponent = benefit.icon
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center p-4 bg-green-50 rounded-lg border border-green-200"
                    >
                      <IconComponent className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{benefit.text}</span>
                    </motion.div>
                  )
                })}
              </div>
            </div>

            {/* Client Benefits */}
            <div>
              <h4 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center">
                <Users className="w-6 h-6 mr-3 text-yellow-600" />
                Beneficios para Clientes
              </h4>
              <div className="space-y-4">
                {clientBenefits.map((benefit, index) => {
                  const IconComponent = benefit.icon
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center p-4 bg-blue-50 rounded-lg border border-blue-200"
                    >
                      <IconComponent className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{benefit.text}</span>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Community Impact */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-3xl p-12">
            <h3 className="text-3xl md:text-4xl font-semibold text-black mb-6">
              Impacto Comunitario Real
            </h3>
            <p className="text-lg text-black/80 max-w-4xl mx-auto mb-8 leading-relaxed">
              Cada espacio gestionado por nuestros roomies genera empleo estudiantil, 
              reduce costos operativos y fortalece la economía local. Es más que tecnología: 
              es transformación social.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="text-4xl font-bold text-black mb-2">500+</div>
                <div className="text-black/70">Estudiantes Empleados</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-black mb-2">95%</div>
                <div className="text-black/70">Satisfacción del Cliente</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-black mb-2">24h</div>
                <div className="text-black/70">Tiempo de Respuesta</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default CollaborativeEconomySection