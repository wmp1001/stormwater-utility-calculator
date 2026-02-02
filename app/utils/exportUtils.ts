import type { PropertyWithFees } from '../context/PropertiesContext'

export function exportToCSV(
  properties: PropertyWithFees[],
  selectedMethod: 'ERU' | 'Flat Fee' | 'Tiered'
) {
  // Create CSV header
  const headers = [
    'Parcel ID',
    'Property Type',
    'Lot Size (sq ft)',
    'Impervious Area (sq ft)',
    'ERU Fee',
    'Flat Fee',
    'Tiered Fee',
    `Selected Fee (${selectedMethod})`,
  ]

  // Create CSV rows
  const rows = properties.map((property) => {
    const fee = property.fees.find(f => f.method === selectedMethod)?.annualFee || 0
    const eruFee = property.fees.find(f => f.method === 'ERU')?.annualFee || 0
    const flatFee = property.fees.find(f => f.method === 'Flat Fee')?.annualFee || 0
    const tieredFee = property.fees.find(f => f.method === 'Tiered')?.annualFee || 0

    return [
      property.parcelId,
      property.propertyType,
      property.lotSize.toString(),
      property.imperviousArea.toString(),
      eruFee.toFixed(2),
      flatFee.toFixed(2),
      tieredFee.toFixed(2),
      fee.toFixed(2),
    ]
  })

  // Combine header and rows
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(',')),
  ].join('\n')

  // Create blob and download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)
  link.setAttribute('href', url)
  link.setAttribute('download', `stormwater-data-${new Date().toISOString().split('T')[0]}.csv`)
  link.style.visibility = 'hidden'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
