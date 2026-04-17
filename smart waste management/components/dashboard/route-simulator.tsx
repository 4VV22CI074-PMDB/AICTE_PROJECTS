'use client'

import { useState } from 'react'
import { Bin } from '@/lib/types'
import { Route, Truck, MapPin, Clock, CheckCircle2 } from 'lucide-react'

interface RouteSimulatorProps {
  bins: Bin[]
}

interface RouteStop {
  bin: Bin
  order: number
  estimatedTime: string
  status: 'pending' | 'in-progress' | 'completed'
}

function calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  return Math.sqrt(Math.pow(lat2 - lat1, 2) + Math.pow(lng2 - lng1, 2))
}

function optimizeRoute(bins: Bin[]): Bin[] {
  if (bins.length <= 1) return bins

  const sorted: Bin[] = []
  const remaining = [...bins]
  
  // Start with the first bin
  let current = remaining.shift()!
  sorted.push(current)
  
  // Greedy nearest neighbor algorithm
  while (remaining.length > 0) {
    let nearestIndex = 0
    let nearestDistance = Infinity
    
    for (let i = 0; i < remaining.length; i++) {
      const dist = calculateDistance(current.lat, current.lng, remaining[i].lat, remaining[i].lng)
      if (dist < nearestDistance) {
        nearestDistance = dist
        nearestIndex = i
      }
    }
    
    current = remaining.splice(nearestIndex, 1)[0]
    sorted.push(current)
  }
  
  return sorted
}

export function RouteSimulator({ bins }: RouteSimulatorProps) {
  const [isSimulating, setIsSimulating] = useState(false)
  const [routeStops, setRouteStops] = useState<RouteStop[]>([])
  const [currentStop, setCurrentStop] = useState<number>(-1)
  const [showRoute, setShowRoute] = useState(false)

  const fullBins = bins.filter((b) => b.status === 'FULL')

  const generateRoute = () => {
    if (fullBins.length === 0) {
      alert('No full bins to collect!')
      return
    }

    const optimizedBins = optimizeRoute(fullBins)
    let totalMinutes = 0
    
    const stops: RouteStop[] = optimizedBins.map((bin, index) => {
      totalMinutes += 5 + Math.floor(Math.random() * 10) // 5-15 min per stop
      const hours = Math.floor(totalMinutes / 60)
      const minutes = totalMinutes % 60
      
      return {
        bin,
        order: index + 1,
        estimatedTime: `${hours > 0 ? `${hours}h ` : ''}${minutes}m`,
        status: 'pending' as const,
      }
    })
    
    setRouteStops(stops)
    setShowRoute(true)
    setCurrentStop(-1)
  }

  const startSimulation = () => {
    if (routeStops.length === 0) return
    
    setIsSimulating(true)
    setCurrentStop(0)
    
    // Simulate route progression
    let stopIndex = 0
    const interval = setInterval(() => {
      setRouteStops((prev) => 
        prev.map((stop, i) => ({
          ...stop,
          status: i < stopIndex ? 'completed' : i === stopIndex ? 'in-progress' : 'pending',
        }))
      )
      setCurrentStop(stopIndex)
      
      stopIndex++
      
      if (stopIndex > routeStops.length) {
        clearInterval(interval)
        setIsSimulating(false)
        setRouteStops((prev) => prev.map((stop) => ({ ...stop, status: 'completed' })))
      }
    }, 1500)
  }

  const resetRoute = () => {
    setShowRoute(false)
    setRouteStops([])
    setCurrentStop(-1)
    setIsSimulating(false)
  }

  return (
    <div className="rounded-2xl bg-card/60 backdrop-blur-xl border border-border p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-primary/20">
            <Route className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Route Optimization</h3>
            <p className="text-xs text-muted-foreground">
              {fullBins.length} bins ready for collection
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          {!showRoute ? (
            <button
              onClick={generateRoute}
              disabled={fullBins.length === 0}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl font-medium text-sm hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Route className="w-4 h-4" />
              Generate Route
            </button>
          ) : (
            <>
              {!isSimulating && currentStop === -1 && (
                <button
                  onClick={startSimulation}
                  className="flex items-center gap-2 px-4 py-2 bg-success text-success-foreground rounded-xl font-medium text-sm hover:bg-success/90 transition-colors"
                >
                  <Truck className="w-4 h-4" />
                  Start Simulation
                </button>
              )}
              <button
                onClick={resetRoute}
                disabled={isSimulating}
                className="px-4 py-2 bg-secondary text-secondary-foreground rounded-xl font-medium text-sm hover:bg-secondary/80 transition-colors disabled:opacity-50"
              >
                Reset
              </button>
            </>
          )}
        </div>
      </div>

      {showRoute && (
        <div className="mt-4 space-y-3 max-h-64 overflow-y-auto pr-2">
          {routeStops.map((stop) => (
            <div
              key={stop.bin.id}
              className={`flex items-center gap-4 p-3 rounded-xl border transition-all duration-300 ${
                stop.status === 'completed'
                  ? 'bg-success/10 border-success/30'
                  : stop.status === 'in-progress'
                  ? 'bg-warning/10 border-warning/30 animate-pulse'
                  : 'bg-secondary/30 border-border'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                  stop.status === 'completed'
                    ? 'bg-success text-success-foreground'
                    : stop.status === 'in-progress'
                    ? 'bg-warning text-warning-foreground'
                    : 'bg-muted text-muted-foreground'
                }`}
              >
                {stop.status === 'completed' ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  stop.order
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground truncate">{stop.bin.id}</p>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {stop.bin.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {stop.estimatedTime}
                  </span>
                </div>
              </div>
              
              <span className={`px-2 py-1 text-xs rounded-md capitalize ${
                stop.status === 'completed'
                  ? 'bg-success/20 text-success'
                  : stop.status === 'in-progress'
                  ? 'bg-warning/20 text-warning'
                  : 'bg-muted text-muted-foreground'
              }`}>
                {stop.status === 'in-progress' ? 'Collecting...' : stop.status}
              </span>
            </div>
          ))}
        </div>
      )}

      {showRoute && routeStops.every((s) => s.status === 'completed') && (
        <div className="mt-4 p-4 rounded-xl bg-success/10 border border-success/30 text-center">
          <CheckCircle2 className="w-8 h-8 text-success mx-auto mb-2" />
          <p className="font-semibold text-foreground">Route Completed!</p>
          <p className="text-sm text-muted-foreground">
            Successfully collected {routeStops.length} bins
          </p>
        </div>
      )}
    </div>
  )
}
