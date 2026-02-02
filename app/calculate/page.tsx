'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useSettings } from '../context/SettingsContext'
import { useProperties } from '../context/PropertiesContext'
import { calculateAllFees } from '../utils/calculations'
import type { PropertyData, FeeCalculation } from '../utils/calculations'
import { CSVUpload } from '../components/CSVUpload'

export default function CalculatePage() {
  const { settings } = useSettings()
  const { addProperties } = useProperties()
  const [formData, setFormData] = useState<PropertyData>({
    parcelId: '',
    propertyType: '',
    lotSize: 0,
    imperviousArea: 0,
  })
  const [results, setResults] = useState<FeeCalculation[] | null>(null)
  const [calculated, setCalculated] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'lotSize' || name === 'imperviousArea' 
        ? parseFloat(value) || 0 
        : value
    }))
    // Reset results when input changes
    if (calculated) {
      setCalculated(false)
      setResults(null)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const fees = calculateAllFees(formData, settings)
    setResults(fees)
    setCalculated(true)
  }

  const propertyTypes = [
    'Residential',
    'Commercial',
    'Industrial',
    'Institutional',
    'Mixed Use',
    'Other'
  ]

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
              <Link href="/results" className="text-gray-600 hover:text-gray-900 transition-colors">
                Results
              </Link>
              <Link href="/settings" className="text-gray-600 hover:text-gray-900 transition-colors">
                Settings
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
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* CSV Upload Section */}
        <CSVUpload onPropertiesLoaded={addProperties} />

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Property Information
          </h2>
          <p className="text-gray-600 mb-8">
            Enter the property details to calculate the stormwater utility fee, or upload a CSV file above.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Parcel ID */}
            <div>
              <label htmlFor="parcelId" className="block text-sm font-medium text-gray-700 mb-2">
                Parcel ID <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="parcelId"
                name="parcelId"
                value={formData.parcelId}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="Enter parcel ID"
              />
            </div>

            {/* Property Type */}
            <div>
              <label htmlFor="propertyType" className="block text-sm font-medium text-gray-700 mb-2">
                Property Type <span className="text-red-500">*</span>
              </label>
              <select
                id="propertyType"
                name="propertyType"
                value={formData.propertyType}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              >
                <option value="">Select property type</option>
                {propertyTypes.map(type => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {/* Lot Size and Impervious Area in a row */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="lotSize" className="block text-sm font-medium text-gray-700 mb-2">
                  Lot Size (sq ft) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  id="lotSize"
                  name="lotSize"
                  value={formData.lotSize || ''}
                  onChange={handleInputChange}
                  required
                  min="0"
                  step="0.01"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label htmlFor="imperviousArea" className="block text-sm font-medium text-gray-700 mb-2">
                  Impervious Area (sq ft) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  id="imperviousArea"
                  name="imperviousArea"
                  value={formData.imperviousArea || ''}
                  onChange={handleInputChange}
                  required
                  min="0"
                  step="0.01"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="0.00"
                />
                <p className="mt-1 text-sm text-gray-500">
                  Impervious surfaces include roofs, driveways, parking lots, etc.
                </p>
              </div>
            </div>

            {/* Info Box */}
            {formData.lotSize > 0 && formData.imperviousArea > 0 && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start">
                  <svg className="w-5 h-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  <div className="text-sm text-blue-800">
                    <p className="font-medium mb-1">Property Summary</p>
                    <ul className="space-y-1">
                      <li>Lot Size: {formData.lotSize.toLocaleString()} sq ft</li>
                      <li>Impervious Area: {formData.imperviousArea.toLocaleString()} sq ft</li>
                      <li>Impervious Percentage: {((formData.imperviousArea / formData.lotSize) * 100).toFixed(1)}%</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <div className="pt-4 border-t border-gray-200">
              <button
                type="submit"
                className="w-full bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-md"
              >
                Calculate Fee
              </button>
            </div>
          </form>

          {/* Results Section */}
          {results && calculated && (
            <div className="mt-8 pt-8 border-t border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Fee Calculation Results
              </h3>
              <div className="space-y-4">
                {results.map((fee, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 rounded-lg p-6 border border-gray-200"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-lg font-semibold text-gray-900">
                        {fee.method} Method
                      </h4>
                      <div className="text-2xl font-bold text-blue-600">
                        ${fee.annualFee.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/year
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">
                      {fee.details}
                    </p>
                  </div>
                ))}
              </div>

              {/* Comparison Summary */}
              <div className="mt-6 bg-blue-50 rounded-lg p-6 border border-blue-200">
                <h4 className="text-lg font-semibold text-blue-900 mb-4">
                  Comparison Summary
                </h4>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <p className="text-sm text-blue-700 mb-1">ERU Method</p>
                    <p className="text-xl font-bold text-blue-900">
                      ${results.find(r => r.method === 'ERU')?.annualFee.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-blue-700 mb-1">Flat Fee Method</p>
                    <p className="text-xl font-bold text-blue-900">
                      ${results.find(r => r.method === 'Flat Fee')?.annualFee.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-blue-700 mb-1">Tiered Method</p>
                    <p className="text-xl font-bold text-blue-900">
                      ${results.find(r => r.method === 'Tiered')?.annualFee.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-blue-700 mt-4 text-center">
                  Configure rates in <Link href="/settings" className="underline font-semibold">Settings</Link> to customize these calculations
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Help Text */}
        <div className="mt-8 bg-gray-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Need Help?
          </h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>
              <strong>Parcel ID:</strong> The unique identifier for the property in your municipality's records.
            </li>
            <li>
              <strong>Property Type:</strong> The primary use classification of the property.
            </li>
            <li>
              <strong>Lot Size:</strong> Total area of the property in square feet.
            </li>
            <li>
              <strong>Impervious Area:</strong> Total area covered by surfaces that prevent water infiltration, such as buildings, driveways, parking lots, and sidewalks.
            </li>
          </ul>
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
