import React from 'react'
import { motion } from 'framer-motion'
import { 
  MapPin, 
  Phone, 
  Mail, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  Heart
} from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()
  
  const footerLinks = {
    'Plataforma': [
      { name: 'Administración Inteligente', href: '#admin' },
      { name: 'Renta Flexible', href: '#flexible' },
      { name: 'Venta Asequible', href: '#affordable' },
      { name: 'Servicios', href: '#services' }
    ],
    'Herramientas': [
      { name: 'Calculadora de Espacios', href: '#flexible' },
      { name: 'Generador de QR', href: '#admin' },
      { name: 'Calculadora Hipotecaria', href: '#affordable' },
      { name: 'Dashboard de Propiedades', href: '#' }
    ],
    'Comunidad': [
      { name: 'Manifiesto', href: '#manifesto' },
      { name: 'Blog', href: '#' },
      { name: 'Casos de Éxito', href: '#' },
      { name: 'Centro de Ayuda', href: '#' }
    ],
    'Legal': [
      { name: 'Términos de Servicio', href: '#' },
      { name: 'Política de Privacidad', href: '#' },
      { name: 'Cookies', href: '#' },
      { name: 'Contacto', href: '#' }
    ]
  }

  const socialLinks = [
    { icon: Facebook, href: '#', name: 'Facebook' },
    { icon: Twitter, href: '#', name: 'Twitter' },
    { icon: Instagram, href: '#', name: 'Instagram' },
    { icon: Linkedin, href: '#', name: 'LinkedIn' }
  ]

  return (
    <footer className="bg-gradient-to-b from-gray-800 to-gray-900 border-t border-gray-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center mb-4">
                  <img
                    src="/images/web logo pre.jpg"
                    alt="iAdmi"
                    className="h-10 w-auto"
                  />
                  <span className="ml-2 text-2xl font-semibold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                    iAdmi
                  </span>
                </div>
                
                <p className="text-[#f5f5dc] mb-6 leading-relaxed font-normal">
                  Revolucionando la administración inmobiliaria en México. 
                  Combatimos la gentrificación a través de tecnología innovadora 
                  y soluciones accesibles para todos.
                </p>

                {/* Contact Info */}
                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-[#f5f5dc]">
                    <MapPin className="w-4 h-4 mr-3 text-yellow-400 flex-shrink-0" />
                    <span>Ciudad de México, México</span>
                  </div>
                  <div className="flex items-center text-[#f5f5dc]">
                    <Phone className="w-4 h-4 mr-3 text-yellow-400 flex-shrink-0" />
                    <span>+52 55 1234 5678</span>
                  </div>
                  <div className="flex items-center text-[#f5f5dc]">
                    <Mail className="w-4 h-4 mr-3 text-yellow-400 flex-shrink-0" />
                    <span>contacto@iadmi.mx</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Links Columns */}
            {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                viewport={{ once: true }}
              >
                <h3 className="text-white font-medium mb-4">{category}</h3>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-[#f5f5dc] hover:text-yellow-400 transition-colors duration-300 text-sm font-normal"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="py-8 border-t border-gray-700/50"
        >
          <div className="text-center">
            <div className="max-w-4xl mx-auto">
              <h3 className="text-2xl font-semibold text-white mb-4 flex items-center justify-center">
                <Heart className="w-6 h-6 mr-2 text-red-400" />
                Nuestro Compromiso
              </h3>
              <p className="text-[#f5f5dc] leading-relaxed font-normal">
                En iAdmi creemos que la tecnología debe servir a las comunidades, no desplazarlas. 
                Cada herramienta que desarrollamos está diseñada para hacer la vivienda más accesible, 
                los servicios más eficientes y las comunidades más fuertes. 
                <span className="text-yellow-400 font-medium">
                  {' '}Juntos construimos un futuro inmobiliario más justo.
                </span>
              </p>
            </div>
          </div>
        </motion.div>

        {/* Bottom Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="py-6 border-t border-gray-700/50"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-gray-400 text-sm font-normal">
              © {currentYear} iAdmi Platform. Todos los derechos reservados. 
              <span className="text-yellow-400">Hecho con amor en México</span>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 bg-gray-800 hover:bg-gradient-to-r hover:from-yellow-400 hover:to-yellow-600 text-gray-400 hover:text-black rounded-lg transition-all duration-300"
                  aria-label={social.name}
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div 
          className="w-full h-full bg-repeat"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 215, 0, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 215, 0, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />
      </div>
    </footer>
  )
}

export default Footer