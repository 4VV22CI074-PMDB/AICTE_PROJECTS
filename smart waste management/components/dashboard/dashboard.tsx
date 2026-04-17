'use client'

import { useState, useEffect, useCallback } from 'react'
import dynamic from 'next/dynamic'
import { Sidebar } from './sidebar'
import { KPICards } from './kpi-cards'
import { AlertsPanel } from './alerts-panel'
import { RouteSimulator } from './route-simulator'
import { BinsTable } from './bins-table'
import { ReportsPanel } from './reports-panel'
import { SettingsPanel } from './settings-panel'
import { Bin, City } from '@/lib/types'
import { cities, generateBins, updateRandomBinStatus, collectionStats } from '@/lib/data'
import { Activity, RefreshCw } from 'lucide-react'

// Dynamic import for Leaflet map (no SSR)
const BinMap = dynamic(
  () => import('./bin-map').then((mod) => mod.BinMap),
  { 
    ssr: false,
    loading: () => (
      <div className="h-full w-full rounded-2xl bg-card/60 backdrop-blur-xl border border-border flex items-center justify-center">
        <div className="text-muted-foreground">Loading map...</div>
      </div>
    ),
  }
)

export function Dashboard() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [selectedCity, setSelectedCity] = useState<City>(cities[0]) // Mysore as default
  const [bins, setBins] = useState<Bin[]>([])
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date())
  const [isLive, setIsLive] = useState(true)

  // Initialize bins when city changes
  useEffect(() => {
    setBins(generateBins(selectedCity))
    setLastUpdate(new Date())
  }, [selectedCity])

  // Real-time simulation
  useEffect(() => {
    if (!isLive) return

    const interval = setInterval(() => {
      setBins((prev) => updateRandomBinStatus(prev))
      setLastUpdate(new Date())
    }, 5000)

    return () => clearInterval(interval)
  }, [isLive])

  const handleCityChange = useCallback((city: City) => {
    setSelectedCity(city)
  }, [])

  const handleManualRefresh = () => {
    setBins((prev) => updateRandomBinStatus(prev))
    setLastUpdate(new Date())
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <KPICards bins={bins} />
            
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2 h-[500px]">
                <BinMap bins={bins} selectedCity={selectedCity} onCityChange={handleCityChange} />
              </div>
              <div className="h-[500px]">
                <AlertsPanel bins={bins} />
              </div>
            </div>

            <RouteSimulator bins={bins} />
          </div>
        )
      case 'bins':
        return <BinsTable bins={bins} />
      case 'reports':
        return <ReportsPanel bins={bins} collectionStats={collectionStats} />
      case 'settings':
        return <SettingsPanel />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="lg:ml-64 min-h-screen p-4 lg:p-8">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pt-12 lg:pt-0">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground text-balance">
              {activeTab === 'dashboard' && 'Smart Waste Dashboard'}
              {activeTab === 'bins' && 'Bin Management'}
              {activeTab === 'reports' && 'Analytics & Reports'}
              {activeTab === 'settings' && 'Settings'}
            </h1>
            <p className="text-muted-foreground mt-1">
              {selectedCity.name}, {selectedCity.country} - Real-time monitoring
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Live indicator */}
            <button
              onClick={() => setIsLive(!isLive)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all ${
                isLive 
                  ? 'bg-success/10 border-success/30 text-success' 
                  : 'bg-secondary border-border text-muted-foreground'
              }`}
            >
              <Activity className={`w-4 h-4 ${isLive ? 'animate-pulse' : ''}`} />
              <span className="text-sm font-medium">{isLive ? 'Live' : 'Paused'}</span>
            </button>

            {/* Refresh button */}
            <button
              onClick={handleManualRefresh}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-secondary border border-border text-foreground hover:bg-secondary/80 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              <span className="text-sm font-medium hidden sm:inline">Refresh</span>
            </button>

            {/* Last update time */}
            <div className="text-sm text-muted-foreground hidden md:block">
              Updated: {lastUpdate.toLocaleTimeString()}
            </div>
          </div>
        </header>

        {/* Content */}
        {renderContent()}
      </main>
    </div>
  )
}
