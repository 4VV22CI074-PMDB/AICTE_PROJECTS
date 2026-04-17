'use client'

import { Bin, CollectionStats } from '@/lib/types'
import { Charts } from './charts'
import { FileBarChart, Download, TrendingUp, TrendingDown, Activity } from 'lucide-react'

interface ReportsPanelProps {
  bins: Bin[]
  collectionStats: CollectionStats[]
}

export function ReportsPanel({ bins, collectionStats }: ReportsPanelProps) {
  const totalCollections = collectionStats.reduce((sum, s) => sum + s.collections, 0)
  const totalWeight = collectionStats.reduce((sum, s) => sum + s.weight, 0)
  const avgFill = Math.round(bins.reduce((sum, b) => sum + b.fillPercentage, 0) / bins.length)
  
  const fullBins = bins.filter(b => b.status === 'FULL').length
  const efficiency = Math.round(((bins.length - fullBins) / bins.length) * 100)

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-card/60 backdrop-blur-xl border border-border p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg bg-primary/20">
              <Activity className="w-5 h-5 text-primary" />
            </div>
            <span className="text-sm text-muted-foreground">Weekly Collections</span>
          </div>
          <p className="text-2xl font-bold text-foreground">{totalCollections}</p>
          <div className="flex items-center gap-1 mt-1 text-success text-sm">
            <TrendingUp className="w-4 h-4" />
            <span>+12% vs last week</span>
          </div>
        </div>

        <div className="rounded-2xl bg-card/60 backdrop-blur-xl border border-border p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg bg-accent/20">
              <FileBarChart className="w-5 h-5 text-accent" />
            </div>
            <span className="text-sm text-muted-foreground">Total Weight (kg)</span>
          </div>
          <p className="text-2xl font-bold text-foreground">{totalWeight.toLocaleString()}</p>
          <div className="flex items-center gap-1 mt-1 text-success text-sm">
            <TrendingUp className="w-4 h-4" />
            <span>+8% vs last week</span>
          </div>
        </div>

        <div className="rounded-2xl bg-card/60 backdrop-blur-xl border border-border p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg bg-warning/20">
              <Activity className="w-5 h-5 text-warning" />
            </div>
            <span className="text-sm text-muted-foreground">Avg Fill Level</span>
          </div>
          <p className="text-2xl font-bold text-foreground">{avgFill}%</p>
          <div className="flex items-center gap-1 mt-1 text-destructive text-sm">
            <TrendingDown className="w-4 h-4" />
            <span>-3% vs last week</span>
          </div>
        </div>

        <div className="rounded-2xl bg-card/60 backdrop-blur-xl border border-border p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg bg-success/20">
              <TrendingUp className="w-5 h-5 text-success" />
            </div>
            <span className="text-sm text-muted-foreground">Efficiency</span>
          </div>
          <p className="text-2xl font-bold text-foreground">{efficiency}%</p>
          <div className="flex items-center gap-1 mt-1 text-success text-sm">
            <TrendingUp className="w-4 h-4" />
            <span>+5% vs last week</span>
          </div>
        </div>
      </div>

      {/* Charts */}
      <Charts bins={bins} collectionStats={collectionStats} />

      {/* Export Section */}
      <div className="rounded-2xl bg-card/60 backdrop-blur-xl border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-foreground text-lg">Export Reports</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button className="flex items-center justify-center gap-2 p-4 rounded-xl border border-border bg-secondary/30 hover:bg-secondary/50 transition-colors">
            <Download className="w-5 h-5 text-primary" />
            <span className="font-medium text-foreground">Daily Report</span>
          </button>
          <button className="flex items-center justify-center gap-2 p-4 rounded-xl border border-border bg-secondary/30 hover:bg-secondary/50 transition-colors">
            <Download className="w-5 h-5 text-accent" />
            <span className="font-medium text-foreground">Weekly Report</span>
          </button>
          <button className="flex items-center justify-center gap-2 p-4 rounded-xl border border-border bg-secondary/30 hover:bg-secondary/50 transition-colors">
            <Download className="w-5 h-5 text-success" />
            <span className="font-medium text-foreground">Monthly Report</span>
          </button>
        </div>
      </div>
    </div>
  )
}
