'use client'

import { Settings, Bell, Clock, Truck } from 'lucide-react'
import { useState } from 'react'

export function SettingsPanel() {
  const [notifications, setNotifications] = useState(true)
  const [autoRefresh, setAutoRefresh] = useState(true)
  const [refreshInterval, setRefreshInterval] = useState(5)
  const [alertThreshold, setAlertThreshold] = useState(85)

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-card/60 backdrop-blur-xl border border-border p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg bg-primary/20">
            <Settings className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-semibold text-foreground text-lg">General Settings</h3>
        </div>

        <div className="space-y-6">
          {/* Notifications */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="font-medium text-foreground">Push Notifications</p>
                <p className="text-sm text-muted-foreground">Get alerts for full bins</p>
              </div>
            </div>
            <button
              onClick={() => setNotifications(!notifications)}
              className={`w-12 h-6 rounded-full transition-colors ${
                notifications ? 'bg-primary' : 'bg-muted'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${
                  notifications ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>

          {/* Auto Refresh */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="font-medium text-foreground">Auto Refresh</p>
                <p className="text-sm text-muted-foreground">Automatically update bin status</p>
              </div>
            </div>
            <button
              onClick={() => setAutoRefresh(!autoRefresh)}
              className={`w-12 h-6 rounded-full transition-colors ${
                autoRefresh ? 'bg-primary' : 'bg-muted'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${
                  autoRefresh ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>

          {/* Refresh Interval */}
          {autoRefresh && (
            <div className="pl-8">
              <label className="block text-sm font-medium text-foreground mb-2">
                Refresh Interval: {refreshInterval} seconds
              </label>
              <input
                type="range"
                min="3"
                max="15"
                value={refreshInterval}
                onChange={(e) => setRefreshInterval(Number(e.target.value))}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>3s</span>
                <span>15s</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="rounded-2xl bg-card/60 backdrop-blur-xl border border-border p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg bg-destructive/20">
            <Truck className="w-5 h-5 text-destructive" />
          </div>
          <h3 className="font-semibold text-foreground text-lg">Alert Thresholds</h3>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Critical Alert Threshold: {alertThreshold}%
            </label>
            <input
              type="range"
              min="70"
              max="95"
              value={alertThreshold}
              onChange={(e) => setAlertThreshold(Number(e.target.value))}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-destructive"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>70%</span>
              <span>95%</span>
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              Bins at or above {alertThreshold}% capacity will trigger critical alerts
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-card/60 backdrop-blur-xl border border-border p-6">
        <h3 className="font-semibold text-foreground text-lg mb-4">System Information</h3>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Version</span>
            <span className="text-foreground">1.0.0</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Last Sync</span>
            <span className="text-foreground">{new Date().toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">API Status</span>
            <span className="text-success">Connected</span>
          </div>
        </div>
      </div>
    </div>
  )
}
