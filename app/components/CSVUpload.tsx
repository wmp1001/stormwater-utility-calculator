'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import { useSettings } from '../context/SettingsContext'
import { calculateAllFees } from '../utils/calculations'
import type { PropertyData, FeeCalculation } from '../utils/calculations'
import { downloadCSVTemplate } from '../utils/csvTemplate'

// Dynamic import for papaparse
const loadPapaParse = async () => {
  // @ts-expect-error - papaparse will be available after npm install
  const Papa = (await import('papaparse')).default
  return Papa as any
}

interface ParsedProperty {
  parcelId: string
  propertyType: string
  lotSize: number
  imperviousArea: number
  fees: FeeCalculation[]
  selectedMethod: 'ERU' | 'Flat Fee' | 'Tiered'
  rowNumber: number
  errors?: string[]
}

interface CSVUploadProps {
  onPropertiesLoaded: (properties: Array<{
    id: string
    parcelId: string
    propertyType: string
    lotSize: number
    imperviousArea: number
    fees: FeeCalculation[]
    selectedMethod: 'ERU' | 'Flat Fee' | 'Tiered'
  }>) => void
}

export function CSVUpload({ onPropertiesLoaded }: CSVUploadProps) {
  const { settings } = useSettings()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [parsedProperties, setParsedProperties] = useState<ParsedProperty[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [previewVisible, setPreviewVisible] = useState(false)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const validateProperty = (row: any, rowNumber: number): ParsedProperty | null => {
    const errors: string[] = []

    // Required columns - support multiple naming formats (with spaces, underscores, or camelCase)
    const parcelId = (
      row['Parcel ID'] || 
      row.parcel_id || 
      row.parcelId || 
      row['parcel_id'] ||
      ''
    ).toString().trim()
    const propertyType = (
      row['Property Type'] || 
      row.property_type || 
      row.propertyType || 
      row['property_type'] ||
      ''
    ).toString().trim()
    const lotSize = parseFloat(
      row['Lot Size'] || 
      row.lot_size_sqft || 
      row.lotSize || 
      row['lot_size_sqft'] ||
      0
    )
    const imperviousArea = parseFloat(
      row['Impervious Area'] || 
      row.impervious_area_sqft || 
      row.imperviousArea || 
      row['impervious_area_sqft'] ||
      0
    )

    if (!parcelId) errors.push('Missing parcel_id')
    if (!propertyType) errors.push('Missing property_type')
    if (isNaN(lotSize) || lotSize <= 0) errors.push('Invalid lot_size_sqft')
    if (isNaN(imperviousArea) || imperviousArea < 0) errors.push('Invalid impervious_area_sqft')

    // Validate property type
    const validTypes = ['Residential', 'Commercial', 'Industrial', 'Institutional', 'Mixed Use', 'Other']
    if (propertyType && !validTypes.includes(propertyType)) {
      errors.push(`Invalid property_type: ${propertyType}`)
    }

    if (errors.length > 0) {
      return {
        parcelId,
        propertyType,
        lotSize,
        imperviousArea,
        fees: [],
        selectedMethod: 'ERU',
        rowNumber,
        errors,
      }
    }

    const propertyData: PropertyData = {
      parcelId,
      propertyType,
      lotSize,
      imperviousArea,
    }

    const fees = calculateAllFees(propertyData, settings)

    return {
      parcelId,
      propertyType,
      lotSize,
      imperviousArea,
      fees,
      selectedMethod: 'ERU',
      rowNumber,
    }
  }

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (!file.name.endsWith('.csv')) {
      setError('Please upload a CSV file')
      return
    }

    setLoading(true)
    setError(null)
    setParsedProperties([])
    setPreviewVisible(false)

    try {
      const Papa = await loadPapaParse()
      
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results: any) => {
          if (results.errors && results.errors.length > 0 && (!results.data || results.data.length === 0)) {
            setError(`CSV parsing error: ${results.errors[0].message}`)
            setLoading(false)
            return
          }

          const validated: ParsedProperty[] = []
          const validProperties: ParsedProperty[] = []
          const invalidRows: ParsedProperty[] = []

          if (results.data && Array.isArray(results.data)) {
            results.data.forEach((row: any, index: number) => {
            const property = validateProperty(row, index + 2) // +2 for header and 0-index
            if (property) {
              validated.push(property)
              if (property.errors && property.errors.length > 0) {
                invalidRows.push(property)
              } else {
                validProperties.push(property)
              }
            }
            })
          }

          setParsedProperties(validated)
          setPreviewVisible(true)
          setLoading(false)

          if (validProperties.length === 0) {
            setError('No valid properties found in CSV file')
          } else if (invalidRows.length > 0) {
            setError(`${invalidRows.length} row(s) had errors. Please review before adding.`)
          }
        },
        error: (error: any) => {
          setError(`Error reading file: ${error.message}`)
          setLoading(false)
        },
      })
    } catch (err: any) {
      setError(`Failed to load CSV parser: ${err.message}`)
      setLoading(false)
    }
  }

  const handleAddProperties = () => {
    try {
      const validProperties = parsedProperties.filter(p => !p.errors || p.errors.length === 0)
      
      if (validProperties.length === 0) {
        setError('No valid properties to add')
        return
      }

      // Validate and clean the data before adding
      const propertiesToAdd = validProperties
        .map(p => {
          // Ensure fees is a valid array
          const fees = Array.isArray(p.fees) ? p.fees : []
          
          // Ensure selectedMethod is valid
          const selectedMethod = ['ERU', 'Flat Fee', 'Tiered'].includes(p.selectedMethod) 
            ? p.selectedMethod 
            : 'ERU'
          
          return {
            id: `${Date.now()}-${Math.random().toString(36).substring(2, 11)}-${p.rowNumber}`,
            parcelId: String(p.parcelId || '').trim(),
            propertyType: String(p.propertyType || '').trim(),
            lotSize: typeof p.lotSize === 'number' && !isNaN(p.lotSize) ? p.lotSize : 0,
            imperviousArea: typeof p.imperviousArea === 'number' && !isNaN(p.imperviousArea) ? p.imperviousArea : 0,
            fees: fees.map(fee => ({
              method: fee.method || 'ERU',
              annualFee: typeof fee.annualFee === 'number' && !isNaN(fee.annualFee) ? fee.annualFee : 0,
            })),
            selectedMethod: selectedMethod as 'ERU' | 'Flat Fee' | 'Tiered',
          }
        })
        .filter(p => p.parcelId && p.propertyType && p.lotSize > 0) // Final validation

      if (propertiesToAdd.length === 0) {
        setError('No valid properties to add after validation')
        return
      }

      // Use setTimeout to prevent blocking the UI
      setTimeout(() => {
        try {
          onPropertiesLoaded(propertiesToAdd)
          
          // Show success message
          setSuccessMessage(`Successfully added ${propertiesToAdd.length} property(ies) to results!`)
          setTimeout(() => setSuccessMessage(null), 5000)
          
          // Reset after adding
          setParsedProperties([])
          setPreviewVisible(false)
          setError(null)
          if (fileInputRef.current) {
            fileInputRef.current.value = ''
          }
        } catch (err: any) {
          console.error('Error adding properties:', err)
          setError(`Failed to add properties: ${err.message || 'Unknown error'}`)
        }
      }, 0)
    } catch (err: any) {
      console.error('Error in handleAddProperties:', err)
      setError(`Failed to process properties: ${err.message || 'Unknown error'}`)
    }
  }

  const validCount = parsedProperties.filter(p => !p.errors || p.errors.length === 0).length
  const errorCount = parsedProperties.filter(p => p.errors && p.errors.length > 0).length

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-900">
          Upload Properties from CSV
        </h3>
        <button
          onClick={downloadCSVTemplate}
          className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
          title="Download CSV template"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Download Template
        </button>
      </div>
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          CSV File
        </label>
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv"
          onChange={handleFileUpload}
          disabled={loading}
          className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 disabled:opacity-50"
        />
        <p className="mt-2 text-sm text-gray-600">
          CSV must include columns: <code className="bg-gray-100 px-1 rounded">Parcel ID</code> (or <code className="bg-gray-100 px-1 rounded">parcel_id</code>),{' '}
          <code className="bg-gray-100 px-1 rounded">Property Type</code> (or <code className="bg-gray-100 px-1 rounded">property_type</code>),{' '}
          <code className="bg-gray-100 px-1 rounded">Lot Size</code> (or <code className="bg-gray-100 px-1 rounded">lot_size_sqft</code>),{' '}
          <code className="bg-gray-100 px-1 rounded">Impervious Area</code> (or <code className="bg-gray-100 px-1 rounded">impervious_area_sqft</code>)
        </p>
      </div>

      {loading && (
        <div className="mb-4 text-center py-4">
          <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
          <p className="mt-2 text-sm text-gray-600">Processing CSV file...</p>
        </div>
      )}

      {error && (
        <div className="mb-4 bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-sm text-red-800">{error}</p>
        </div>
      )}

      {successMessage && (
        <div className="mb-4 bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-green-800 font-medium">{successMessage}</p>
            <Link
              href="/results"
              className="text-sm text-green-700 hover:text-green-900 font-semibold underline"
            >
              View Results →
            </Link>
          </div>
        </div>
      )}

      {previewVisible && parsedProperties.length > 0 && (
        <div className="mb-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
            <p className="text-sm text-blue-800">
              <strong>{validCount}</strong> valid property(ies) •{' '}
              {errorCount > 0 && <><strong className="text-red-700">{errorCount}</strong> with errors • </>}
              Total: {parsedProperties.length} row(s)
            </p>
          </div>

          <div className="max-h-96 overflow-y-auto border border-gray-200 rounded-lg">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 sticky top-0">
                <tr>
                  <th className="px-4 py-2 text-left font-semibold text-gray-700">Row</th>
                  <th className="px-4 py-2 text-left font-semibold text-gray-700">Parcel ID</th>
                  <th className="px-4 py-2 text-left font-semibold text-gray-700">Type</th>
                  <th className="px-4 py-2 text-right font-semibold text-gray-700">Lot Size</th>
                  <th className="px-4 py-2 text-right font-semibold text-gray-700">Impervious</th>
                  <th className="px-4 py-2 text-right font-semibold text-gray-700">Fee (ERU)</th>
                  <th className="px-4 py-2 text-left font-semibold text-gray-700">Status</th>
                </tr>
              </thead>
              <tbody>
                {parsedProperties.map((prop, index) => {
                  const fee = prop.fees.find(f => f.method === prop.selectedMethod)?.annualFee || 0
                  const hasErrors = prop.errors && prop.errors.length > 0
                  
                  return (
                    <tr
                      key={index}
                      className={`border-b border-gray-100 ${hasErrors ? 'bg-red-50' : 'hover:bg-gray-50'}`}
                    >
                      <td className="px-4 py-2 text-gray-600">{prop.rowNumber}</td>
                      <td className="px-4 py-2 font-medium">{prop.parcelId || '-'}</td>
                      <td className="px-4 py-2">{prop.propertyType || '-'}</td>
                      <td className="px-4 py-2 text-right">{prop.lotSize.toLocaleString()}</td>
                      <td className="px-4 py-2 text-right">{prop.imperviousArea.toLocaleString()}</td>
                      <td className="px-4 py-2 text-right font-semibold">
                        {hasErrors ? '-' : `$${fee.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                      </td>
                      <td className="px-4 py-2">
                        {hasErrors ? (
                          <div className="text-xs text-red-700">
                            {prop.errors?.join(', ')}
                          </div>
                        ) : (
                          <span className="text-xs text-green-700 font-medium">✓ Valid</span>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {validCount > 0 && (
            <div className="mt-4 flex gap-3">
              <button
                onClick={handleAddProperties}
                className="flex-1 bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-md"
              >
                Add {validCount} Valid Property(ies) to Results
              </button>
              <button
                onClick={() => {
                  setParsedProperties([])
                  setPreviewVisible(false)
                  setError(null)
                  if (fileInputRef.current) {
                    fileInputRef.current.value = ''
                  }
                }}
                className="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Clear Preview
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
