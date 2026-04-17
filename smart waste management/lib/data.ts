import { Bin, City, CollectionStats, BinStatus, BinType } from './types'

export const cities: City[] = [
  { name: 'Mysore', country: 'India', lat: 12.2958, lng: 76.6394, zoom: 13 },
  { name: 'Bangalore', country: 'India', lat: 12.9716, lng: 77.5946, zoom: 12 },
  { name: 'Mumbai', country: 'India', lat: 19.0760, lng: 72.8777, zoom: 12 },
  { name: 'New York', country: 'USA', lat: 40.7128, lng: -74.0060, zoom: 12 },
  { name: 'London', country: 'UK', lat: 51.5074, lng: -0.1278, zoom: 12 },
  { name: 'Tokyo', country: 'Japan', lat: 35.6762, lng: 139.6503, zoom: 12 },
  { name: 'Sydney', country: 'Australia', lat: -33.8688, lng: 151.2093, zoom: 12 },
  { name: 'Paris', country: 'France', lat: 48.8566, lng: 2.3522, zoom: 12 },
  { name: 'Dubai', country: 'UAE', lat: 25.2048, lng: 55.2708, zoom: 12 },
  { name: 'Singapore', country: 'Singapore', lat: 1.3521, lng: 103.8198, zoom: 12 },
]

const binTypes: BinType[] = ['general', 'recyclable', 'organic', 'hazardous']

const mysoreLocations = [
  { name: 'Mysore Palace Area', lat: 12.3052, lng: 76.6552 },
  { name: 'Chamundi Hills Base', lat: 12.2724, lng: 76.6700 },
  { name: 'Brindavan Gardens', lat: 12.4214, lng: 76.5728 },
  { name: 'Jaganmohan Palace', lat: 12.3040, lng: 76.6510 },
  { name: 'St. Philomena Cathedral', lat: 12.3192, lng: 76.6560 },
  { name: 'Zoo Garden', lat: 12.3025, lng: 76.6635 },
  { name: 'Railway Station', lat: 12.2995, lng: 76.6395 },
  { name: 'Kukkarahalli Lake', lat: 12.3130, lng: 76.6310 },
  { name: 'Gokulam Market', lat: 12.3200, lng: 76.6410 },
  { name: 'Saraswathipuram', lat: 12.3150, lng: 76.6250 },
  { name: 'Vijaynagar Main Road', lat: 12.3080, lng: 76.6180 },
  { name: 'Kuvempunagar', lat: 12.2950, lng: 76.6100 },
  { name: 'JP Nagar', lat: 12.2850, lng: 76.6450 },
  { name: 'Hebbal Industrial', lat: 12.3350, lng: 76.6150 },
  { name: 'Ring Road Junction', lat: 12.3100, lng: 76.6800 },
  { name: 'Bannimantap', lat: 12.3300, lng: 76.6600 },
  { name: 'Nazarbad Main', lat: 12.3080, lng: 76.6480 },
  { name: 'Lakshmipuram', lat: 12.2980, lng: 76.6350 },
  { name: 'Jayalakshmipuram', lat: 12.3250, lng: 76.6350 },
  { name: 'Yadavagiri', lat: 12.3150, lng: 76.6600 },
]

const statuses: BinStatus[] = ['FULL', 'HALF', 'EMPTY']

function getRandomStatus(): BinStatus {
  const rand = Math.random()
  if (rand < 0.25) return 'FULL'
  if (rand < 0.55) return 'HALF'
  return 'EMPTY'
}

function getFillPercentage(status: BinStatus): number {
  switch (status) {
    case 'FULL': return 85 + Math.floor(Math.random() * 15)
    case 'HALF': return 35 + Math.floor(Math.random() * 30)
    case 'EMPTY': return Math.floor(Math.random() * 25)
  }
}

function getRandomDate(): string {
  const now = new Date()
  const daysAgo = Math.floor(Math.random() * 7)
  const pastDate = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000)
  return pastDate.toISOString().split('T')[0]
}

export function generateBins(city: City): Bin[] {
  if (city.name === 'Mysore') {
    return mysoreLocations.map((loc, index) => {
      const status = getRandomStatus()
      return {
        id: `BIN-${String(index + 1).padStart(3, '0')}`,
        location: loc.name,
        status,
        type: binTypes[index % binTypes.length],
        lat: loc.lat + (Math.random() - 0.5) * 0.005,
        lng: loc.lng + (Math.random() - 0.5) * 0.005,
        lastCollected: getRandomDate(),
        fillPercentage: getFillPercentage(status),
      }
    })
  }

  // Generate random bins for other cities
  const bins: Bin[] = []
  const numBins = 15 + Math.floor(Math.random() * 10)
  
  for (let i = 0; i < numBins; i++) {
    const status = getRandomStatus()
    bins.push({
      id: `BIN-${String(i + 1).padStart(3, '0')}`,
      location: `Zone ${Math.floor(i / 3) + 1} - Station ${(i % 3) + 1}`,
      status,
      type: binTypes[i % binTypes.length],
      lat: city.lat + (Math.random() - 0.5) * 0.08,
      lng: city.lng + (Math.random() - 0.5) * 0.08,
      lastCollected: getRandomDate(),
      fillPercentage: getFillPercentage(status),
    })
  }
  
  return bins
}

export function updateRandomBinStatus(bins: Bin[]): Bin[] {
  const updatedBins = [...bins]
  const numToUpdate = Math.floor(Math.random() * 3) + 1
  
  for (let i = 0; i < numToUpdate; i++) {
    const randomIndex = Math.floor(Math.random() * bins.length)
    const currentBin = updatedBins[randomIndex]
    
    // Simulate fill level changes
    let newStatus: BinStatus
    const rand = Math.random()
    
    if (currentBin.status === 'EMPTY') {
      newStatus = rand < 0.3 ? 'HALF' : 'EMPTY'
    } else if (currentBin.status === 'HALF') {
      if (rand < 0.3) newStatus = 'FULL'
      else if (rand < 0.5) newStatus = 'EMPTY'
      else newStatus = 'HALF'
    } else {
      newStatus = rand < 0.2 ? 'EMPTY' : 'FULL'
    }
    
    updatedBins[randomIndex] = {
      ...currentBin,
      status: newStatus,
      fillPercentage: getFillPercentage(newStatus),
      lastCollected: newStatus === 'EMPTY' ? new Date().toISOString().split('T')[0] : currentBin.lastCollected,
    }
  }
  
  return updatedBins
}

export const collectionStats: CollectionStats[] = [
  { day: 'Mon', collections: 45, weight: 1250 },
  { day: 'Tue', collections: 52, weight: 1480 },
  { day: 'Wed', collections: 48, weight: 1320 },
  { day: 'Thu', collections: 61, weight: 1650 },
  { day: 'Fri', collections: 55, weight: 1520 },
  { day: 'Sat', collections: 38, weight: 980 },
  { day: 'Sun', collections: 28, weight: 720 },
]
