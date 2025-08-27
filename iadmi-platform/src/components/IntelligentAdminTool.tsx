import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  QrCode, 
  MessageSquare, 
  Database, 
  Settings,
  Phone,
  Wifi,
  MapPin,
  Users,
  FileText,
  Download,
  ExternalLink
} from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { supabase } from '@/lib/supabase'
import { toast } from 'react-hot-toast'
import { useAuth } from '@/contexts/AuthContext'

const adminFormSchema = z.object({
  propertyName: z.string().min(1, 'Nombre de propiedad requerido'),
  address: z.string().min(1, 'Dirección requerida'),
  hostName: z.string().min(1, 'Nombre del anfitrión requerido'),
  hostEmail: z.string().email('Email inválido'),
  hostPhone: z.string().optional(),
  emergencyContactName: z.string().optional(),
  emergencyContactPhone: z.string().optional(),
  checkInInstructions: z.string().optional(),
  checkOutInstructions: z.string().optional(),
  wifiPassword: z.string().optional(),
  houseRules: z.string().optional()
})

type AdminFormData = z.infer<typeof adminFormSchema>

interface LocalRecommendation {
  category: string
  recommendation: string
}

const IntelligentAdminTool = () => {
  const [currentStep, setCurrentStep] = useState(1)
  const [localRecommendations, setLocalRecommendations] = useState<LocalRecommendation[]>([
    { category: 'Restaurantes', recommendation: '' },
    { category: 'Transporte', recommendation: '' },
    { category: 'Atracciones', recommendation: '' }
  ])
  const [generatedData, setGeneratedData] = useState<{
    qrCodeUrl?: string
    chatGptUrl?: string
    propertyId?: string
  } | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  
  const { user } = useAuth()
  
  const form = useForm<AdminFormData>({
    resolver: zodResolver(adminFormSchema)
  })

  const steps = [
    { id: 1, title: 'Datos Básicos', icon: FileText },
    { id: 2, title: 'Información de Huéspedes', icon: Users },
    { id: 3, title: 'Recomendaciones Locales', icon: MapPin },
    { id: 4, title: 'QR & ChatGPT', icon: QrCode }
  ]

  const handleFormSubmit = async (data: AdminFormData) => {
    if (!user) {
      toast.error('Debes iniciar sesión para usar esta herramienta')
      return
    }

    setIsLoading(true)
    
    try {
      // Create property and admin data
      const { data: result, error } = await supabase.functions.invoke('property-management', {
        body: {
          propertyData: {
            name: data.propertyName,
            address: data.address,
            property_type: 'rental',
            description: `Propiedad gestionada por ${data.hostName}`,
            amenities: [],
            images: []
          },
          adminData: {
            host_name: data.hostName,
            host_email: data.hostEmail,
            host_phone: data.hostPhone,
            emergency_contact_name: data.emergencyContactName,
            emergency_contact_phone: data.emergencyContactPhone,
            check_in_instructions: data.checkInInstructions,
            check_out_instructions: data.checkOutInstructions,
            wifi_password: data.wifiPassword,
            house_rules: data.houseRules,
            local_recommendations: localRecommendations.filter(rec => rec.recommendation.trim() !== '')
          }
        }
      })

      if (error) throw error

      const propertyId = result.data.property.id

      // Generate QR code
      const { data: qrResult, error: qrError } = await supabase.functions.invoke('qr-generator', {
        body: {
          propertyId,
          hostData: {
            hostName: data.hostName,
            hostPhone: data.hostPhone,
            checkInInstructions: data.checkInInstructions,
            checkOutInstructions: data.checkOutInstructions,
            wifiPassword: data.wifiPassword,
            houseRules: data.houseRules,
            emergencyContacts: [
              {
                name: data.emergencyContactName || data.hostName,
                phone: data.emergencyContactPhone || data.hostPhone
              }
            ],
            localRecommendations: localRecommendations.filter(rec => rec.recommendation.trim() !== '')
          },
          propertyData: {
            name: data.propertyName,
            address: data.address
          }
        }
      })

      if (qrError) throw qrError

      setGeneratedData({
        qrCodeUrl: qrResult.data.qrCodeUrl,
        chatGptUrl: qrResult.data.chatGptUrl,
        propertyId
      })
      
      setCurrentStep(4)
      toast.success('¡Administrador inteligente creado exitosamente!')
    } catch (error: any) {
      console.error('Error creating admin tool:', error)
      toast.error(error.message || 'Error al crear el administrador inteligente')
    } finally {
      setIsLoading(false)
    }
  }

  const updateRecommendation = (index: number, recommendation: string) => {
    const updated = [...localRecommendations]
    updated[index] = { ...updated[index], recommendation }
    setLocalRecommendations(updated)
  }

  const addRecommendationCategory = () => {
    setLocalRecommendations(prev => [...prev, { category: '', recommendation: '' }])
  }

  const downloadQRCode = () => {
    if (generatedData?.qrCodeUrl) {
      const link = document.createElement('a')
      link.href = generatedData.qrCodeUrl
      link.download = 'qr-code-property.png'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  return (
    <section id="admin" className="py-20 bg-gradient-to-b from-[#f5f5dc] to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Admi Mascot */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          {/* Admi Mascot Hero */}
          <div className="flex flex-col items-center mb-8">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              whileHover={{ scale: 1.05, rotate: [0, -5, 5, 0] }}
              className="relative mb-6"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-yellow-600/20 rounded-full animate-pulse" />
              <img
                src="/images/admi-mascot.jpg"
                alt="Admi - Tu Administrador Inteligente"
                className="w-32 h-32 object-contain drop-shadow-2xl relative z-10"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h2 className="text-4xl md:text-6xl font-semibold text-gray-800 mb-4">
                Conoce a 
                <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                  Admi
                </span>
              </h2>
              <h3 className="text-2xl md:text-3xl font-normal text-gray-600 mb-6">
                Tu Administrador Inteligente Personal
              </h3>
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-xl text-gray-600 max-w-4xl mx-auto mb-8 font-normal leading-relaxed"
          >
            Admi es tu asistente de IA especializado en administración inmobiliaria. 
            Crea tu sistema personalizado con QR codes y ChatGPT integration 
            para revolucionar la experiencia de tus huéspedes.
          </motion.p>

          {/* Admi's Capabilities */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-12">
            {[
              { icon: Database, title: 'Memoria Digital', desc: 'Admi recuerda todo sobre tu propiedad', color: 'from-blue-400 to-blue-600' },
              { icon: QrCode, title: 'Acceso Instantáneo', desc: 'QR personalizado para cada huésped', color: 'from-green-400 to-green-600' },
              { icon: MessageSquare, title: 'Chat Inteligente', desc: 'Conversaciones naturales 24/7', color: 'from-purple-400 to-purple-600' },
              { icon: Settings, title: 'Control Total', desc: 'Dashboard completo de gestión', color: 'from-yellow-400 to-yellow-600' }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white border border-gray-200 rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className={`inline-flex p-3 bg-gradient-to-r ${feature.color} rounded-lg mb-4`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600 font-normal">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Step Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center mb-12"
        >
          <div className="flex items-center space-x-4">
            {steps.map((step, index) => (
              <React.Fragment key={step.id}>
                <div className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 ${
                  currentStep >= step.id 
                    ? 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-white shadow-lg' 
                    : 'bg-white border border-gray-300 text-gray-600'
                }`}>
                  <step.icon className="w-4 h-4" />
                  <span className="font-semibold text-sm">{step.title}</span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-8 h-0.5 transition-colors duration-300 ${
                    currentStep > step.id ? 'bg-yellow-400' : 'bg-gray-300'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </motion.div>

        {/* Main Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white border border-gray-200 rounded-2xl p-8 shadow-xl"
        >
          {currentStep < 4 && (
            <form onSubmit={form.handleSubmit(handleFormSubmit)}>
              {/* Step 1: Basic Data */}
              {currentStep === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-semibold text-gray-800 mb-6">Datos Básicos de la Propiedad</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nombre de la Propiedad *
                      </label>
                      <input
                        {...form.register('propertyName')}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-800 focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/20"
                        placeholder="Casa del Centro Histórico"
                      />
                      {form.formState.errors.propertyName && (
                        <p className="text-red-400 text-sm mt-1">{form.formState.errors.propertyName.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Dirección Completa *
                      </label>
                      <input
                        {...form.register('address')}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-800 focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/20"
                        placeholder="Calle 16 de Septiembre #123, Centro, CDMX"
                      />
                      {form.formState.errors.address && (
                        <p className="text-red-400 text-sm mt-1">{form.formState.errors.address.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nombre del Anfitrión *
                      </label>
                      <input
                        {...form.register('hostName')}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-800 focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/20"
                        placeholder="María González"
                      />
                      {form.formState.errors.hostName && (
                        <p className="text-red-400 text-sm mt-1">{form.formState.errors.hostName.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email del Anfitrión *
                      </label>
                      <input
                        {...form.register('hostEmail')}
                        type="email"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-800 focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/20"
                        placeholder="maria@ejemplo.com"
                      />
                      {form.formState.errors.hostEmail && (
                        <p className="text-red-400 text-sm mt-1">{form.formState.errors.hostEmail.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Teléfono del Anfitrión
                      </label>
                      <input
                        {...form.register('hostPhone')}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-800 focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/20"
                        placeholder="+52 55 1234 5678"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(2)}
                      className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300"
                    >
                      Siguiente
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Guest Information */}
              {currentStep === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-semibold text-gray-800 mb-6">Información para Huéspedes</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Phone className="w-4 h-4 inline mr-2" />
                        Contacto de Emergencia
                      </label>
                      <input
                        {...form.register('emergencyContactName')}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-800 focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/20"
                        placeholder="Nombre del contacto"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Teléfono de Emergencia
                      </label>
                      <input
                        {...form.register('emergencyContactPhone')}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-800 focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/20"
                        placeholder="+52 55 9876 5432"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Wifi className="w-4 h-4 inline mr-2" />
                        Contraseña WiFi
                      </label>
                      <input
                        {...form.register('wifiPassword')}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-800 focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/20"
                        placeholder="MiWiFiSeguro123"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Instrucciones de Check-in
                    </label>
                    <textarea
                      {...form.register('checkInInstructions')}
                      rows={3}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-800 focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/20"
                      placeholder="Las llaves están en la caja fuerte. El código es 1234..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Instrucciones de Check-out
                    </label>
                    <textarea
                      {...form.register('checkOutInstructions')}
                      rows={3}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-800 focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/20"
                      placeholder="Por favor deja las llaves en la mesa y cierra con seguro..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Reglas de la Casa
                    </label>
                    <textarea
                      {...form.register('houseRules')}
                      rows={3}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-800 focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/20"
                      placeholder="No fumar, no mascotas, hora límite de ruido..."
                    />
                  </div>

                  <div className="flex justify-between">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(1)}
                      className="px-6 py-3 border border-gray-400 text-gray-600 bg-gray-50 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300"
                    >
                      Anterior
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrentStep(3)}
                      className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300"
                    >
                      Siguiente
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Local Recommendations */}
              {currentStep === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-semibold text-gray-800 mb-6">Recomendaciones Locales</h3>
                  <p className="text-gray-600 mb-6 font-normal">
                    Agrega recomendaciones que el ChatGPT podrá compartir con tus huéspedes.
                  </p>
                  
                  <div className="space-y-4">
                    {localRecommendations.map((rec, index) => (
                      <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-700/50 rounded-lg">
                        <div>
                          <input
                            value={rec.category}
                            onChange={(e) => {
                              const updated = [...localRecommendations]
                              updated[index] = { ...updated[index], category: e.target.value }
                              setLocalRecommendations(updated)
                            }}
                            className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded text-gray-800 focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/20"
                            placeholder="Categoría (ej. Restaurantes)"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <input
                            value={rec.recommendation}
                            onChange={(e) => updateRecommendation(index, e.target.value)}
                            className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded text-gray-800 focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/20"
                            placeholder="Recomendación (ej. Restaurante 'La Cocina' - Comida tradicional mexicana)"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={addRecommendationCategory}
                    className="px-4 py-2 border border-yellow-500 text-yellow-600 bg-yellow-50 rounded-lg hover:bg-yellow-500 hover:text-white transition-all duration-300"
                  >
                    + Agregar Categoría
                  </button>

                  <div className="flex justify-between">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(2)}
                      className="px-6 py-3 border border-gray-400 text-gray-600 bg-gray-50 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300"
                    >
                      Anterior
                    </button>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 disabled:opacity-50"
                    >
                      {isLoading ? 'Generando...' : 'Crear Administrador'}
                    </button>
                  </div>
                </motion.div>
              )}
            </form>
          )}

          {/* Step 4: Generated Results */}
          {currentStep === 4 && generatedData && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-8"
            >
              <div className="space-y-4">
                <div className="inline-flex p-4 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full">
                  <QrCode className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-semibold text-gray-800 mb-4">
                  ¡Administrador Inteligente Creado!
                </h3>
                <p className="text-gray-600 max-w-2xl mx-auto font-normal leading-relaxed">
                  Tu sistema personalizado está listo. Los huéspedes pueden escanear el QR code 
                  para acceder instantáneamente a un asistente ChatGPT con toda la información de tu propiedad.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* QR Code */}
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
                  <h4 className="text-xl font-semibold text-gray-800 mb-4">Código QR</h4>
                  {generatedData.qrCodeUrl && (
                    <div className="space-y-4">
                      <img
                        src={generatedData.qrCodeUrl}
                        alt="QR Code"
                        className="w-48 h-48 mx-auto bg-white p-4 rounded-lg"
                      />
                      <button
                        onClick={downloadQRCode}
                        className="flex items-center space-x-2 mx-auto px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <Download className="w-4 h-4" />
                        <span>Descargar QR</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* ChatGPT Link */}
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
                  <h4 className="text-xl font-semibold text-gray-800 mb-4">ChatGPT Assistant</h4>
                  <p className="text-gray-600 mb-4 font-normal">
                    Los huéspedes podrán chatear directamente con un asistente IA que conoce 
                    toda la información de tu propiedad.
                  </p>
                  {generatedData.chatGptUrl && (
                    <a
                      href={generatedData.chatGptUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Probar ChatGPT</span>
                    </a>
                  )}
                </div>
              </div>

              <div className="flex justify-center space-x-4">
                <button
                  onClick={() => {
                    setCurrentStep(1)
                    setGeneratedData(null)
                    form.reset()
                  }}
                  className="px-6 py-3 border border-gray-600 text-gray-300 font-semibold rounded-lg hover:bg-gray-700 transition-all duration-300"
                >
                  Crear Otro
                </button>
                <button className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-semibold rounded-lg hover:shadow-lg transition-all duration-300">
                  Ir al Dashboard
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}

export default IntelligentAdminTool