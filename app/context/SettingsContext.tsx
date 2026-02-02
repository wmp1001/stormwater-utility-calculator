'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { RateSettings, defaultRateSettings } from '../types/rates'

interface SettingsContextType {
  settings: RateSettings
  updateSettings: (newSettings: RateSettings) => void
  resetToDefaults: () => void
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined)

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<RateSettings>(defaultRateSettings)
  const [loaded, setLoaded] = useState(false)

  // Load settings from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('stormwater-rate-settings')
      if (stored) {
        try {
          const parsed = JSON.parse(stored)
          setSettings(parsed)
        } catch (e) {
          console.error('Failed to parse stored settings', e)
        }
      }
      setLoaded(true)
    }
  }, [])

  // Save settings to localStorage when they change
  useEffect(() => {
    if (loaded && typeof window !== 'undefined') {
      localStorage.setItem('stormwater-rate-settings', JSON.stringify(settings))
    }
  }, [settings, loaded])

  const updateSettings = (newSettings: RateSettings) => {
    setSettings(newSettings)
  }

  const resetToDefaults = () => {
    setSettings(defaultRateSettings)
  }

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, resetToDefaults }}>
      {children}
    </SettingsContext.Provider>
  )
}

export function useSettings() {
  const context = useContext(SettingsContext)
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider')
  }
  return context
}
