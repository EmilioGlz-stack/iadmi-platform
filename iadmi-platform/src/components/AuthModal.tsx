import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Mail, Lock, User } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useAuth } from '@/contexts/AuthContext'

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
}

const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres')
})

const registerSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Las contraseñas no coinciden',
  path: ['confirmPassword']
})

type LoginForm = z.infer<typeof loginSchema>
type RegisterForm = z.infer<typeof registerSchema>

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true)
  const { signIn, signUp } = useAuth()
  
  const loginForm = useForm<LoginForm>({
    resolver: zodResolver(loginSchema)
  })
  
  const registerForm = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema)
  })

  const handleLogin = async (data: LoginForm) => {
    try {
      await signIn(data.email, data.password)
      onClose()
      loginForm.reset()
    } catch (error) {
      // Error handled by auth context
    }
  }

  const handleRegister = async (data: RegisterForm) => {
    try {
      await signUp(data.email, data.password)
      onClose()
      registerForm.reset()
    } catch (error) {
      // Error handled by auth context
    }
  }

  const toggleMode = () => {
    setIsLogin(!isLogin)
    loginForm.reset()
    registerForm.reset()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md mx-4 bg-gray-900 border border-yellow-500/20 rounded-2xl p-6 shadow-2xl"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">
                {isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'}
              </h2>
              <p className="text-gray-400">
                {isLogin 
                  ? 'Accede a tu cuenta de iAdmi' 
                  : 'Únete a la revolución inmobiliaria'
                }
              </p>
            </div>

            {isLogin ? (
              <form onSubmit={loginForm.handleSubmit(handleLogin)} className="space-y-4">
                <div>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                    <input
                      {...loginForm.register('email')}
                      type="email"
                      placeholder="Email"
                      className="w-full pl-10 pr-4 py-3 bg-stone-100 border border-stone-300 rounded-lg text-gray-800 placeholder-gray-500 focus:border-yellow-500 focus:outline-none transition-colors"
                    />
                  </div>
                  {loginForm.formState.errors.email && (
                    <p className="text-red-400 text-sm mt-1">
                      {loginForm.formState.errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                    <input
                      {...loginForm.register('password')}
                      type="password"
                      placeholder="Contraseña"
                      className="w-full pl-10 pr-4 py-3 bg-stone-100 border border-stone-300 rounded-lg text-gray-800 placeholder-gray-500 focus:border-yellow-500 focus:outline-none transition-colors"
                    />
                  </div>
                  {loginForm.formState.errors.password && (
                    <p className="text-red-400 text-sm mt-1">
                      {loginForm.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loginForm.formState.isSubmitting}
                  className="w-full py-3 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-semibold rounded-lg hover:shadow-lg hover:shadow-yellow-500/25 transition-all duration-300 disabled:opacity-50"
                >
                  {loginForm.formState.isSubmitting ? 'Iniciando...' : 'Iniciar Sesión'}
                </button>
              </form>
            ) : (
              <form onSubmit={registerForm.handleSubmit(handleRegister)} className="space-y-4">
                <div>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                    <input
                      {...registerForm.register('email')}
                      type="email"
                      placeholder="Email"
                      className="w-full pl-10 pr-4 py-3 bg-stone-100 border border-stone-300 rounded-lg text-gray-800 placeholder-gray-500 focus:border-yellow-500 focus:outline-none transition-colors"
                    />
                  </div>
                  {registerForm.formState.errors.email && (
                    <p className="text-red-400 text-sm mt-1">
                      {registerForm.formState.errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                    <input
                      {...registerForm.register('password')}
                      type="password"
                      placeholder="Contraseña"
                      className="w-full pl-10 pr-4 py-3 bg-stone-100 border border-stone-300 rounded-lg text-gray-800 placeholder-gray-500 focus:border-yellow-500 focus:outline-none transition-colors"
                    />
                  </div>
                  {registerForm.formState.errors.password && (
                    <p className="text-red-400 text-sm mt-1">
                      {registerForm.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                    <input
                      {...registerForm.register('confirmPassword')}
                      type="password"
                      placeholder="Confirmar Contraseña"
                      className="w-full pl-10 pr-4 py-3 bg-stone-100 border border-stone-300 rounded-lg text-gray-800 placeholder-gray-500 focus:border-yellow-500 focus:outline-none transition-colors"
                    />
                  </div>
                  {registerForm.formState.errors.confirmPassword && (
                    <p className="text-red-400 text-sm mt-1">
                      {registerForm.formState.errors.confirmPassword.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={registerForm.formState.isSubmitting}
                  className="w-full py-3 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-semibold rounded-lg hover:shadow-lg hover:shadow-yellow-500/25 transition-all duration-300 disabled:opacity-50"
                >
                  {registerForm.formState.isSubmitting ? 'Creando...' : 'Crear Cuenta'}
                </button>
              </form>
            )}

            <div className="mt-6 text-center">
              <button
                onClick={toggleMode}
                className="text-yellow-400 hover:text-yellow-300 transition-colors"
              >
                {isLogin 
                  ? '¿No tienes cuenta? Regístrate' 
                  : '¿Ya tienes cuenta? Inicia sesión'
                }
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default AuthModal