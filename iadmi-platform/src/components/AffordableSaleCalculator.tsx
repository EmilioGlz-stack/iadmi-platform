import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Calculator, 
  Home, 
  TrendingUp, 
  Heart,
  MapPin,
  Bed,
  Bath,
  Square,
  DollarSign,
  Percent,
  Calendar,
  ArrowRight,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import { supabase, PremiumProperty } from '@/lib/supabase'
import { toast } from 'react-hot-toast'

interface MortgageCalculation {
  propertyPrice: number
  downPayment: number
  downPaymentPercent: number
  loanAmount: number
  interestRate: number
  loanTermYears: number
  monthlyPayment: number
  totalPayments: number
  totalInterest: number
  roiPercentage: number
  cashFlow: number
  futureValue: number
  totalAppreciation: number
  impactScore: number
}

const AffordableSaleCalculator = () => {
  const [premiumProperties, setPremiumProperties] = useState<PremiumProperty[]>([])
  const [selectedProperty, setSelectedProperty] = useState<PremiumProperty | null>(null)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [calculation, setCalculation] = useState<MortgageCalculation | null>(null)
  const [isCalculating, setIsCalculating] = useState(false)
  
  // Calculator inputs
  const [propertyPrice, setPropertyPrice] = useState(3000000)
  const [downPaymentPercent, setDownPaymentPercent] = useState(20)
  const [interestRate, setInterestRate] = useState(8.5)
  const [loanTermYears, setLoanTermYears] = useState(20)
  const [estimatedRent, setEstimatedRent] = useState(25000)

  useEffect(() => {
    loadPremiumProperties()
  }, [])

  useEffect(() => {
    calculateMortgage()
  }, [propertyPrice, downPaymentPercent, interestRate, loanTermYears, estimatedRent])

  const loadPremiumProperties = async () => {
    try {
      const { data, error } = await supabase
        .from('premium_properties')
        .select('*')
        .eq('is_premium', true)
        .order('investment_yield', { ascending: false })

      if (error) throw error
      setPremiumProperties(data || [])
      
      if (data && data.length > 0) {
        setSelectedProperty(data[0])
        setPropertyPrice(data[0].price)
      }
    } catch (error: any) {
      console.error('Error loading premium properties:', error)
      toast.error('Error al cargar propiedades premium')
    }
  }

  const calculateMortgage = async () => {
    if (propertyPrice <= 0 || downPaymentPercent <= 0 || interestRate <= 0 || loanTermYears <= 0) {
      return
    }

    setIsCalculating(true)
    
    try {
      const { data, error } = await supabase.functions.invoke('mortgage-calculator', {
        body: {
          propertyPrice,
          downPaymentPercent,
          interestRate,
          loanTermYears,
          estimatedRent,
          propertyId: selectedProperty?.id
        }
      })

      if (error) throw error
      setCalculation(data.data)
    } catch (error: any) {
      console.error('Error calculating mortgage:', error)
      // Don't show error toast for calculation errors, just log them
    } finally {
      setIsCalculating(false)
    }
  }

  const selectProperty = (property: PremiumProperty) => {
    setSelectedProperty(property)
    setPropertyPrice(property.price)
    // Estimate rent based on property value (rough estimate)
    setEstimatedRent(Math.round(property.price * 0.008))
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.ceil(premiumProperties.length / 3))
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => prev === 0 ? Math.ceil(premiumProperties.length / 3) - 1 : prev - 1)
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const getImpactColor = (score: number) => {
    if (score >= 80) return 'text-green-400'
    if (score >= 60) return 'text-yellow-400'
    if (score >= 40) return 'text-orange-400'
    return 'text-red-400'
  }

  const getImpactMessage = (score: number) => {
    if (score >= 80) return 'Alto impacto positivo - Excelente para combatir la gentrificación'
    if (score >= 60) return 'Impacto positivo moderado - Contribuye a la estabilidad comunitaria'
    if (score >= 40) return 'Impacto neutral - Balance entre mercado y comunidad'
    return 'Bajo impacto comunitario - Priorizar propiedades más accesibles'
  }

  return (
    <section id="affordable" className="py-20">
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
            Venta
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
              {' '}Asequible
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-normal leading-relaxed">
            Calcula tu hipoteca, analiza inversiones y descubre propiedades premium en las mejores 
            zonas de México. Compra inteligente, impacta positivamente.
          </p>
        </motion.div>

        {/* Premium Properties Slider */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-semibold text-gray-800 flex items-center">
                <Home className="w-6 h-6 mr-3 text-yellow-500" />
                Propiedades Premium en México
              </h3>
              
              <div className="flex space-x-2">
                <button
                  onClick={prevSlide}
                  className="p-2 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={nextSlide}
                  className="p-2 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="overflow-hidden">
              <motion.div
                animate={{ x: -currentSlide * 100 + '%' }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="flex"
              >
                {Array.from({ length: Math.ceil(premiumProperties.length / 3) }).map((_, slideIndex) => (
                  <div key={slideIndex} className="w-full flex-shrink-0 grid grid-cols-1 md:grid-cols-3 gap-6">
                    {premiumProperties
                      .slice(slideIndex * 3, (slideIndex + 1) * 3)
                      .map((property) => (
                        <motion.div
                          key={property.id}
                          whileHover={{ y: -5 }}
                          onClick={() => selectProperty(property)}
                          className={`cursor-pointer rounded-xl p-4 transition-all duration-300 ${
                            selectedProperty?.id === property.id
                              ? 'bg-gradient-to-br from-yellow-500/20 to-yellow-600/10 border-2 border-yellow-500'
                              : 'bg-gray-50 border border-gray-300 hover:border-gray-400 hover:shadow-md'
                          }`}
                        >
                          <div className="space-y-3">
                            <div className="flex items-start justify-between">
                              <div>
                                <h4 className="font-bold text-white text-lg">{property.name}</h4>
                                <p className="text-gray-300 text-sm flex items-center">
                                  <MapPin className="w-3 h-3 mr-1" />
                                  {property.city}, {property.state}
                                </p>
                                <p className="text-gray-400 text-xs">{property.location_zone}</p>
                              </div>
                              <div className="text-right">
                                <div className="text-yellow-400 font-bold text-lg">
                                  {formatCurrency(property.price)}
                                </div>
                                <div className="text-green-400 text-xs font-semibold">
                                  ROI: {property.investment_yield}%
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center space-x-4 text-sm text-gray-300">
                              {property.bedrooms && (
                                <div className="flex items-center">
                                  <Bed className="w-3 h-3 mr-1" />
                                  <span>{property.bedrooms}</span>
                                </div>
                              )}
                              {property.bathrooms && (
                                <div className="flex items-center">
                                  <Bath className="w-3 h-3 mr-1" />
                                  <span>{property.bathrooms}</span>
                                </div>
                              )}
                              {property.square_meters && (
                                <div className="flex items-center">
                                  <Square className="w-3 h-3 mr-1" />
                                  <span>{property.square_meters}m²</span>
                                </div>
                              )}
                            </div>

                            <p className="text-gray-400 text-xs line-clamp-2">
                              {property.description}
                            </p>
                          </div>
                        </motion.div>
                      ))
                    }
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Mortgage Calculator */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 h-full">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <Calculator className="w-6 h-6 mr-3 text-yellow-400" />
                Calculadora de Hipoteca
              </h3>

              <div className="space-y-6">
                {/* Property Price */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <DollarSign className="w-4 h-4 inline mr-2" />
                    Precio de la Propiedad
                  </label>
                  <input
                    type="number"
                    value={propertyPrice}
                    onChange={(e) => setPropertyPrice(Number(e.target.value))}
                    className="w-full px-4 py-3 bg-stone-100 border border-stone-300 rounded-lg text-gray-800 focus:border-yellow-500 focus:outline-none"
                    step="100000"
                    min="500000"
                  />
                  <div className="text-xs text-gray-400 mt-1">
                    {formatCurrency(propertyPrice)}
                  </div>
                </div>

                {/* Down Payment */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <Percent className="w-4 h-4 inline mr-2" />
                    Enganche ({downPaymentPercent}%)
                  </label>
                  <input
                    type="range"
                    min="5"
                    max="50"
                    value={downPaymentPercent}
                    onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                    style={{ accentColor: '#EAB308' }}
                  />
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>5%</span>
                    <span className="font-semibold text-yellow-400">
                      {formatCurrency(propertyPrice * (downPaymentPercent / 100))}
                    </span>
                    <span>50%</span>
                  </div>
                </div>

                {/* Interest Rate */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <TrendingUp className="w-4 h-4 inline mr-2" />
                    Tasa de Interés Anual (%)
                  </label>
                  <input
                    type="number"
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="w-full px-4 py-3 bg-stone-100 border border-stone-300 rounded-lg text-gray-800 focus:border-yellow-500 focus:outline-none"
                    step="0.1"
                    min="1"
                    max="20"
                  />
                </div>

                {/* Loan Term */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <Calendar className="w-4 h-4 inline mr-2" />
                    Plazo del Crédito (años)
                  </label>
                  <select
                    value={loanTermYears}
                    onChange={(e) => setLoanTermYears(Number(e.target.value))}
                    className="w-full px-4 py-3 bg-stone-100 border border-stone-300 rounded-lg text-gray-800 focus:border-yellow-500 focus:outline-none"
                  >
                    <option value={10}>10 años</option>
                    <option value={15}>15 años</option>
                    <option value={20}>20 años</option>
                    <option value={25}>25 años</option>
                    <option value={30}>30 años</option>
                  </select>
                </div>

                {/* Estimated Rent */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Renta Estimada Mensual (opcional)
                  </label>
                  <input
                    type="number"
                    value={estimatedRent}
                    onChange={(e) => setEstimatedRent(Number(e.target.value))}
                    className="w-full px-4 py-3 bg-stone-100 border border-stone-300 rounded-lg text-gray-800 focus:border-yellow-500 focus:outline-none"
                    step="1000"
                    placeholder="Para cálculo de ROI"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Results & Analysis */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Monthly Payment */}
            {calculation && (
              <div className="bg-gradient-to-br from-yellow-500/10 to-yellow-600/5 border border-yellow-500/20 rounded-2xl p-6">
                <h4 className="text-xl font-bold text-white mb-4">Pago Mensual</h4>
                <div className="text-3xl font-bold text-yellow-400 mb-2">
                  {formatCurrency(calculation.monthlyPayment)}
                </div>
                <div className="text-sm text-gray-300">
                  Por {loanTermYears} años
                </div>
              </div>
            )}

            {/* Investment Analysis */}
            {calculation && (
              <div className="bg-gray-800/60 backdrop-blur-sm border border-gray-600/50 rounded-2xl p-6">
                <h4 className="text-xl font-bold text-white mb-4 flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-green-400" />
                  Análisis de Inversión
                </h4>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400">
                      {calculation.roiPercentage.toFixed(1)}%
                    </div>
                    <div className="text-xs text-gray-400">ROI Anual</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-400">
                      {formatCurrency(calculation.cashFlow)}
                    </div>
                    <div className="text-xs text-gray-400">Flujo Mensual</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-lg font-bold text-purple-400">
                      {formatCurrency(calculation.totalInterest)}
                    </div>
                    <div className="text-xs text-gray-400">Interés Total</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-lg font-bold text-indigo-400">
                      {formatCurrency(calculation.futureValue)}
                    </div>
                    <div className="text-xs text-gray-400">Valor Futuro</div>
                  </div>
                </div>
              </div>
            )}

            {/* Anti-Gentrification Impact */}
            {calculation && (
              <div className="bg-gray-800/60 backdrop-blur-sm border border-gray-600/50 rounded-2xl p-6">
                <h4 className="text-xl font-bold text-white mb-4 flex items-center">
                  <Heart className="w-5 h-5 mr-2 text-red-400" />
                  Impacto Anti-Gentrificación
                </h4>
                
                <div className="space-y-4">
                  <div className="text-center">
                    <div className={`text-4xl font-bold ${getImpactColor(calculation.impactScore)}`}>
                      {calculation.impactScore}%
                    </div>
                    <div className="text-sm text-gray-400 mb-2">Puntuación de Impacto</div>
                    <div className={`text-sm ${getImpactColor(calculation.impactScore)}`}>
                      {getImpactMessage(calculation.impactScore)}
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-300">Accesibilidad del precio:</span>
                      <span className="text-green-400">
                        {calculation.impactScore >= 60 ? 'Alta' : calculation.impactScore >= 40 ? 'Media' : 'Baja'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Contribución comunitaria:</span>
                      <span className="text-blue-400">
                        {calculation.impactScore >= 70 ? 'Excelente' : calculation.impactScore >= 50 ? 'Buena' : 'Regular'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Estabilidad a largo plazo:</span>
                      <span className="text-purple-400">
                        {loanTermYears >= 20 ? 'Alta' : loanTermYears >= 15 ? 'Media' : 'Baja'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* CTA */}
            <div className="text-center">
              <button className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-semibold rounded-lg hover:shadow-lg hover:shadow-yellow-500/25 transition-all duration-300">
                <span>Solicitar Financiamiento</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default AffordableSaleCalculator