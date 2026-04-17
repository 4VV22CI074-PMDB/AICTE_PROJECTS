'use client'

import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { Bin, City } from '@/lib/types'
import { cities } from '@/lib/data'
import { ChevronDown } from 'lucide-react'

interface BinMapProps {
  bins: Bin[]
  selectedCity: City
  onCityChange: (city: City) => void
}

// Custom marker icons
const createBinIcon = (status: Bin['status']) => {
  const colors = {
    FULL: '#ef4444',
    HALF: '#eab308',
    EMPTY: '#22c55e',
  }
  
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        width: 28px;
        height: 28px;
        background: ${colors[status]};
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 2px 8px rgba(0,0,0,0.4);
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="white" stroke="white" stroke-width="2">
          <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
        </svg>
      </div>
    `,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  })
}

function MapController({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap()
  
  useEffect(() => {
    map.setView(center, zoom)
  }, [map, center, zoom])
  
  return null
}

export function BinMap({ bins, selectedCity, onCityChange }: BinMapProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="h-full w-full rounded-2xl bg-card/60 backdrop-blur-xl border border-border flex items-center justify-center">
        <div className="text-muted-foreground">Loading map...</div>
      </div>
    )
  }

  return (
    <div className="relative h-full w-full rounded-2xl overflow-hidden bg-card/60 backdrop-blur-xl border border-border">
      {/* City Selector */}
      <div className="absolute top-4 right-4 z-[1000]">
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-2 px-4 py-2 bg-card/90 backdrop-blur-xl border border-border rounded-xl text-sm font-medium text-foreground hover:bg-card transition-colors"
          >
            <span>{selectedCity.name}, {selectedCity.country}</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
          </button>
          
          {isDropdownOpen && (
            <div className="absolute top-full right-0 mt-2 w-56 bg-card/95 backdrop-blur-xl border border-border rounded-xl shadow-2xl overflow-hidden">
              <div className="max-h-64 overflow-y-auto">
                {cities.map((city) => (
                  <button
                    key={city.name}
                    onClick={() => {
                      onCityChange(city)
                      setIsDropdownOpen(false)
                    }}
                    className={`w-full px-4 py-3 text-left text-sm hover:bg-secondary transition-colors ${
                      selectedCity.name === city.name ? 'bg-primary/20 text-primary' : 'text-foreground'
                    }`}
                  >
                    <span className="font-medium">{city.name}</span>
                    <span className="text-muted-foreground ml-2">{city.country}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 z-[1000] bg-card/90 backdrop-blur-xl border border-border rounded-xl p-3">
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-destructive" />
            <span className="text-muted-foreground">Full</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-warning" />
            <span className="text-muted-foreground">Half</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-success" />
            <span className="text-muted-foreground">Empty</span>
          </div>
        </div>
      </div>

      <MapContainer
        center={[selectedCity.lat, selectedCity.lng]}
        zoom={selectedCity.zoom}
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapController center={[selectedCity.lat, selectedCity.lng]} zoom={selectedCity.zoom} />
        
        {bins.map((bin) => (
          <Marker
            key={bin.id}
            position={[bin.lat, bin.lng]}
            icon={createBinIcon(bin.status)}
          >
            <Popup>
              <div className="p-2 min-w-[180px]">
                <h3 className="font-semibold text-foreground mb-2">{bin.id}</h3>
                <div className="space-y-1 text-sm">
                  <p><span className="text-muted-foreground">Location:</span> {bin.location}</p>
                  <p><span className="text-muted-foreground">Type:</span> <span className="capitalize">{bin.type}</span></p>
                  <p>
                    <span className="text-muted-foreground">Status:</span>{' '}
                    <span className={`font-medium ${
                      bin.status === 'FULL' ? 'text-red-400' :
                      bin.status === 'HALF' ? 'text-yellow-400' : 'text-green-400'
                    }`}>
                      {bin.status}
                    </span>
                  </p>
                  <p><span className="text-muted-foreground">Fill Level:</span> {bin.fillPercentage}%</p>
                  <p><span className="text-muted-foreground">Last Collected:</span> {bin.lastCollected}</p>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
