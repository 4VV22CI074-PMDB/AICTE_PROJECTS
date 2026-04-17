export type BinStatus = 'FULL' | 'HALF' | 'EMPTY'

export type BinType = 'general' | 'recyclable' | 'organic' | 'hazardous'

export interface Bin {
  id: string
  location: string
  status: BinStatus
  type: BinType
  lat: number
  lng: number
  lastCollected: string
  fillPercentage: number
}

export interface City {
  name: string
  country: string
  lat: number
  lng: number
  zoom: number
}

export interface CollectionStats {
  day: string
  collections: number
  weight: number
}
