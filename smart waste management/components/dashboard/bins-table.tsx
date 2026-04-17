'use client'

import { Bin } from '@/lib/types'
import { Search, Filter } from 'lucide-react'
import { useState } from 'react'

interface BinsTableProps {
  bins: Bin[]
}

export function BinsTable({ bins }: BinsTableProps) {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [typeFilter, setTypeFilter] = useState<string>('all')

  const filteredBins = bins.filter((bin) => {
    const matchesSearch = 
      bin.id.toLowerCase().includes(search.toLowerCase()) ||
      bin.location.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = statusFilter === 'all' || bin.status === statusFilter
    const matchesType = typeFilter === 'all' || bin.type === typeFilter
    return matchesSearch && matchesStatus && matchesType
  })

  return (
    <div className="rounded-2xl bg-card/60 backdrop-blur-xl border border-border p-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <h3 className="font-semibold text-foreground text-lg">All Bins</h3>
        
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search bins..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full sm:w-64 pl-10 pr-4 py-2 bg-input border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          
          {/* Status Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="appearance-none w-full pl-10 pr-8 py-2 bg-input border border-border rounded-xl text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              <option value="all">All Status</option>
              <option value="FULL">Full</option>
              <option value="HALF">Half</option>
              <option value="EMPTY">Empty</option>
            </select>
          </div>
          
          {/* Type Filter */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="appearance-none px-4 py-2 bg-input border border-border rounded-xl text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="all">All Types</option>
            <option value="general">General</option>
            <option value="recyclable">Recyclable</option>
            <option value="organic">Organic</option>
            <option value="hazardous">Hazardous</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">ID</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Location</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Type</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Fill %</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Last Collected</th>
            </tr>
          </thead>
          <tbody>
            {filteredBins.map((bin) => (
              <tr key={bin.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                <td className="py-3 px-4 text-sm font-medium text-foreground">{bin.id}</td>
                <td className="py-3 px-4 text-sm text-muted-foreground">{bin.location}</td>
                <td className="py-3 px-4 text-sm">
                  <span className="px-2 py-1 rounded-md bg-secondary text-secondary-foreground capitalize">
                    {bin.type}
                  </span>
                </td>
                <td className="py-3 px-4 text-sm">
                  <span className={`px-2 py-1 rounded-md font-medium ${
                    bin.status === 'FULL' 
                      ? 'bg-destructive/20 text-destructive' 
                      : bin.status === 'HALF'
                      ? 'bg-warning/20 text-warning'
                      : 'bg-success/20 text-success'
                  }`}>
                    {bin.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-2 bg-secondary rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-300 ${
                          bin.fillPercentage >= 85 
                            ? 'bg-destructive' 
                            : bin.fillPercentage >= 35
                            ? 'bg-warning'
                            : 'bg-success'
                        }`}
                        style={{ width: `${bin.fillPercentage}%` }}
                      />
                    </div>
                    <span className="text-muted-foreground">{bin.fillPercentage}%</span>
                  </div>
                </td>
                <td className="py-3 px-4 text-sm text-muted-foreground">{bin.lastCollected}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredBins.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          No bins found matching your criteria
        </div>
      )}

      <div className="mt-4 text-sm text-muted-foreground">
        Showing {filteredBins.length} of {bins.length} bins
      </div>
    </div>
  )
}
