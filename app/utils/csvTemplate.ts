/**
 * Downloads a CSV template file for users to populate with their property data
 */
export function downloadCSVTemplate() {
  // CSV template with headers and example rows
  const csvContent = `Parcel ID,Property Type,Lot Size,Impervious Area
12345,Residential,5000,1500
67890,Commercial,15000,12000
11111,Industrial,25000,20000
22222,Residential,6000,2000
33333,Commercial,8000,6000`

  // Create blob and download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)
  link.setAttribute('href', url)
  link.setAttribute('download', 'stormwater-properties-template.csv')
  link.style.visibility = 'hidden'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
