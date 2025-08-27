import React from 'react'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from '@/contexts/AuthContext'
import Navigation from '@/components/Navigation'
import HeroSection from '@/components/HeroSection'
import ServiceModules from '@/components/ServiceModules'
import IntelligentAdminTool from '@/components/IntelligentAdminTool'
import INFONAVITCalculator from '@/components/INFONAVITCalculator'
import ComprehensiveFlexibleSpaceCalculator from '@/components/ComprehensiveFlexibleSpaceCalculator'
import CollaborativeEconomySection from '@/components/CollaborativeEconomySection'
import AffordableSaleCalculator from '@/components/AffordableSaleCalculator'
import Footer from '@/components/Footer'

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-900 text-white">
        <Navigation />
        
        {/* Main Content with Alternating Backgrounds */}
        <main>
          {/* Hero Section - Dark with Cyberpunk Background */}
          <HeroSection />
          
          {/* Services - Dark Background */}
          <ServiceModules />
          
          {/* INFONAVIT Calculator - Light Bone/Ivory Background */}
          <INFONAVITCalculator />
          
          {/* Admi Intelligent Admin - Dark Background */}
          <div className="bg-gradient-to-b from-[#1a1a1a] to-gray-900">
            <IntelligentAdminTool />
          </div>
          
          {/* Comprehensive Flexible Space Calculator - Light Background */}
          <ComprehensiveFlexibleSpaceCalculator />
          
          {/* Collaborative Economy Section - Dark Background */}
          <CollaborativeEconomySection />
          
          {/* Affordable Sale Calculator - Light Background */}
          <div className="bg-gradient-to-b from-[#f5f5dc] to-white">
            <AffordableSaleCalculator />
          </div>
        </main>
        
        <Footer />
        
        {/* Toast Notifications */}
        <Toaster
          position="bottom-right"
          toastOptions={{
            className: '',
            duration: 4000,
            style: {
              background: '#2d3748',
              color: '#fff',
              border: '1px solid #4a5568'
            },
            success: {
              iconTheme: {
                primary: '#EAB308',
                secondary: '#000'
              }
            },
            error: {
              iconTheme: {
                primary: '#EF4444',
                secondary: '#fff'
              }
            }
          }}
        />
      </div>
    </AuthProvider>
  )
}

export default App