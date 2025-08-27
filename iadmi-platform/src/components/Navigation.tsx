import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, User, LogIn, LogOut } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import AuthModal from './AuthModal'

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const { user, signOut } = useAuth()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'Administración Inteligente', href: '#admin' },
    { name: 'Renta Flexible', href: '#flexible' },
    { name: 'Venta Asequible', href: '#affordable' }
  ]

  const mobileMenuItems = [
    { name: 'Herramientas', href: '#tools' },
    { name: 'Manifiesto', href: '#manifesto' },
    { name: 'Comunidad', href: '#community' }
  ]

  const handleAuthAction = () => {
    if (user) {
      signOut()
    } else {
      setIsAuthModalOpen(true)
    }
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-lg' 
            : 'bg-white/90 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center"
            >
              <img
                src="/images/web logo pre.jpg"
                alt="iAdmi"
                className="h-8 w-auto"
              />
              <span className="ml-2 text-xl font-semibold text-gray-800">
                iAdmi
              </span>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-gray-800 hover:text-yellow-600 transition-colors duration-300 relative group font-medium"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-yellow-400 to-yellow-600 transition-all duration-300 group-hover:w-full" />
                </motion.a>
              ))}
            </div>

            {/* Auth & Mobile Menu */}
            <div className="flex items-center space-x-4">
              {/* Auth Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAuthAction}
                className="hidden md:flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-medium rounded-full hover:shadow-lg hover:shadow-yellow-500/25 transition-all duration-300"
              >
                {user ? (
                  <>
                    <User className="w-4 h-4" />
                    <span>Perfil</span>
                  </>
                ) : (
                  <>
                    <LogIn className="w-4 h-4" />
                    <span>Ingresar</span>
                  </>
                )}
              </motion.button>

              {/* Mobile Menu Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 text-gray-800 hover:text-yellow-600 transition-colors"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ 
            opacity: isMobileMenuOpen ? 1 : 0, 
            height: isMobileMenuOpen ? 'auto' : 0 
          }}
          transition={{ duration: 0.3 }}
          className="md:hidden overflow-hidden bg-white/95 backdrop-blur-md border-t border-gray-200"
        >
          <div className="px-4 py-4 space-y-4">
            {/* Desktop nav items for mobile */}
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block text-gray-800 hover:text-yellow-600 transition-colors duration-300 py-2 font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            
            <div className="border-t border-gray-200 pt-4">
              {mobileMenuItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="block text-gray-800 hover:text-yellow-600 transition-colors duration-300 py-2 font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
            </div>

            {/* Mobile Auth */}
            <button
              onClick={handleAuthAction}
              className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-medium rounded-full mt-4"
            >
              {user ? (
                <>
                  <LogOut className="w-4 h-4" />
                  <span>Cerrar Sesión</span>
                </>
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  <span>Ingresar</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </motion.nav>

      {/* Auth Modal */}
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
      />
    </>
  )
}

export default Navigation