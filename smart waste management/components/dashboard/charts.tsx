'use client'

import { Bin, CollectionStats } from '@/lib/types'
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'

interface ChartsProps {
  bins: Bin[]
  collectionStats: CollectionStats[]
}

const COLORS = {
  FULL: '#ef4444',
  HALF: '#eab308',
  EMPTY: '#22c55e',
}

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string; dataKey: string }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card/95 backdrop-blur-xl border border-border rounded-lg p-3 shadow-xl">
        <p className="font-medium text-foreground mb-1">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-sm text-muted-foreground">
            {entry.name}: <span className="font-medium text-foreground">{entry.value}</span>
          </p>
        ))}
      </div>
    )
  }
  return null
}

export function Charts({ bins, collectionStats }: ChartsProps) {
  const statusData = [
    { name: 'Full', value: bins.filter((b) => b.status === 'FULL').length, color: COLORS.FULL },
    { name: 'Half', value: bins.filter((b) => b.status === 'HALF').length, color: COLORS.HALF },
    { name: 'Empty', value: bins.filter((b) => b.status === 'EMPTY').length, color: COLORS.EMPTY },
  ]

  const typeData = bins.reduce((acc, bin) => {
    const existing = acc.find((item) => item.type === bin.type)
    if (existing) {
      existing.count++
    } else {
      acc.push({ type: bin.type, count: 1 })
    }
    return acc
  }, [] as { type: string; count: number }[])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Pie Chart - Status Distribution */}
      <div className="rounded-2xl bg-card/60 backdrop-blur-xl border border-border p-5">
        <h3 className="font-semibold text-foreground mb-4">Bin Status Distribution</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={4}
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                verticalAlign="bottom"
                height={36}
                formatter={(value) => <span className="text-muted-foreground text-sm">{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bar Chart - Weekly Collections */}
      <div className="rounded-2xl bg-card/60 backdrop-blur-xl border border-border p-5">
        <h3 className="font-semibold text-foreground mb-4">Weekly Collection Stats</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={collectionStats} barCategoryGap="20%">
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#888', fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#888', fontSize: 12 }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar
                dataKey="collections"
                name="Collections"
                fill="#22c55e"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bar Chart - Bin Types */}
      <div className="rounded-2xl bg-card/60 backdrop-blur-xl border border-border p-5 lg:col-span-2">
        <h3 className="font-semibold text-foreground mb-4">Bins by Type</h3>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={typeData} layout="vertical" barCategoryGap="25%">
              <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#888', fontSize: 12 }} />
              <YAxis
                type="category"
                dataKey="type"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#888', fontSize: 12 }}
                width={80}
                tickFormatter={(value) => value.charAt(0).toUpperCase() + value.slice(1)}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" name="Count" fill="#3b82f6" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
