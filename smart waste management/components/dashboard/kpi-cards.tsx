'use client'

import { Bin } from '@/lib/types'
import { Trash2, AlertTriangle, CircleDot, CheckCircle2 } from 'lucide-react'

interface KPICardsProps {
  bins: Bin[]
}

export function KPICards({ bins }: KPICardsProps) {
  const totalBins = bins.length
  const fullBins = bins.filter((b) => b.status === 'FULL').length
  const halfBins = bins.filter((b) => b.status === 'HALF').length
  const emptyBins = bins.filter((b) => b.status === 'EMPTY').length

  const cards = [
    {
      label: 'Total Bins',
      value: totalBins,
      icon: Trash2,
      color: 'text-accent',
      bg: 'bg-accent/10',
      border: 'border-accent/20',
    },
    {
      label: 'Full Bins',
      value: fullBins,
      icon: AlertTriangle,
      color: 'text-destructive',
      bg: 'bg-destructive/10',
      border: 'border-destructive/20',
    },
    {
      label: 'Half Full',
      value: halfBins,
      icon: CircleDot,
      color: 'text-warning',
      bg: 'bg-warning/10',
      border: 'border-warning/20',
    },
    {
      label: 'Empty Bins',
      value: emptyBins,
      icon: CheckCircle2,
      color: 'text-success',
      bg: 'bg-success/10',
      border: 'border-success/20',
    },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon
        return (
          <div
            key={card.label}
            className={`relative overflow-hidden rounded-2xl bg-card/60 backdrop-blur-xl border ${card.border} p-5 transition-all duration-300 hover:scale-[1.02] hover:bg-card/80`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">{card.label}</p>
                <p className="text-3xl font-bold text-foreground">{card.value}</p>
              </div>
              <div className={`${card.bg} p-3 rounded-xl`}>
                <Icon className={`w-6 h-6 ${card.color}`} />
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 opacity-5">
              <Icon className="w-24 h-24" />
            </div>
          </div>
        )
      })}
    </div>
  )
}
