'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useSettings } from '../context/SettingsContext'
import { RateSettings, defaultRateSettings } from '../types/rates'

export default function SettingsPage() {
  const { settings, updateSettings, resetToDefaults } = useSettings()
  const [localSettings, setLocalSettings] = useState<RateSettings>(settings)
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    updateSettings(localSettings)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all rates to defaults?')) {
      setLocalSettings(defaultRateSettings)
      resetToDefaults()
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    }
  }

  const updateERUSetting = (field: 'imperviousAreaPerERU' | 'ratePerERU', value: number) => {
    setLocalSettings(prev => ({
      ...prev,
      eruSettings: { ...prev.eruSettings, [field]: value }
    }))
  }

  const updateFlatFee = (propertyType: string, value: number) => {
    setLocalSettings(prev => ({
      ...prev,
      flatFeeByType: {
        ...prev.flatFeeByType,
        [propertyType]: value
      }
    }))
  }

  const updateTieredRate = (tier: string, field: 'max' | 'rate', value: number) => {
    setLocalSettings(prev => ({
      ...prev,
      tieredRates: {
        ...prev.tieredRates,
        [tier]: { ...prev.tieredRates[tier as keyof typeof prev.tieredRates], [field]: value }
      }
    }))
  }

  const propertyTypes = ['Residential', 'Commercial', 'Industrial', 'Institutional', 'Mixed Use', 'Other']

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-gray-900 hover:text-blue-600 transition-colors">
              Stormwater Utility Fee Calculator
            </Link>
            <div className="flex gap-4">
              <Link href="/calculate" className="text-gray-600 hover:text-gray-900 transition-colors">
                Calculate
              </Link>
              <Link href="/results" className="text-gray-600 hover:text-gray-900 transition-colors">
                Results
              </Link>
              <Link href="/instructions" className="text-gray-600 hover:text-gray-900 transition-colors">
                Instructions
              </Link>
              <Link href="/outreach-toolkit" className="text-gray-600 hover:text-gray-900 transition-colors">
                Outreach Toolkit
              </Link>
              <Link href="/" className="text-gray-600 hover:text-gray-900 transition-colors">
                Home
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Rate Settings
              </h2>
              <p className="text-gray-600">
                Configure fee calculation rates for all three calculation methods.
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleReset}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Reset to Defaults
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                Save Settings
              </button>
            </div>
          </div>

          {saved && (
            <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4 text-green-800">
              ✓ Settings saved successfully!
            </div>
          )}

          <div className="space-y-12">
            {/* ERU-based Rates */}
            <section>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 pb-2 border-b">
                1. ERU-based Calculation
              </h3>
              <p className="text-sm text-gray-600 mb-6">
                Equivalent Residential Unit (ERU) method: Calculate ERUs based on impervious area per ERU, then multiply by rate per ERU.
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Impervious Area per ERU (sq ft)
                  </label>
                  <input
                    type="number"
                    value={localSettings.eruSettings.imperviousAreaPerERU}
                    onChange={(e) => updateERUSetting('imperviousAreaPerERU', parseFloat(e.target.value) || 0)}
                    min="0"
                    step="1"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Rate per ERU ($/year)
                  </label>
                  <input
                    type="number"
                    value={localSettings.eruSettings.ratePerERU}
                    onChange={(e) => updateERUSetting('ratePerERU', parseFloat(e.target.value) || 0)}
                    min="0"
                    step="0.01"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
              <div className="mt-4 bg-blue-50 rounded-lg p-4 text-sm text-blue-800">
                <strong>Formula:</strong> Annual Fee = (Impervious Area ÷ {localSettings.eruSettings.imperviousAreaPerERU.toLocaleString()} sq ft/ERU) × ${localSettings.eruSettings.ratePerERU}/ERU
              </div>
            </section>

            {/* Flat Fee by Property Type */}
            <section>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 pb-2 border-b">
                2. Flat Fee by Property Type
              </h3>
              <p className="text-sm text-gray-600 mb-6">
                Set a fixed annual fee for each property type.
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                {propertyTypes.map(type => (
                  <div key={type}>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {type} ($/year)
                    </label>
                    <input
                      type="number"
                      value={localSettings.flatFeeByType[type as keyof typeof localSettings.flatFeeByType]}
                      onChange={(e) => updateFlatFee(type, parseFloat(e.target.value) || 0)}
                      min="0"
                      step="0.01"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Tiered Rates */}
            <section>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 pb-2 border-b">
                3. Tiered by Impervious Area
              </h3>
              <p className="text-sm text-gray-600 mb-6">
                Set annual fees based on impervious area tiers.
              </p>
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tier 1: Max Area (sq ft)
                    </label>
                    <input
                      type="number"
                      value={localSettings.tieredRates.tier1.max}
                      onChange={(e) => updateTieredRate('tier1', 'max', parseFloat(e.target.value) || 0)}
                      min="0"
                      step="1"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tier 1: Rate ($/year) - 0 to {localSettings.tieredRates.tier1.max.toLocaleString()} sq ft
                    </label>
                    <input
                      type="number"
                      value={localSettings.tieredRates.tier1.rate}
                      onChange={(e) => updateTieredRate('tier1', 'rate', parseFloat(e.target.value) || 0)}
                      min="0"
                      step="0.01"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tier 2: Max Area (sq ft)
                    </label>
                    <input
                      type="number"
                      value={localSettings.tieredRates.tier2.max}
                      onChange={(e) => updateTieredRate('tier2', 'max', parseFloat(e.target.value) || 0)}
                      min="0"
                      step="1"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tier 2: Rate ($/year) - {(localSettings.tieredRates.tier1.max + 1).toLocaleString()} to {localSettings.tieredRates.tier2.max.toLocaleString()} sq ft
                    </label>
                    <input
                      type="number"
                      value={localSettings.tieredRates.tier2.rate}
                      onChange={(e) => updateTieredRate('tier2', 'rate', parseFloat(e.target.value) || 0)}
                      min="0"
                      step="0.01"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tier 3: Max Area (sq ft)
                    </label>
                    <input
                      type="number"
                      value={localSettings.tieredRates.tier3.max}
                      onChange={(e) => updateTieredRate('tier3', 'max', parseFloat(e.target.value) || 0)}
                      min="0"
                      step="1"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tier 3: Rate ($/year) - {(localSettings.tieredRates.tier2.max + 1).toLocaleString()} to {localSettings.tieredRates.tier3.max.toLocaleString()} sq ft
                    </label>
                    <input
                      type="number"
                      value={localSettings.tieredRates.tier3.rate}
                      onChange={(e) => updateTieredRate('tier3', 'rate', parseFloat(e.target.value) || 0)}
                      min="0"
                      step="0.01"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tier 4: Rate ($/year) - {(localSettings.tieredRates.tier3.max + 1).toLocaleString()}+ sq ft
                  </label>
                  <input
                    type="number"
                    value={localSettings.tieredRates.tier4.rate}
                    onChange={(e) => updateTieredRate('tier4', 'rate', parseFloat(e.target.value) || 0)}
                    min="0"
                    step="0.01"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-gray-400">
            © 2024 Stormwater Utility Fee Calculator. Built for municipalities.
          </p>
        </div>
      </footer>
    </div>
  )
}
