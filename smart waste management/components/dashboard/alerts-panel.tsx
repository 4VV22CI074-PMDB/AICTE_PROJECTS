'use client'

import { Bin } from '@/lib/types'
import { AlertTriangle, Clock, MapPin } from 'lucide-react'

interface AlertsPanelProps {
  bins: Bin[]
}

export function AlertsPanel({ bins }: AlertsPanelProps) {
  const fullBins = bins.filter((b) => b.status === 'FULL')

  return (
    <div className="h-full rounded-2xl bg-card/60 backdrop-blur-xl border border-border p-5 flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 rounded-lg bg-destructive/20">
          <AlertTriangle className="w-5 h-5 text-destructive" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Critical Alerts</h3>
          <p className="text-xs text-muted-foreground">{fullBins.length} bins require attention</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-1">
        {fullBins.length === 0 ? (
          <div className="h-full flex items-center justify-center text-muted-foreground text-sm">
            No critical alerts at the moment
          </div>
        ) : (
          fullBins.map((bin) => (
            <div
              key={bin.id}
              className="p-4 rounded-xl bg-destructive/10 border border-destructive/20 transition-all duration-200 hover:bg-destructive/15"
            >
              <div className="flex items-start justify-between mb-2">
                <span className="font-semibold text-foreground">{bin.id}</span>
                <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-destructive/30 text-destructive">
                  {bin.fillPercentage}% Full
                </span>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{bin.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Last collected: {bin.lastCollected}</span>
                </div>
              </div>
              <div className="mt-2">
                <span className="px-2 py-1 text-xs rounded-md bg-secondary capitalize text-secondary-foreground">
                  {bin.type}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
