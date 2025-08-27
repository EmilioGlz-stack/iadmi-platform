import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Calculator,
  Building2,
  Stethoscope,
  Briefcase,
  Music,
  Camera,
  Users,
  GraduationCap,
  Plus,
  Minus,
  Calendar,
  Clock,
  MapPin,
  CheckCircle,
  ArrowRight,
  Zap
} from 'lucide-react'

interface Equipment {
  id: string
  name: string
  price: number
  description: string
  category: string
}

interface SpaceType {
  id: string
  name: string
  icon: any
  basePriceMin: number
  basePriceMax: number
  capacity: string
  description: string
  features: string[]
  equipment: Equipment[]
  image: string
}

const ComprehensiveFlexibleSpaceCalculator = () => {
  const [selectedSpaceType, setSelectedSpaceType] = useState<string>('')
  const [selectedDate, setSelectedDate] = useState<string>('')
  const [selectedTime, setSelectedTime] = useState<string>('morning')
  const [duration, setDuration] = useState<number>(4)
  const [personCount, setPersonCount] = useState<number>(5)
  const [selectedEquipment, setSelectedEquipment] = useState<Set<string>>(new Set())
  const [showRequestForm, setShowRequestForm] = useState<boolean>(false)
  const [location, setLocation] = useState<string>('')
  const [specialRequirements, setSpecialRequirements] = useState<string>('')

  // Space types with pricing based on 50% of market rates
  const spaceTypes: SpaceType[] = [
    {
      id: 'consultorio',
      name: 'Consultorio Médico',
      icon: Stethoscope,
      basePriceMin: 400,
      basePriceMax: 600,
      capacity: '1-4 personas',
      description: 'Espacio profesional para consultas médicas y terapias',
      features: ['Camilla de exploración', 'Escritorio médico', 'Lavamanos', 'Privacidad total'],
      equipment: [
        { id: 'medical-1', name: 'Tensiómetro Digital', price: 50, description: 'Equipo profesional', category: 'medical' },
        { id: 'medical-2', name: 'Estetoscopio', price: 30, description: 'Calidad clínica', category: 'medical' },
        { id: 'medical-3', name: 'Báscula Digital', price: 40, description: 'Medición precisa', category: 'medical' }
      ],
      image: '/images/futuro4.jpg'
    },
    {
      id: 'oficina',
      name: 'Oficina Ejecutiva',
      icon: Briefcase,
      basePriceMin: 300,
      basePriceMax: 500,
      capacity: '1-8 personas',
      description: 'Espacio profesional para trabajo y reuniones ejecutivas',
      features: ['Escritorio ejecutivo', 'Sillas ergonómicas', 'Internet de alta velocidad', 'Aire acondicionado'],
      equipment: [
        { id: 'office-1', name: 'Proyector HD', price: 150, description: 'Para presentaciones', category: 'tech' },
        { id: 'office-2', name: 'Pantalla de Proyección', price: 80, description: '120 pulgadas', category: 'tech' },
        { id: 'office-3', name: 'Sistema de Audio', price: 120, description: 'Sonido profesional', category: 'audio' }
      ],
      image: '/images/futuro4.jpg'
    },
    {
      id: 'musica',
      name: 'Estudio de Música',
      icon: Music,
      basePriceMin: 750,
      basePriceMax: 1250,
      capacity: '1-6 personas',
      description: 'Estudio acústicamente aislado para grabación y ensayos',
      features: ['Aislamiento acústico', 'Mesa de mezclas', 'Monitores de estudio', 'Instrumentos básicos'],
      equipment: [
        { id: 'music-1', name: 'Micrófonos Condensador', price: 200, description: 'Set de 4 micrófonos', category: 'audio' },
        { id: 'music-2', name: 'Interface de Audio', price: 180, description: '8 canales profesional', category: 'tech' },
        { id: 'music-3', name: 'Auriculares de Studio', price: 100, description: 'Monitoreo profesional', category: 'audio' },
        { id: 'music-4', name: 'Piano Digital', price: 300, description: '88 teclas pesadas', category: 'instruments' }
      ],
      image: '/images/futuro4.jpg'
    },
    {
      id: 'fotografia',
      name: 'Estudio Fotográfico',
      icon: Camera,
      basePriceMin: 600,
      basePriceMax: 1000,
      capacity: '1-10 personas',
      description: 'Espacio amplio con iluminación profesional para fotografía',
      features: ['Fondos infinitos', 'Iluminación LED', 'Espacio amplio', 'Vestuarios'],
      equipment: [
        { id: 'photo-1', name: 'Kit de Iluminación LED', price: 300, description: '3 paneles con softboxes', category: 'lighting' },
        { id: 'photo-2', name: 'Cámara DSLR Profesional', price: 500, description: 'Full frame con lentes', category: 'camera' },
        { id: 'photo-3', name: 'Trípodes Profesionales', price: 150, description: 'Set de 3 trípodes', category: 'support' },
        { id: 'photo-4', name: 'Reflectores y Difusores', price: 100, description: 'Kit completo 5 en 1', category: 'lighting' }
      ],
      image: '/images/futuro4.jpg'
    },
    {
      id: 'junta',
      name: 'Sala de Juntas',
      icon: Users,
      basePriceMin: 250,
      basePriceMax: 400,
      capacity: '4-16 personas',
      description: 'Sala profesional para reuniones y presentaciones corporativas',
      features: ['Mesa de juntas', 'Sillas ejecutivas', 'Pantalla grande', 'Videoconferencia'],
      equipment: [
        { id: 'meeting-1', name: 'Sistema de Videoconferencia', price: 200, description: 'HD con múltiples cámaras', category: 'tech' },
        { id: 'meeting-2', name: 'Pizarrón Digital', price: 150, description: 'Interactivo táctil', category: 'tech' },
        { id: 'meeting-3', name: 'Sistema de Sonido', price: 120, description: 'Audio ambiente', category: 'audio' }
      ],
      image: '/images/futuro4.jpg'
    },
    {
      id: 'clase',
      name: 'Salón de Clases',
      icon: GraduationCap,
      basePriceMin: 200,
      basePriceMax: 350,
      capacity: '10-30 personas',
      description: 'Aula equipada para capacitación y educación',
      features: ['Pupitres modulares', 'Proyector', 'Pizarrón', 'Iluminación adecuada'],
      equipment: [
        { id: 'class-1', name: 'Proyector Educativo', price: 100, description: 'Alta luminosidad', category: 'tech' },
        { id: 'class-2', name: 'Sistema de Audio', price: 80, description: 'Micrófono inalámbrico', category: 'audio' },
        { id: 'class-3', name: 'Tableta Digital', price: 120, description: 'Para presentaciones', category: 'tech' }
      ],
      image: '/images/futuro4.jpg'
    }
  ]

  const timeSlots = [
    { id: 'morning', name: 'Mañana (8:00 - 12:00)', multiplier: 1 },
    { id: 'afternoon', name: 'Tarde (12:00 - 18:00)', multiplier: 1.1 },
    { id: 'evening', name: 'Noche (18:00 - 22:00)', multiplier: 1.2 },
    { id: 'full-day', name: 'Día completo (8:00 - 18:00)', multiplier: 1.8 }
  ]

  const getCurrentSpaceType = () => {
    return spaceTypes.find(space => space.id === selectedSpaceType)
  }

  const calculateBasePrice = () => {
    const spaceType = getCurrentSpaceType()
    if (!spaceType) return 0

    const timeSlot = timeSlots.find(slot => slot.id === selectedTime)
    const timeMultiplier = timeSlot?.multiplier || 1

    // Use average of min and max price
    const basePrice = (spaceType.basePriceMin + spaceType.basePriceMax) / 2
    
    // Apply time multiplier
    let price = basePrice * timeMultiplier

    // Duration adjustment (for custom hours)
    if (selectedTime !== 'full-day') {
      price = (price / 4) * duration // Base prices are for 4-hour blocks
    }

    // Person count adjustment (extra charge for larger groups)
    const maxCapacity = parseInt(spaceType.capacity.split('-')[1] || '10')
    if (personCount > maxCapacity) {
      price += (personCount - maxCapacity) * 50
    }

    return Math.round(price)
  }

  const calculateEquipmentPrice = () => {
    const spaceType = getCurrentSpaceType()
    if (!spaceType) return 0

    let total = 0
    selectedEquipment.forEach(equipId => {
      const equipment = spaceType.equipment.find(eq => eq.id === equipId)
      if (equipment) {
        total += equipment.price
      }
    })

    return total
  }

  const getTotalPrice = () => {
    return calculateBasePrice() + calculateEquipmentPrice()
  }

  const toggleEquipment = (equipmentId: string) => {
    const newSelection = new Set(selectedEquipment)
    if (newSelection.has(equipmentId)) {
      newSelection.delete(equipmentId)
    } else {
      newSelection.add(equipmentId)
    }
    setSelectedEquipment(newSelection)
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const handleRequestSpace = () => {
    setShowRequestForm(true)
  }

  const submitRequest = () => {
    // In a real app, this would send the request to a backend
    alert('¡Solicitud enviada! Te contactaremos en menos de 24 horas.')
    setShowRequestForm(false)
  }

  const spaceType = getCurrentSpaceType()
  const IconComponent = spaceType?.icon || Building2

  return (
    <section id="flexible-space" className="py-20 bg-gradient-to-b from-[#f5f5dc] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-semibold text-gray-800 mb-4">
            Calculadora de
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
              {' '}Espacios Flexibles
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-normal leading-relaxed">
            Transforma cualquier espacio en el ambiente perfecto para tu negocio. 
            Calcula costos en tiempo real con precios 50% más económicos que el mercado.
          </p>
        </motion.div>

        {/* 3D Space Visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 mb-12 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/5 to-yellow-600/5" />
          
          <div className="relative z-10 text-center">
            <motion.div
              animate={{ rotateY: [0, 15, 0, -15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="inline-block"
            >
              <div className="relative">
                {/* 3D Isometric Space */}
                <div className="w-80 h-60 mx-auto relative">
                  {/* Floor */}
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-64 h-40 bg-gradient-to-br from-gray-600 to-gray-700 transform perspective-1000 rotate-x-60 skew-y-12 rounded-lg shadow-2xl">
                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/10 to-yellow-600/10 rounded-lg" />
                  </div>
                  
                  {/* Left Wall */}
                  <div className="absolute bottom-10 left-8 w-32 h-32 bg-gradient-to-b from-gray-500 to-gray-600 transform skew-y-45 skew-x-12 shadow-xl">
                    <div className="absolute inset-2 bg-gray-400/30 rounded" />
                  </div>
                  
                  {/* Right Wall */}
                  <div className="absolute bottom-10 right-8 w-32 h-32 bg-gradient-to-b from-gray-400 to-gray-500 transform -skew-y-45 -skew-x-12 shadow-xl">
                    <div className="absolute inset-2 bg-gray-300/30 rounded" />
                  </div>
                  
                  {/* Space Type Icon */}
                  <div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-20">
                    <motion.div
                      animate={{ y: [-5, 5, -5] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center shadow-lg"
                    >
                      <IconComponent className="w-8 h-8 text-black" />
                    </motion.div>
                  </div>
                  
                  {/* People indicators */}
                  <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
                    {Array.from({ length: Math.min(personCount, 8) }).map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className="w-2 h-2 bg-blue-400 rounded-full"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
            
            <div className="mt-8 text-white">
              <h3 className="text-2xl font-semibold mb-2">
                {spaceType?.name || 'Selecciona un tipo de espacio'}
              </h3>
              <p className="text-gray-300">
                {spaceType?.description || 'Explora nuestros espacios disponibles'}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Calculator Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Space Type Selection */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-white rounded-2xl p-8 shadow-xl border border-gray-200"
          >
            <h3 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center">
              <Building2 className="w-6 h-6 mr-3 text-yellow-600" />
              Selecciona tu Espacio
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {spaceTypes.map((space) => {
                const SpaceIcon = space.icon
                return (
                  <motion.div
                    key={space.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedSpaceType(space.id)}
                    className={`p-6 rounded-xl cursor-pointer transition-all duration-300 border-2 ${
                      selectedSpaceType === space.id
                        ? 'border-yellow-500 bg-yellow-50 shadow-lg'
                        : 'border-gray-200 hover:border-yellow-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center mb-3">
                      <div className={`p-2 rounded-lg mr-3 ${
                        selectedSpaceType === space.id ? 'bg-yellow-500' : 'bg-gray-200'
                      }`}>
                        <SpaceIcon className={`w-5 h-5 ${
                          selectedSpaceType === space.id ? 'text-white' : 'text-gray-600'
                        }`} />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">{space.name}</h4>
                        <p className="text-sm text-gray-500">{space.capacity}</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{space.description}</p>
                    <div className="text-lg font-semibold text-yellow-600">
                      {formatCurrency(space.basePriceMin)} - {formatCurrency(space.basePriceMax)}
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* Date and Time Selection */}
            {selectedSpaceType && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
              >
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Calendar className="inline w-4 h-4 mr-2" />
                    Fecha
                  </label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Clock className="inline w-4 h-4 mr-2" />
                    Horario
                  </label>
                  <select
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot.id} value={slot.id}>
                        {slot.name}
                      </option>
                    ))}
                  </select>
                </div>
              </motion.div>
            )}

            {/* Person Count */}
            {selectedSpaceType && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
              >
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Users className="inline w-4 h-4 mr-2" />
                  Número de Personas: {personCount}
                </label>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setPersonCount(Math.max(1, personCount - 1))}
                    className="p-2 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <div className="flex-1">
                    <input
                      type="range"
                      min="1"
                      max="30"
                      value={personCount}
                      onChange={(e) => setPersonCount(parseInt(e.target.value))}
                      className="w-full"
                    />
                  </div>
                  <button
                    onClick={() => setPersonCount(Math.min(30, personCount + 1))}
                    className="p-2 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Equipment Selection */}
            {selectedSpaceType && spaceType && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
              >
                <h4 className="text-lg font-semibold text-gray-800 mb-4">
                  <Zap className="inline w-5 h-5 mr-2 text-yellow-600" />
                  Equipamiento Adicional
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {spaceType.equipment.map((equipment) => (
                    <motion.div
                      key={equipment.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => toggleEquipment(equipment.id)}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-300 ${
                        selectedEquipment.has(equipment.id)
                          ? 'border-yellow-500 bg-yellow-50'
                          : 'border-gray-200 hover:border-yellow-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <h5 className="font-medium text-gray-800">{equipment.name}</h5>
                          <p className="text-sm text-gray-600">{equipment.description}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="font-semibold text-yellow-600">
                            {formatCurrency(equipment.price)}
                          </span>
                          {selectedEquipment.has(equipment.id) && (
                            <CheckCircle className="w-5 h-5 text-green-500" />
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Price Summary and Request Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Price Summary */}
            {selectedSpaceType && (
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 text-white">
                <h3 className="text-xl font-semibold mb-4 flex items-center">
                  <Calculator className="w-5 h-5 mr-2 text-yellow-400" />
                  Resumen de Costos
                </h3>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-300">Espacio base:</span>
                    <span className="font-semibold">{formatCurrency(calculateBasePrice())}</span>
                  </div>
                  
                  {calculateEquipmentPrice() > 0 && (
                    <div className="flex justify-between">
                      <span className="text-gray-300">Equipamiento:</span>
                      <span className="font-semibold">{formatCurrency(calculateEquipmentPrice())}</span>
                    </div>
                  )}
                  
                  <div className="border-t border-gray-600 pt-3">
                    <div className="flex justify-between text-lg">
                      <span className="text-yellow-400 font-semibold">Total:</span>
                      <span className="text-yellow-400 font-bold text-2xl">
                        {formatCurrency(getTotalPrice())}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-yellow-400/10 rounded-lg p-3 mb-4">
                  <p className="text-sm text-yellow-300">
                    💡 Precio 50% más económico que el mercado tradicional
                  </p>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleRequestSpace}
                  disabled={!selectedDate}
                  className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-semibold py-4 rounded-lg flex items-center justify-center space-x-2 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>Solicitar Espacio</span>
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </div>
            )}

            {/* 24-hour guarantee */}
            {selectedSpaceType && (
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-200">
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-2">Garantía de Respuesta</h4>
                  <p className="text-sm text-gray-600">
                    Te contactamos en menos de 24 horas con la confirmación y detalles del espacio.
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Request Form Modal */}
        {showRequestForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto"
            >
              <h3 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
                Solicitar Espacio
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <MapPin className="inline w-4 h-4 mr-2" />
                    Ubicación Preferida
                  </label>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-yellow-500"
                  >
                    <option value="">Seleccionar ubicación</option>
                    <option value="cdmx-centro">CDMX - Centro</option>
                    <option value="cdmx-norte">CDMX - Norte</option>
                    <option value="cdmx-sur">CDMX - Sur</option>
                    <option value="guadalajara">Guadalajara</option>
                    <option value="monterrey">Monterrey</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Requerimientos Especiales
                  </label>
                  <textarea
                    value={specialRequirements}
                    onChange={(e) => setSpecialRequirements(e.target.value)}
                    rows={3}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-yellow-500"
                    placeholder="Describe cualquier necesidad especial..."
                  />
                </div>
                
                <div className="bg-yellow-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-800 mb-2">Resumen de tu solicitud:</h4>
                  <div className="text-sm space-y-1 text-gray-600">
                    <p><strong>Espacio:</strong> {spaceType?.name}</p>
                    <p><strong>Fecha:</strong> {selectedDate}</p>
                    <p><strong>Horario:</strong> {timeSlots.find(slot => slot.id === selectedTime)?.name}</p>
                    <p><strong>Personas:</strong> {personCount}</p>
                    <p><strong>Total:</strong> <span className="text-yellow-600 font-semibold">{formatCurrency(getTotalPrice())}</span></p>
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-4 mt-8">
                <button
                  onClick={() => setShowRequestForm(false)}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={submitRequest}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-semibold rounded-lg hover:shadow-lg transition-all"
                >
                  Enviar Solicitud
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  )
}

export default ComprehensiveFlexibleSpaceCalculator