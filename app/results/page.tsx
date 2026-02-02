'use client'

import Link from 'next/link'
import { useProperties } from '../context/PropertiesContext'
import { generatePDF } from '../components/PDFExport'
import { exportToCSV } from '../utils/exportUtils'

// Pie Chart Component
function PieChart({ 
  breakdown, 
  totalRevenue 
}: { 
  breakdown: Record<string, { count: number; revenue: number }>
  totalRevenue: number 
}) {
  const size = 240
  const radius = size * 0.4
  const centerX = size / 2
  const centerY = size / 2
  
  const getColor = (type: string) => {
    if (type === 'Residential') return '#2563eb' // blue-600
    if (type === 'Commercial') return '#16a34a' // green-600
    if (type === 'Industrial') return '#ea580c' // orange-600
    return '#9333ea' // purple-600
  }
  
  // Calculate angles for pie segments
  let currentAngle = -90 // Start at top
  const entries = Object.entries(breakdown).sort((a, b) => b[1].revenue - a[1].revenue)
  
  // Calculate all segments first
  const segments = entries.map(([type, data]) => {
    const percentage = totalRevenue > 0 ? (data.revenue / totalRevenue) * 100 : 0
    const angle = (percentage / 100) * 360
    const startAngle = currentAngle
    const endAngle = currentAngle + angle
    
    currentAngle += angle
    
    return {
      type,
      percentage,
      startAngle,
      endAngle,
      color: getColor(type),
    }
  })
  
  const createPieSegment = (segment: typeof segments[0], index: number) => {
    if (segment.percentage <= 0) return null
    
    const startAngleRad = (segment.startAngle * Math.PI) / 180
    const endAngleRad = (segment.endAngle * Math.PI) / 180
    
    const x1 = centerX + radius * Math.cos(startAngleRad)
    const y1 = centerY + radius * Math.sin(startAngleRad)
    const x2 = centerX + radius * Math.cos(endAngleRad)
    const y2 = centerY + radius * Math.sin(endAngleRad)
    
    const angle = segment.endAngle - segment.startAngle
    const largeArc = angle > 180 ? 1 : 0
    
    const path = `
      M ${centerX} ${centerY}
      L ${x1} ${y1}
      A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}
      Z
    `
    
    return (
      <path
        key={`segment-${index}-${segment.type}`}
        d={path}
        fill={segment.color}
        className="transition-all duration-300"
      />
    )
  }
  
  return (
    <div className="relative">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="drop-shadow-lg">
        {/* Pie chart segments */}
        <g>
          {segments.map((segment, index) => createPieSegment(segment, index))}
        </g>
        {/* Outer circle border */}
        <circle
          cx={centerX}
          cy={centerY}
          r={radius}
          fill="none"
          stroke="#9ca3af"
          strokeWidth="2"
          opacity="0.3"
        />
      </svg>
    </div>
  )
}

export default function ResultsPage() {
  const { properties, removeProperty, clearAll, selectedMethod, setSelectedMethod } = useProperties()

  // Calculate statistics using the global selected method
  const totalProperties = properties.length
  const totalRevenue = properties.reduce((sum, p) => {
    const fee = p.fees.find(f => f.method === selectedMethod)
    return sum + (fee?.annualFee || 0)
  }, 0)

  const fees = properties
    .map(p => {
      const fee = p.fees.find(f => f.method === selectedMethod)
      return fee?.annualFee || 0
    })
    .filter(f => f > 0)

  const averageFee = fees.length > 0 ? fees.reduce((a, b) => a + b, 0) / fees.length : 0
  const sortedFees = [...fees].sort((a, b) => a - b)
  const medianFee = sortedFees.length > 0
    ? sortedFees.length % 2 === 0
      ? (sortedFees[sortedFees.length / 2 - 1] + sortedFees[sortedFees.length / 2]) / 2
      : sortedFees[Math.floor(sortedFees.length / 2)]
    : 0

  // Breakdown by property type using the global selected method
  const breakdownByType = properties.reduce((acc, p) => {
    const fee = p.fees.find(f => f.method === selectedMethod)?.annualFee || 0
    if (!acc[p.propertyType]) {
      acc[p.propertyType] = { count: 0, revenue: 0 }
    }
    acc[p.propertyType].count++
    acc[p.propertyType].revenue += fee
    return acc
  }, {} as Record<string, { count: number; revenue: number }>)

  // Fee distribution for chart (group fees into buckets)
  const getFeeBuckets = () => {
    if (fees.length === 0) return []
    const maxFee = Math.max(...fees)
    const minFee = Math.min(...fees)
    const bucketCount = 10
    const bucketSize = (maxFee - minFee) / bucketCount || 1
    
    const buckets: number[] = new Array(bucketCount).fill(0)
    fees.forEach(fee => {
      const bucketIndex = Math.min(
        Math.floor((fee - minFee) / bucketSize),
        bucketCount - 1
      )
      buckets[bucketIndex]++
    })
    
    return buckets.map((count, index) => ({
      range: `${Math.round(minFee + index * bucketSize).toLocaleString()}-${Math.round(minFee + (index + 1) * bucketSize).toLocaleString()}`,
      count,
      maxValue: Math.max(...buckets),
    }))
  }

  const feeBuckets = getFeeBuckets()

  // Calculate residential impervious area percentage
  const totalImperviousArea = properties.reduce((sum, p) => sum + p.imperviousArea, 0)
  const residentialImperviousArea = properties
    .filter(p => p.propertyType === 'Residential')
    .reduce((sum, p) => sum + p.imperviousArea, 0)
  const residentialImperviousPercentage = totalImperviousArea > 0 
    ? (residentialImperviousArea / totalImperviousArea) * 100 
    : 0

  // Calculate residential fee percentage for each method
  const calculateResidentialFeePercentage = (method: 'ERU' | 'Flat Fee' | 'Tiered') => {
    const totalRevenueForMethod = properties.reduce((sum, p) => {
      const fee = p.fees.find(f => f.method === method)
      return sum + (fee?.annualFee || 0)
    }, 0)
    
    const residentialRevenueForMethod = properties
      .filter(p => p.propertyType === 'Residential')
      .reduce((sum, p) => {
        const fee = p.fees.find(f => f.method === method)
        return sum + (fee?.annualFee || 0)
      }, 0)
    
    return totalRevenueForMethod > 0 
      ? (residentialRevenueForMethod / totalRevenueForMethod) * 100 
      : 0
  }

  const residentialERUPercentage = calculateResidentialFeePercentage('ERU')
  const residentialFlatFeePercentage = calculateResidentialFeePercentage('Flat Fee')
  const residentialTieredPercentage = calculateResidentialFeePercentage('Tiered')

  if (properties.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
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
                <Link href="/settings" className="text-gray-600 hover:text-gray-900 transition-colors">
                  Settings
                </Link>
                <Link href="/instructions" className="text-gray-600 hover:text-gray-900 transition-colors">
                  Instructions
                </Link>
                <Link href="/" className="text-gray-600 hover:text-gray-900 transition-colors">
                  Home
                </Link>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              No Properties Added Yet
            </h2>
            <p className="text-gray-600 mb-8">
              Calculate fees for properties and add them to the results list to see revenue projections and statistics.
            </p>
            <Link
              href="/calculate"
              className="inline-block bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Calculate Fees
            </Link>
          </div>
        </main>
      </div>
    )
  }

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
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Summary Statistics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-sm text-gray-600 mb-1">Total Properties</p>
            <p className="text-3xl font-bold text-gray-900">{totalProperties}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-sm text-gray-600 mb-1">Total Annual Revenue</p>
            <p className="text-3xl font-bold text-blue-600">
              ${totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-sm text-gray-600 mb-1">Average Fee</p>
            <p className="text-3xl font-bold text-gray-900">
              ${averageFee.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-sm text-gray-600 mb-1">Median Fee</p>
            <p className="text-3xl font-bold text-gray-900">
              ${medianFee.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
        </div>

        {/* Calculation Method Selector */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Calculation Method
              </h3>
              <p className="text-sm text-gray-600">
                Select the calculation method to apply to all properties
              </p>
            </div>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value as 'ERU' | 'Flat Fee' | 'Tiered')}
              className="px-4 py-2 border border-gray-300 rounded-lg text-base focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white font-medium"
            >
              <option value="ERU">ERU Method</option>
              <option value="Flat Fee">Flat Fee Method</option>
              <option value="Tiered">Tiered Method</option>
            </select>
          </div>
        </div>

        {/* Export Buttons */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Export Results
              </h3>
              <p className="text-sm text-gray-600">
                Download your results as a PDF report or CSV file
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  generatePDF(
                    properties,
                    selectedMethod,
                    totalProperties,
                    totalRevenue,
                    averageFee,
                    medianFee,
                    breakdownByType
                  )
                }}
                className="px-6 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Export PDF
              </button>
              <button
                onClick={() => {
                  exportToCSV(properties, selectedMethod)
                }}
                className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Export CSV
              </button>
            </div>
          </div>
        </div>

        {/* Revenue Breakdown by Property Type */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Revenue Breakdown by Property Type
            </h2>
            <button
              onClick={() => {
                if (confirm('Are you sure you want to clear all properties?')) {
                  clearAll()
                }
              }}
              className="px-4 py-2 text-sm border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
            >
              Clear All
            </button>
          </div>
          
          {/* Revenue Ratio Visualization - Raindrop Pie Chart */}
          {Object.keys(breakdownByType).length > 0 && (
            <div className="mb-6 bg-gray-50 rounded-lg p-6">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">
                Revenue Distribution ({selectedMethod} Method)
              </h3>
              <div className="flex items-start justify-center gap-12">
                {/* Pie Chart */}
                <div className="flex-shrink-0">
                  <PieChart breakdown={breakdownByType} totalRevenue={totalRevenue} />
                </div>
                
                {/* Legend and Residential Statistics */}
                <div className="flex-1 space-y-6">
                  {/* Legend */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">
                      Property Types
                    </h4>
                    {Object.entries(breakdownByType).map(([type, data]) => {
                      const getColor = (type: string) => {
                        if (type === 'Residential') return '#2563eb' // blue-600
                        if (type === 'Commercial') return '#16a34a' // green-600
                        if (type === 'Industrial') return '#ea580c' // orange-600
                        return '#9333ea' // purple-600
                      }
                      
                      return (
                        <div key={type} className="flex items-center gap-2">
                          <div
                            className="w-4 h-4 rounded-sm flex-shrink-0"
                            style={{ backgroundColor: getColor(type) }}
                          />
                          <span className="text-sm font-medium text-gray-700">{type}</span>
                        </div>
                      )
                    })}
                  </div>

                  {/* Residential Statistics */}
                  <div className="border-t border-gray-200 pt-6 space-y-4">
                    <h4 className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">
                      Residential Statistics
                    </h4>
                    
                    {/* Impervious Area Percentage */}
                    <div className="bg-white rounded-lg p-4 border border-gray-200">
                      <p className="text-xs text-gray-600 mb-1">Impervious Area</p>
                      <p className="text-3xl font-bold text-blue-600">
                        {residentialImperviousPercentage.toFixed(1)}%
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        of total impervious area
                      </p>
                    </div>

                    {/* Fee Percentages by Method */}
                    <div className="space-y-3">
                      <p className="text-xs text-gray-600 font-medium mb-2">
                        Fee Percentage by Calculation Method:
                      </p>
                      
                      <div className="bg-white rounded-lg p-3 border border-gray-200">
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-600">ERU Method</span>
                          <span className="text-lg font-bold text-blue-600">
                            {residentialERUPercentage.toFixed(1)}%
                          </span>
                        </div>
                      </div>
                      
                      <div className="bg-white rounded-lg p-3 border border-gray-200">
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-600">Flat Fee Method</span>
                          <span className="text-lg font-bold text-blue-600">
                            {residentialFlatFeePercentage.toFixed(1)}%
                          </span>
                        </div>
                      </div>
                      
                      <div className="bg-white rounded-lg p-3 border border-gray-200">
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-600">Tiered Method</span>
                          <span className="text-lg font-bold text-blue-600">
                            {residentialTieredPercentage.toFixed(1)}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Property Type Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {Object.entries(breakdownByType).map(([type, data]) => (
              <div key={type} className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">{type}</h3>
                <p className="text-sm text-gray-600 mb-1">
                  Properties: <strong>{data.count}</strong>
                </p>
                <p className="text-lg font-bold text-blue-600">
                  ${data.revenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {((data.revenue / totalRevenue) * 100).toFixed(1)}% of total
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Fee Distribution Chart */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Fee Distribution
          </h2>
          <div className="space-y-3">
            {feeBuckets.map((bucket, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-32 text-sm text-gray-600 text-right">
                  ${bucket.range}
                </div>
                <div className="flex-1">
                  <div
                    className="bg-blue-600 h-8 rounded flex items-center justify-end pr-2"
                    style={{
                      width: `${(bucket.count / (bucket.maxValue || 1)) * 100}%`,
                      minWidth: bucket.count > 0 ? '40px' : '0',
                    }}
                  >
                    {bucket.count > 0 && (
                      <span className="text-white text-sm font-semibold">
                        {bucket.count}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Properties Table */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            All Properties
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Parcel ID</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Property Type</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Lot Size (sq ft)</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Impervious Area (sq ft)</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">ERU Fee</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Flat Fee</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Tiered Fee</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Selected Fee</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {properties.map((property) => {
                  const fee = property.fees.find(f => f.method === selectedMethod)?.annualFee || 0
                  const eruFee = property.fees.find(f => f.method === 'ERU')?.annualFee || 0
                  const flatFee = property.fees.find(f => f.method === 'Flat Fee')?.annualFee || 0
                  const tieredFee = property.fees.find(f => f.method === 'Tiered')?.annualFee || 0
                  
                  return (
                    <tr key={property.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-gray-900 font-medium">{property.parcelId}</td>
                      <td className="py-3 px-4 text-gray-700">{property.propertyType}</td>
                      <td className="py-3 px-4 text-right text-gray-700">
                        {property.lotSize.toLocaleString()}
                      </td>
                      <td className="py-3 px-4 text-right text-gray-700">
                        {property.imperviousArea.toLocaleString()}
                      </td>
                      <td className={`py-3 px-4 text-right text-sm ${selectedMethod === 'ERU' ? 'font-bold text-blue-600' : 'text-gray-600'}`}>
                        ${eruFee.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                      <td className={`py-3 px-4 text-right text-sm ${selectedMethod === 'Flat Fee' ? 'font-bold text-blue-600' : 'text-gray-600'}`}>
                        ${flatFee.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                      <td className={`py-3 px-4 text-right text-sm ${selectedMethod === 'Tiered' ? 'font-bold text-blue-600' : 'text-gray-600'}`}>
                        ${tieredFee.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                      <td className="py-3 px-4 text-right font-semibold text-blue-600 bg-blue-50">
                        ${fee.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                      <td className="py-3 px-4 text-center">
                        <button
                          onClick={() => {
                            if (confirm('Remove this property from the list?')) {
                              removeProperty(property.id)
                            }
                          }}
                          className="text-red-600 hover:text-red-800 transition-colors text-sm"
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
              <tfoot>
                <tr className="bg-gray-50 font-bold">
                  <td colSpan={8} className="py-3 px-4 text-right text-gray-900">
                    Total Revenue ({selectedMethod} Method):
                  </td>
                  <td className="py-3 px-4 text-right text-blue-600 bg-blue-50">
                    ${totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                </tr>
              </tfoot>
            </table>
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
