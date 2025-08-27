import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Calculator, Home, Users, Info, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'

// GDC Properties Database with Authentic Images
const gdcProperties = [
  {
    id: 1,
    name: "The Park",
    price: 2750000,
    location: "Roma Norte",
    image: "/images/gdc-the-park.jpg",
    features: ["2 recámaras", "2 baños", "Balcón", "Gimnasio"],
    description: "Desarrollo moderno en el corazón de Roma Norte"
  },
  {
    id: 2,
    name: "Casa Roma 269",
    price: 3227220,
    location: "Roma Sur",
    image: "/images/gdc-casa-roma.jpg",
    features: ["3 recámaras", "2.5 baños", "Terraza", "Estacionamiento"],
    description: "Elegante residencia con diseño contemporáneo"
  },
  {
    id: 3,
    name: "Casa Santa María",
    price: 2775000,
    location: "Coyoacán",
    image: "/images/gdc-casa-santa-maria.jpg",
    features: ["2 recámaras", "2 baños", "Jardín", "Seguridad 24h"],
    description: "Hogar acogedor en zona histórica de Coyoacán"
  },
  {
    id: 4,
    name: "Vía Insurgentes",
    price: 2803504,
    location: "San Ángel",
    image: "/images/gdc-via-insurgentes.jpg",
    features: ["2 recámaras", "2 baños", "Roof Garden", "Alberca"],
    description: "Moderno desarrollo con amenidades completas"
  },
  {
    id: 5,
    name: "Casa Escandón",
    price: 2878500,
    location: "Escandón",
    image: "/images/gdc-casa-escandon.jpg",
    features: ["3 recámaras", "2.5 baños", "Terraza", "Cocina integral"],
    description: "Espacios amplios con acabados de calidad"
  }
]

const INFONAVITCalculator = () => {
  const [formData, setFormData] = useState({
    monthlySalary: '',
    age: '',
    infonavitPoints: ''
  })
  const [results, setResults] = useState<any>(null)
  const [selectedProperty, setSelectedProperty] = useState(0)

  // INFONAVIT calculation logic based on provided data
  const calculateLoan = (salary: number, age: number, points: number) => {
    let maxLoan = 0
    let monthlyPayment = 0

    // Progressive calculation based on salary brackets
    if (salary <= 4000) {
      maxLoan = salary * 57.8
    } else if (salary <= 8000) {
      maxLoan = salary * 55
    } else if (salary <= 15000) {
      maxLoan = salary * 45
    } else {
      // For higher salaries (>15K), use the stable 32.8x ratio
      maxLoan = salary * 32.8
    }

    // Age adjustment (younger gets slightly better terms)
    if (age < 30) {
      maxLoan *= 1.05
    } else if (age > 50) {
      maxLoan *= 0.95
    }

    // INFONAVIT points adjustment (basic simulation)
    if (points > 1000) {
      maxLoan *= 1.1
    } else if (points < 500) {
      maxLoan *= 0.9
    }

    // Monthly payment calculation (~29.7-29.9% of salary for higher incomes)
    if (salary >= 20000) {
      monthlyPayment = salary * 0.298
    } else {
      monthlyPayment = salary * 0.32 // Higher percentage for lower incomes
    }

    return { maxLoan: Math.round(maxLoan), monthlyPayment: Math.round(monthlyPayment) }
  }

  const handleCalculate = () => {
    const salary = parseFloat(formData.monthlySalary)
    const age = parseInt(formData.age)
    const points = parseInt(formData.infonavitPoints)

    if (!salary || !age || !points) return

    const calculation = calculateLoan(salary, age, points)
    
    // Calculate ownership percentages for each property
    const propertiesWithOwnership = gdcProperties.map(property => ({
      ...property,
      ownershipPercentage: Math.min((calculation.maxLoan / property.price) * 100, 100),
      remainingAmount: Math.max(property.price - calculation.maxLoan, 0)
    }))

    setResults({
      ...calculation,
      properties: propertiesWithOwnership,
      canAfford: propertiesWithOwnership.filter(p => p.ownershipPercentage >= 20)
    })
  }

  const nextProperty = () => {
    if (results?.properties) {
      setSelectedProperty((prev) => (prev + 1) % results.properties.length)
    }
  }

  const prevProperty = () => {
    if (results?.properties) {
      setSelectedProperty((prev) => (prev - 1 + results.properties.length) % results.properties.length)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0
    }).format(amount)
  }

  return (
    <section id="infonavit-calculator" className="py-20 bg-gradient-to-b from-[#f5f5dc] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-semibold text-gray-800 mb-4">
            Calculadora 
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
              INFONAVIT
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-normal leading-relaxed">
            Descubre cuánto puedes obtener de crédito INFONAVIT y tu porcentaje de 
            propiedad en desarrollos GDC premium.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Calculator Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-xl border border-gray-200"
          >
            <div className="flex items-center mb-6">
              <div className="p-3 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-xl mr-4">
                <Calculator className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-800">Datos Personales</h3>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Salario Mensual (MXN)
                </label>
                <input
                  type="number"
                  value={formData.monthlySalary}
                  onChange={(e) => setFormData({ ...formData, monthlySalary: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-colors"
                  placeholder="Ej: 25000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Edad
                </label>
                <input
                  type="number"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-colors"
                  placeholder="Ej: 32"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Puntos INFONAVIT (aproximado)
                </label>
                <input
                  type="number"
                  value={formData.infonavitPoints}
                  onChange={(e) => setFormData({ ...formData, infonavitPoints: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-colors"
                  placeholder="Ej: 800"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCalculate}
                className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-white font-semibold py-4 rounded-lg hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <Calculator className="w-5 h-5" />
                <span>Calcular Crédito</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Results */}
          {results && (
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              {/* Loan Summary */}
              <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-semibold mb-6">Tu Crédito INFONAVIT</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-yellow-400 font-medium mb-1">Préstamo Máximo</p>
                    <p className="text-3xl font-semibold">{formatCurrency(results.maxLoan)}</p>
                  </div>
                  <div>
                    <p className="text-yellow-400 font-medium mb-1">Pago Mensual</p>
                    <p className="text-3xl font-semibold">{formatCurrency(results.monthlyPayment)}</p>
                  </div>
                </div>
              </div>

              {/* Property Carousel */}
              {results.properties && (
                <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-200">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-semibold text-gray-800">Propiedades GDC</h3>
                    <div className="flex space-x-2">
                      <button
                        onClick={prevProperty}
                        className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={nextProperty}
                        className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {results.properties[selectedProperty] && (
                    <div className="space-y-4">
                      <div className="relative h-48 rounded-lg overflow-hidden">
                        <img
                          src={results.properties[selectedProperty].image}
                          alt={results.properties[selectedProperty].name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        <div className="absolute bottom-4 left-4 text-white">
                          <h4 className="text-xl font-semibold">{results.properties[selectedProperty].name}</h4>
                          <p className="text-sm opacity-90">{results.properties[selectedProperty].location}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-600">Precio de la propiedad</p>
                          <p className="text-lg font-semibold">{formatCurrency(results.properties[selectedProperty].price)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Tu porcentaje de propiedad</p>
                          <p className="text-lg font-semibold text-yellow-600">
                            {results.properties[selectedProperty].ownershipPercentage.toFixed(1)}%
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mt-4">
                        {results.properties[selectedProperty].features.map((feature: string, index: number) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>

                      <p className="text-gray-600 text-sm leading-relaxed">
                        {results.properties[selectedProperty].description}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Disclaimer */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start space-x-2">
                  <Info className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-yellow-800">
                    <strong>Nota importante:</strong> Cálculo aproximado basado en datos de referencia. 
                    Los montos finales pueden variar según políticas actuales de INFONAVIT y 
                    evaluación crediticia completa.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}

export default INFONAVITCalculator