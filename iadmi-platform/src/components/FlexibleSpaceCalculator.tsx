import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Users, 
  Calculator, 
  Plus,
  Minus,
  Check,
  RotateCcw,
  Info
} from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { toast } from 'react-hot-toast'

interface Equipment {
  name: string
  price: number
  icon: string
}

interface SpaceType {
  id: string
  name: string
  icon: string
  capacity_range: string
  base_price: number
  description: string
  equipment_list: Equipment[]
}

const FlexibleSpaceCalculator = () => {
  const [spaceTypes, setSpaceTypes] = useState<SpaceType[]>([])
  const [selectedSpace, setSelectedSpace] = useState<SpaceType | null>(null)
  const [personCount, setPersonCount] = useState(1)
  const [selectedEquipment, setSelectedEquipment] = useState<Set<string>>(new Set())
  const [isLoading, setIsLoading] = useState(true)

  // Load space types from database
  useEffect(() => {
    loadSpaceTypes()
  }, [])

  const loadSpaceTypes = async () => {
    try {
      const { data, error } = await supabase
        .from('space_types')
        .select('*')
        .order('base_price')

      if (error) throw error
      
      setSpaceTypes(data || [])
      if (data && data.length > 0) {
        setSelectedSpace(data[0])
      }
    } catch (error: any) {
      console.error('Error loading space types:', error)
      toast.error('Error al cargar los tipos de espacios')
    } finally {
      setIsLoading(false)
    }
  }

  const calculateTotal = () => {
    if (!selectedSpace) return 0
    
    let total = selectedSpace.base_price
    
    // Add equipment costs
    selectedEquipment.forEach(equipmentIndex => {
      const equipment = selectedSpace.equipment_list[parseInt(equipmentIndex)]
      if (equipment) {
        total += equipment.price
      }
    })
    
    // Additional cost for more than 10 people
    if (personCount > 10) {
      total += (personCount - 10) * 50
    }
    
    return total
  }

  const handleSpaceSelect = (space: SpaceType) => {
    setSelectedSpace(space)
    setSelectedEquipment(new Set()) // Reset equipment selection
    setPersonCount(1) // Reset person count
  }

  const toggleEquipment = (index: string) => {
    const newSelected = new Set(selectedEquipment)
    if (newSelected.has(index)) {
      newSelected.delete(index)
    } else {
      newSelected.add(index)
    }
    setSelectedEquipment(newSelected)
  }

  const updatePersonCount = (newCount: number) => {
    setPersonCount(Math.max(1, Math.min(30, newCount)))
  }

  const resetCalculator = () => {
    setSelectedEquipment(new Set())
    setPersonCount(1)
    if (spaceTypes.length > 0) {
      setSelectedSpace(spaceTypes[0])
    }
  }

  const getSelectedEquipmentList = () => {
    if (!selectedSpace) return []
    return Array.from(selectedEquipment).map(index => 
      selectedSpace.equipment_list[parseInt(index)]
    ).filter(Boolean)
  }

    if (isLoading) {
    return (
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-yellow-400 text-xl">Cargando calculadora...</div>
        </div>
      </section>
    )
  }

  return (
    <section id="flexible" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-semibold text-white mb-4">
            Calculadora de
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
              {' '}Espacios Flexibles
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-normal leading-relaxed">
            Transforma cualquier espacio en el ambiente perfecto para tu negocio. 
            Calcula costos en tiempo real y visualiza tu configuración ideal.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Space Visualization */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="bg-gradient-to-br from-yellow-400/10 to-yellow-600/5 rounded-2xl p-6 border border-yellow-500/20">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                <div className="w-2 h-2 bg-yellow-400 rounded-full mr-3" />
                Vista del Espacio
              </h3>
              
              {/* 3D Space Visualization */}
              <div className="relative h-80 bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl overflow-hidden mb-6">
                {/* Isometric Room */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    {/* Floor */}
                    <div className="w-48 h-32 bg-gradient-to-br from-gray-600 to-gray-700 transform skew-y-12 -skew-x-12 rounded-lg shadow-2xl">
                      {/* Room elements based on selected space */}
                      {selectedSpace && (
                        <div className="absolute inset-0 flex items-center justify-center transform -skew-y-12 skew-x-12">
                          <div className="text-4xl opacity-50">{selectedSpace.icon}</div>
                        </div>
                      )}
                    </div>
                    
                    {/* Walls */}
                    <div className="absolute -top-16 left-0 w-48 h-16 bg-gradient-to-r from-gray-500 to-gray-600 transform -skew-x-12 shadow-lg">
                      {/* Wall decorations for different space types */}
                      {selectedSpace?.name.includes('Médico') && (
                        <div className="absolute top-2 left-4 w-3 h-3 bg-red-400 rounded-full animate-pulse" />
                      )}
                      {selectedSpace?.name.includes('Música') && (
                        <div className="absolute top-2 left-4 w-8 h-1 bg-yellow-400 rounded animate-pulse" />
                      )}
                    </div>
                    
                    <div className="absolute -top-16 right-0 w-32 h-16 bg-gradient-to-l from-gray-400 to-gray-500 transform skew-y-12 shadow-lg" />
                  </div>
                </div>
                
                {/* Space Info Overlay */}
                <div className="absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur-sm rounded-lg p-3">
                  <div className="text-white text-sm">
                    <div className="font-semibold">
                      {selectedSpace?.name || 'Selecciona un espacio'}
                    </div>
                    <div className="text-gray-300 text-xs mt-1">
                      Capacidad: {selectedSpace?.capacity_range || 'N/A'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Current Configuration */}
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-300">
                  <span>Espacio actual:</span>
                  <span className="text-yellow-400 font-semibold">
                    {selectedSpace?.name || 'Ninguno'}
                  </span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Personas:</span>
                  <span className="text-yellow-400 font-semibold">
                    {personCount} personas
                  </span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Equipos:</span>
                  <span className="text-yellow-400 font-semibold">
                    {selectedEquipment.size} seleccionados
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Configuration Panel */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Space Type Selection */}
            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                <Calculator className="w-5 h-5 mr-3 text-yellow-400" />
                Configuración del Espacio
              </h3>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  Tipo de Espacio
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {spaceTypes.map((space) => (
                    <motion.button
                      key={space.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleSpaceSelect(space)}
                      className={`p-3 rounded-lg border-2 text-center transition-all duration-300 ${
                        selectedSpace?.id === space.id
                          ? 'border-yellow-500 bg-yellow-500/10 text-yellow-400'
                          : 'border-gray-600 bg-gray-700/50 text-gray-300 hover:border-gray-500'
                      }`}
                    >
                      <div className="text-2xl mb-2">{space.icon}</div>
                      <div className="text-xs font-semibold">{space.name}</div>
                      <div className="text-xs text-gray-400 mt-1">
                        ${space.base_price.toLocaleString()}/día
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Person Count */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  <Users className="w-4 h-4 inline mr-2" />
                  Cantidad de Personas
                </label>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => updatePersonCount(personCount - 1)}
                    className="p-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-full transition-colors"
                    disabled={personCount <= 1}
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  
                  <div className="flex-1">
                    <input
                      type="range"
                      min="1"
                      max="30"
                      value={personCount}
                      onChange={(e) => updatePersonCount(parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
                      style={{ accentColor: '#EAB308' }}
                    />
                    <div className="flex justify-between text-xs text-gray-400 mt-1">
                      <span>1</span>
                      <span className="font-bold text-yellow-400 text-lg">
                        {personCount} personas
                      </span>
                      <span>30</span>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => updatePersonCount(personCount + 1)}
                    className="p-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-full transition-colors"
                    disabled={personCount >= 30}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                
                {personCount > 10 && (
                  <div className="mt-2 p-2 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                    <div className="flex items-center text-blue-400 text-sm">
                      <Info className="w-4 h-4 mr-2" />
                      <span>
                        Costo adicional: +${((personCount - 10) * 50).toLocaleString()} 
                        ({personCount - 10} personas extra × $50)
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Equipment Selection */}
              {selectedSpace && selectedSpace.equipment_list.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-3">
                    Equipo Adicional
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {selectedSpace.equipment_list.map((equipment, index) => (
                      <motion.button
                        key={index}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => toggleEquipment(index.toString())}
                        className={`p-3 rounded-lg border text-left transition-all duration-300 ${
                          selectedEquipment.has(index.toString())
                            ? 'border-yellow-500 bg-yellow-500/10 text-yellow-400'
                            : 'border-gray-600 bg-gray-700/30 text-gray-300 hover:border-gray-500'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="text-lg">{equipment.icon}</div>
                            <div>
                              <div className="font-semibold text-sm">{equipment.name}</div>
                              <div className="text-xs text-gray-400">
                                +${equipment.price.toLocaleString()}/día
                              </div>
                            </div>
                          </div>
                          {selectedEquipment.has(index.toString()) && (
                            <Check className="w-4 h-4 text-yellow-400" />
                          )}
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Cost Summary */}
            <div className="bg-gradient-to-br from-yellow-500/10 to-yellow-600/5 border border-yellow-500/20 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">Resumen de Configuración</h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-300">
                  <span>Espacio base:</span>
                  <span>{selectedSpace?.name || 'Ninguno'}</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Personas:</span>
                  <span>{personCount}</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Equipo adicional:</span>
                  <span>
                    {getSelectedEquipmentList().length > 0
                      ? getSelectedEquipmentList().map(eq => eq.name).join(', ')
                      : 'Ninguno'
                    }
                  </span>
                </div>
              </div>

              {/* Cost Breakdown */}
              <div className="space-y-2 mb-6 p-4 bg-gray-900/40 rounded-lg">
                <div className="flex justify-between text-gray-300">
                  <span>Precio base:</span>
                  <span>${selectedSpace?.base_price.toLocaleString() || '0'}</span>
                </div>
                
                {getSelectedEquipmentList().map((equipment, index) => (
                  <div key={index} className="flex justify-between text-gray-300 text-sm">
                    <span>{equipment.name}:</span>
                    <span>+${equipment.price.toLocaleString()}</span>
                  </div>
                ))}
                
                {personCount > 10 && (
                  <div className="flex justify-between text-gray-300 text-sm">
                    <span>Personas extra ({personCount - 10}):</span>
                    <span>+${((personCount - 10) * 50).toLocaleString()}</span>
                  </div>
                )}
                
                <div className="border-t border-gray-600 pt-2 mt-2">
                  <div className="flex justify-between text-xl font-bold text-yellow-400">
                    <span>Total estimado:</span>
                    <span>${calculateTotal().toLocaleString()} MXN/día</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3">
                <button
                  onClick={resetCalculator}
                  className="flex items-center space-x-2 px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reiniciar</span>
                </button>
                
                <button className="flex-1 px-6 py-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-semibold rounded-lg hover:shadow-lg hover:shadow-yellow-500/25 transition-all duration-300">
                  Reservar Configuración
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default FlexibleSpaceCalculator