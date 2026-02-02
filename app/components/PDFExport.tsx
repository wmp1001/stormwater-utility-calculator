'use client'

import { Document, Page, Text, View, StyleSheet, pdf } from '@react-pdf/renderer'
import type { PropertyWithFees } from '../context/PropertiesContext'

// Create styles for PDF
const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#FFFFFF',
    padding: 30,
    fontSize: 10,
  },
  title: {
    fontSize: 20,
    marginBottom: 10,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 5,
    fontWeight: 'bold',
    color: '#374151',
    marginTop: 15,
  },
  text: {
    fontSize: 10,
    color: '#4b5563',
    marginBottom: 3,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    marginTop: 10,
  },
  statBox: {
    width: '23%',
    padding: 10,
    backgroundColor: '#f9fafb',
    borderRadius: 4,
  },
  statLabel: {
    fontSize: 8,
    color: '#6b7280',
    marginBottom: 5,
  },
  statValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  table: {
    display: 'flex',
    width: 'auto',
    marginTop: 10,
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    borderBottomStyle: 'solid',
    paddingTop: 8,
    paddingBottom: 8,
  },
  tableHeader: {
    backgroundColor: '#f3f4f6',
    fontWeight: 'bold',
    fontSize: 9,
  },
  tableCell: {
    fontSize: 8,
    color: '#374151',
    paddingLeft: 5,
    paddingRight: 5,
  },
  colParcelId: {
    width: '15%',
  },
  colPropertyType: {
    width: '12%',
  },
  colLotSize: {
    width: '12%',
    textAlign: 'right',
  },
  colImpervious: {
    width: '12%',
    textAlign: 'right',
  },
  colERU: {
    width: '12%',
    textAlign: 'right',
  },
  colFlat: {
    width: '12%',
    textAlign: 'right',
  },
  colTiered: {
    width: '12%',
    textAlign: 'right',
  },
  colSelected: {
    width: '13%',
    textAlign: 'right',
    fontWeight: 'bold',
    color: '#2563eb',
  },
  breakdownContainer: {
    marginTop: 15,
    marginBottom: 15,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 5,
    paddingHorizontal: 10,
    backgroundColor: '#f9fafb',
    marginBottom: 3,
    borderRadius: 2,
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 30,
    right: 30,
    textAlign: 'center',
    fontSize: 8,
    color: '#9ca3af',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    paddingTop: 10,
  },
})

interface PDFDocumentProps {
  properties: PropertyWithFees[]
  selectedMethod: 'ERU' | 'Flat Fee' | 'Tiered'
  totalProperties: number
  totalRevenue: number
  averageFee: number
  medianFee: number
  breakdownByType: Record<string, { count: number; revenue: number }>
}

const PDFDocument = ({
  properties,
  selectedMethod,
  totalProperties,
  totalRevenue,
  averageFee,
  medianFee,
  breakdownByType,
}: PDFDocumentProps) => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>Stormwater Utility Fee Report</Text>
        <Text style={styles.text}>Generated: {currentDate}</Text>
        <Text style={styles.text}>Calculation Method: {selectedMethod}</Text>

        {/* Summary Statistics */}
        <Text style={styles.subtitle}>Summary Statistics</Text>
        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Total Properties</Text>
            <Text style={styles.statValue}>{totalProperties}</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Total Annual Revenue</Text>
            <Text style={styles.statValue}>
              ${totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Average Fee</Text>
            <Text style={styles.statValue}>
              ${averageFee.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Median Fee</Text>
            <Text style={styles.statValue}>
              ${medianFee.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </Text>
          </View>
        </View>

        {/* Revenue Breakdown by Property Type */}
        <Text style={styles.subtitle}>Revenue Breakdown by Property Type</Text>
        <View style={styles.breakdownContainer}>
          {Object.entries(breakdownByType).map(([type, data]) => (
            <View key={type} style={styles.breakdownRow}>
              <Text style={styles.text}>
                <Text style={{ fontWeight: 'bold' }}>{type}</Text> ({data.count} properties)
              </Text>
              <Text style={styles.text}>
                ${data.revenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} (
                {((data.revenue / totalRevenue) * 100).toFixed(1)}%)
              </Text>
            </View>
          ))}
        </View>

        {/* Properties Table */}
        <Text style={styles.subtitle}>Property Details</Text>
        <View style={styles.table}>
          {/* Table Header */}
          <View style={[styles.tableRow, styles.tableHeader]}>
            <Text style={[styles.tableCell, styles.colParcelId]}>Parcel ID</Text>
            <Text style={[styles.tableCell, styles.colPropertyType]}>Type</Text>
            <Text style={[styles.tableCell, styles.colLotSize]}>Lot Size</Text>
            <Text style={[styles.tableCell, styles.colImpervious]}>Impervious</Text>
            <Text style={[styles.tableCell, styles.colERU]}>ERU Fee</Text>
            <Text style={[styles.tableCell, styles.colFlat]}>Flat Fee</Text>
            <Text style={[styles.tableCell, styles.colTiered]}>Tiered Fee</Text>
            <Text style={[styles.tableCell, styles.colSelected]}>Selected</Text>
          </View>

          {/* Table Rows */}
          {properties.map((property) => {
            const fee = property.fees.find(f => f.method === selectedMethod)?.annualFee || 0
            const eruFee = property.fees.find(f => f.method === 'ERU')?.annualFee || 0
            const flatFee = property.fees.find(f => f.method === 'Flat Fee')?.annualFee || 0
            const tieredFee = property.fees.find(f => f.method === 'Tiered')?.annualFee || 0

            return (
              <View key={property.id} style={styles.tableRow}>
                <Text style={[styles.tableCell, styles.colParcelId]}>{property.parcelId}</Text>
                <Text style={[styles.tableCell, styles.colPropertyType]}>{property.propertyType}</Text>
                <Text style={[styles.tableCell, styles.colLotSize]}>
                  {property.lotSize.toLocaleString()}
                </Text>
                <Text style={[styles.tableCell, styles.colImpervious]}>
                  {property.imperviousArea.toLocaleString()}
                </Text>
                <Text style={[styles.tableCell, styles.colERU]}>
                  ${eruFee.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </Text>
                <Text style={[styles.tableCell, styles.colFlat]}>
                  ${flatFee.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </Text>
                <Text style={[styles.tableCell, styles.colTiered]}>
                  ${tieredFee.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </Text>
                <Text style={[styles.tableCell, styles.colSelected]}>
                  ${fee.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </Text>
              </View>
            )
          })}
        </View>

        {/* Footer */}
        <Text style={styles.footer}>
          Stormwater Utility Fee Calculator - Generated on {currentDate}
        </Text>
      </Page>
    </Document>
  )
}

export async function generatePDF(
  properties: PropertyWithFees[],
  selectedMethod: 'ERU' | 'Flat Fee' | 'Tiered',
  totalProperties: number,
  totalRevenue: number,
  averageFee: number,
  medianFee: number,
  breakdownByType: Record<string, { count: number; revenue: number }>
) {
  try {
    const doc = (
      <PDFDocument
        properties={properties}
        selectedMethod={selectedMethod}
        totalProperties={totalProperties}
        totalRevenue={totalRevenue}
        averageFee={averageFee}
        medianFee={medianFee}
        breakdownByType={breakdownByType}
      />
    )

    const blob = await pdf(doc).toBlob()
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `stormwater-report-${new Date().toISOString().split('T')[0]}.pdf`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  } catch (error) {
    console.error('Error generating PDF:', error)
    alert('Failed to generate PDF. Please try again.')
  }
}
