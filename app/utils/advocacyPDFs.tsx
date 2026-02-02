'use client'

import React from 'react'
import { Document, Page, Text, View, StyleSheet, pdf } from '@react-pdf/renderer'

// PDF Styles
const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#FFFFFF',
    padding: 40,
    fontSize: 10,
    fontFamily: 'Helvetica',
  },
  title: {
    fontSize: 24,
    marginBottom: 10,
    fontWeight: 'bold',
    color: '#1e40af',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 8,
    marginTop: 20,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  sectionTitle: {
    fontSize: 14,
    marginBottom: 6,
    marginTop: 15,
    fontWeight: 'bold',
    color: '#374151',
  },
  paragraph: {
    fontSize: 10,
    color: '#4b5563',
    marginBottom: 8,
    lineHeight: 1.5,
  },
  bulletPoint: {
    fontSize: 10,
    color: '#4b5563',
    marginBottom: 4,
    marginLeft: 10,
    lineHeight: 1.4,
  },
  listItem: {
    fontSize: 10,
    color: '#4b5563',
    marginBottom: 6,
    marginLeft: 15,
    lineHeight: 1.4,
  },
  highlight: {
    backgroundColor: '#dbeafe',
    padding: 8,
    marginBottom: 10,
    borderRadius: 4,
  },
  table: {
    marginTop: 10,
    marginBottom: 15,
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    paddingTop: 6,
    paddingBottom: 6,
  },
  tableHeader: {
    backgroundColor: '#f3f4f6',
    fontWeight: 'bold',
    fontSize: 9,
  },
  tableCell: {
    fontSize: 9,
    color: '#374151',
    paddingLeft: 5,
    paddingRight: 5,
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 40,
    right: 40,
    textAlign: 'center',
    fontSize: 8,
    color: '#9ca3af',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    paddingTop: 10,
  },
})

// For Administrators PDF
const ForAdministratorsPDF = () => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>Stormwater Utility Fee: The Case for Administrators</Text>
        <Text style={styles.paragraph}>Generated: {currentDate}</Text>
        
        <Text style={styles.subtitle}>Executive Summary</Text>
        <Text style={styles.paragraph}>
          A stormwater utility fee provides a dedicated, equitable, and sustainable funding mechanism for stormwater management that addresses critical limitations of general fund and property tax-based approaches.
        </Text>

        <Text style={styles.sectionTitle}>1. Financial Sustainability & Revenue Stability</Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>The Problem with General Fund Financing:</Text>
        </Text>
        <Text style={styles.bulletPoint}>• Stormwater funding competes with police, fire, schools, and other essential services</Text>
        <Text style={styles.bulletPoint}>• During budget constraints, stormwater programs are often first to be cut</Text>
        <Text style={styles.bulletPoint}>• No guaranteed minimum funding level, making long-term planning impossible</Text>
        <Text style={styles.bulletPoint}>• Subject to political pressures and shifting priorities</Text>

        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>The Solution: Utility Fee Model</Text>
        </Text>
        <Text style={styles.bulletPoint}>• Funds are legally restricted to stormwater management purposes</Text>
        <Text style={styles.bulletPoint}>• Cannot be diverted to other municipal priorities</Text>
        <Text style={styles.bulletPoint}>• Provides stable, predictable revenue base</Text>
        <Text style={styles.bulletPoint}>• Enables multi-year capital planning and infrastructure investment</Text>

        <Text style={styles.sectionTitle}>2. Operational Benefits</Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Dedicated Funding Enables Better Management:</Text>
        </Text>
        <Text style={styles.bulletPoint}>• Programs aren't subject to annual budget battles</Text>
        <Text style={styles.bulletPoint}>• Staff positions are more secure, reducing turnover</Text>
        <Text style={styles.bulletPoint}>• Enables hiring of specialized stormwater professionals</Text>
        <Text style={styles.bulletPoint}>• Supports consistent maintenance schedules</Text>

        <Text style={styles.sectionTitle}>3. Legal & Regulatory Advantages</Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Compliance Requirements:</Text>
        </Text>
        <Text style={styles.bulletPoint}>• MS4 permit obligations require specific programs</Text>
        <Text style={styles.bulletPoint}>• Utility fees provide dedicated funding for compliance activities</Text>
        <Text style={styles.bulletPoint}>• Reduces legal risk from non-compliance</Text>
        <Text style={styles.bulletPoint}>• Supports required monitoring, reporting, and BMP implementation</Text>

        <Text style={styles.sectionTitle}>4. Budget Predictability & Transparency</Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Predictable Revenue:</Text>
        </Text>
        <Text style={styles.bulletPoint}>• Utility fees provide predictable revenue for budget forecasting</Text>
        <Text style={styles.bulletPoint}>• Enables 5-10 year capital improvement planning</Text>
        <Text style={styles.bulletPoint}>• Supports long-term infrastructure investment decisions</Text>
        <Text style={styles.bulletPoint}>• Reduces budget uncertainty and last-minute cuts</Text>

        <Text style={styles.sectionTitle}>Key Takeaways</Text>
        <Text style={styles.bulletPoint}>1. Financial Stability: Dedicated revenue stream not subject to budget competition</Text>
        <Text style={styles.bulletPoint}>2. Operational Excellence: Enables professional program management and planning</Text>
        <Text style={styles.bulletPoint}>3. Regulatory Compliance: Ensures adequate resources for MS4 and NPDES requirements</Text>
        <Text style={styles.bulletPoint}>4. Transparency: Clear financial reporting builds public trust</Text>
        <Text style={styles.bulletPoint}>5. Sustainability: Long-term funding model that grows with needs</Text>

        <Text style={styles.footer}>
          Stormwater Utility Fee Calculator - Advocacy Resources
        </Text>
      </Page>
    </Document>
  )
}

// For the Public PDF
const ForThePublicPDF = () => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>Stormwater Utility Fee: The Case for the Public</Text>
        <Text style={styles.paragraph}>Generated: {currentDate}</Text>
        
        <Text style={styles.subtitle}>Why a Stormwater Utility Fee is Fair and Equitable</Text>
        <Text style={styles.paragraph}>
          This document explains why a stormwater utility fee is a fairer, more transparent way to fund stormwater management compared to using general taxes or property taxes.
        </Text>

        <Text style={styles.sectionTitle}>1. The Principle of Fairness: Pay for What You Use</Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>How It Works:</Text>
        </Text>
        <Text style={styles.paragraph}>
          Traditional Property Tax Approach: Everyone pays the same rate based on property value. A small house with a large parking lot pays the same as a large house with a small driveway. Property value doesn't reflect stormwater impact.
        </Text>
        <Text style={styles.paragraph}>
          Stormwater Utility Fee Approach: Fees are based on the amount of impervious surface (roofs, driveways, parking lots). More impervious surface = more stormwater runoff = higher fee. Direct connection between your property's impact and what you pay.
        </Text>

        <Text style={styles.sectionTitle}>2. Transparency: You Know What You're Paying For</Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Clear Fee Structure:</Text>
        </Text>
        <Text style={styles.bulletPoint}>• Your fee is based on measurable impervious surface area</Text>
        <Text style={styles.bulletPoint}>• You can see exactly how your fee is calculated</Text>
        <Text style={styles.bulletPoint}>• Clear explanation of what the fee covers</Text>
        <Text style={styles.bulletPoint}>• Regular reporting on how funds are used</Text>

        <Text style={styles.sectionTitle}>3. Equity: Fair Distribution of Costs</Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Who Benefits from Fair Distribution?</Text>
        </Text>
        <Text style={styles.bulletPoint}>• Residential Property Owners: Most residential properties have similar impervious areas. Fees are typically modest ($3-8 per month)</Text>
        <Text style={styles.bulletPoint}>• Small Businesses: Pay based on actual impervious surface. Not subsidizing large commercial developments</Text>
        <Text style={styles.bulletPoint}>• Large Commercial/Industrial Properties: Pay proportionally more (they generate more runoff). Fair allocation of costs</Text>

        <Text style={styles.sectionTitle}>4. Environmental Stewardship: Protecting Our Community</Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Water Quality Benefits:</Text>
        </Text>
        <Text style={styles.bulletPoint}>• Reduced pollution in local streams and rivers</Text>
        <Text style={styles.bulletPoint}>• Better water quality for recreation and wildlife</Text>
        <Text style={styles.bulletPoint}>• Compliance with environmental regulations</Text>
        <Text style={styles.bulletPoint}>• Protection of drinking water sources</Text>

        <Text style={styles.sectionTitle}>Benefits You'll See</Text>
        <Text style={styles.bulletPoint}>• Better drainage and reduced flooding</Text>
        <Text style={styles.bulletPoint}>• Cleaner local waterways</Text>
        <Text style={styles.bulletPoint}>• Improved water quality</Text>
        <Text style={styles.bulletPoint}>• Better maintained infrastructure</Text>
        <Text style={styles.bulletPoint}>• Compliance with environmental regulations</Text>
        <Text style={styles.bulletPoint}>• Protection of property values</Text>

        <Text style={styles.footer}>
          Stormwater Utility Fee Calculator - Advocacy Resources
        </Text>
      </Page>
    </Document>
  )
}

// Funding Comparison PDF
const FundingComparisonPDF = () => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>Stormwater Funding Models: A Comprehensive Comparison</Text>
        <Text style={styles.paragraph}>Generated: {currentDate}</Text>
        
        <Text style={styles.subtitle}>Executive Summary</Text>
        <Text style={styles.paragraph}>
          This document provides a detailed comparison of the three primary funding models for municipal stormwater management: Stormwater Utility Fees, General Fund Allocation, and Property Tax-Based Funding.
        </Text>

        <Text style={styles.sectionTitle}>Comparison Ratings</Text>
        <View style={styles.table}>
          <View style={[styles.tableRow, styles.tableHeader]}>
            <Text style={[styles.tableCell, { width: '40%' }]}>Aspect</Text>
            <Text style={[styles.tableCell, { width: '20%' }]}>Utility Fee</Text>
            <Text style={[styles.tableCell, { width: '20%' }]}>General Fund</Text>
            <Text style={[styles.tableCell, { width: '20%' }]}>Property Tax</Text>
          </View>
          <View style={styles.tableRow}>
            <Text style={[styles.tableCell, { width: '40%' }]}>Equity</Text>
            <Text style={[styles.tableCell, { width: '20%' }]}>⭐⭐⭐⭐⭐</Text>
            <Text style={[styles.tableCell, { width: '20%' }]}>⭐⭐</Text>
            <Text style={[styles.tableCell, { width: '20%' }]}>⭐⭐</Text>
          </View>
          <View style={styles.tableRow}>
            <Text style={[styles.tableCell, { width: '40%' }]}>Sustainability</Text>
            <Text style={[styles.tableCell, { width: '20%' }]}>⭐⭐⭐⭐⭐</Text>
            <Text style={[styles.tableCell, { width: '20%' }]}>⭐⭐</Text>
            <Text style={[styles.tableCell, { width: '20%' }]}>⭐⭐⭐</Text>
          </View>
          <View style={styles.tableRow}>
            <Text style={[styles.tableCell, { width: '40%' }]}>Predictability</Text>
            <Text style={[styles.tableCell, { width: '20%' }]}>⭐⭐⭐⭐⭐</Text>
            <Text style={[styles.tableCell, { width: '20%' }]}>⭐⭐</Text>
            <Text style={[styles.tableCell, { width: '20%' }]}>⭐⭐⭐</Text>
          </View>
          <View style={styles.tableRow}>
            <Text style={[styles.tableCell, { width: '40%' }]}>Transparency</Text>
            <Text style={[styles.tableCell, { width: '20%' }]}>⭐⭐⭐⭐⭐</Text>
            <Text style={[styles.tableCell, { width: '20%' }]}>⭐⭐⭐</Text>
            <Text style={[styles.tableCell, { width: '20%' }]}>⭐⭐⭐</Text>
          </View>
          <View style={styles.tableRow}>
            <Text style={[styles.tableCell, { width: '40%' }]}>Compliance</Text>
            <Text style={[styles.tableCell, { width: '20%' }]}>⭐⭐⭐⭐⭐</Text>
            <Text style={[styles.tableCell, { width: '20%' }]}>⭐⭐</Text>
            <Text style={[styles.tableCell, { width: '20%' }]}>⭐⭐⭐</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Key Advantages of Utility Fee Model</Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Equity:</Text>
        </Text>
        <Text style={styles.bulletPoint}>• Direct correlation: Fee directly relates to stormwater generation</Text>
        <Text style={styles.bulletPoint}>• Fair distribution: High-impact properties pay more, low-impact pay less</Text>
        <Text style={styles.bulletPoint}>• No cross-subsidization: Properties don't subsidize others</Text>

        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Sustainability:</Text>
        </Text>
        <Text style={styles.bulletPoint}>• Dedicated revenue: Funds cannot be diverted to other uses</Text>
        <Text style={styles.bulletPoint}>• Stable funding: Not subject to budget competition</Text>
        <Text style={styles.bulletPoint}>• Adequate revenue: Can be designed to meet actual program needs</Text>

        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Predictability:</Text>
        </Text>
        <Text style={styles.bulletPoint}>• Multi-year planning: Enables long-term capital planning</Text>
        <Text style={styles.bulletPoint}>• Stable revenue: Predictable income for budgeting</Text>
        <Text style={styles.bulletPoint}>• Financial planning: Supports bond financing for major projects</Text>

        <Text style={styles.sectionTitle}>Recommendation</Text>
        <Text style={styles.paragraph}>
          While all three funding models can provide revenue for stormwater management, the stormwater utility fee model offers significant advantages in equity, sustainability, predictability, transparency, and regulatory compliance.
        </Text>

        <Text style={styles.footer}>
          Stormwater Utility Fee Calculator - Advocacy Resources
        </Text>
      </Page>
    </Document>
  )
}

// Talking Points & FAQ PDF
const TalkingPointsFAQPDF = () => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>Stormwater Utility Fee: Talking Points & FAQ</Text>
        <Text style={styles.paragraph}>Generated: {currentDate}</Text>
        
        <Text style={styles.subtitle}>Quick Reference Talking Points</Text>
        <View style={styles.highlight}>
          <Text style={styles.paragraph}>
            "A stormwater utility fee is the fairest and most sustainable way to fund stormwater management. Unlike property taxes or general fund allocations, utility fees ensure that properties generating more stormwater runoff pay proportionally more. This dedicated funding model provides stable revenue for infrastructure maintenance, flood control, and water quality protection while ensuring everyone pays their fair share."
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Key Talking Points for Administrators</Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Financial Sustainability:</Text>
        </Text>
        <Text style={styles.bulletPoint}>• "Utility fees provide dedicated revenue that can't be diverted to other priorities"</Text>
        <Text style={styles.bulletPoint}>• "Unlike general fund allocations that compete with police, fire, and schools, utility fees are protected and predictable"</Text>
        <Text style={styles.bulletPoint}>• "This model enables multi-year capital planning and bond financing for major infrastructure projects"</Text>

        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Regulatory Compliance:</Text>
        </Text>
        <Text style={styles.bulletPoint}>• "Adequate, dedicated funding ensures we can meet MS4 permit requirements"</Text>
        <Text style={styles.bulletPoint}>• "Utility-funded programs have an 85%+ compliance rate"</Text>
        <Text style={styles.bulletPoint}>• "Stable funding supports required monitoring, reporting, and BMP implementation"</Text>

        <Text style={styles.sectionTitle}>Key Talking Points for the Public</Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Fairness & Equity:</Text>
        </Text>
        <Text style={styles.bulletPoint}>• "You pay based on your property's actual impact, not property value"</Text>
        <Text style={styles.bulletPoint}>• "This is fair: properties that generate more stormwater runoff should pay more"</Text>
        <Text style={styles.bulletPoint}>• "No cross-subsidization—high-impact properties don't burden low-impact properties"</Text>

        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Transparency & Accountability:</Text>
        </Text>
        <Text style={styles.bulletPoint}>• "Your fee goes into a dedicated fund that can only be used for stormwater management"</Text>
        <Text style={styles.bulletPoint}>• "Regular financial reporting shows exactly how your fees are spent"</Text>
        <Text style={styles.bulletPoint}>• "You can see the results: better drainage, cleaner waterways, and reduced flooding"</Text>

        <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Q: What is a stormwater utility fee?</Text>
        </Text>
        <Text style={styles.paragraph}>
          A: A stormwater utility fee is a dedicated charge based on the amount of impervious surface on a property. It provides dedicated funding for stormwater management programs, ensuring that properties generating more stormwater runoff pay proportionally more.
        </Text>

        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Q: How much will I pay?</Text>
        </Text>
        <Text style={styles.paragraph}>
          A: Most residential properties pay $3-8 per month. Commercial and industrial properties pay based on their actual impervious area. Fees are typically less than what property owners currently contribute through general taxes.
        </Text>

        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Q: Why should I pay more when I already pay property taxes?</Text>
        </Text>
        <Text style={styles.paragraph}>
          A: Property taxes fund many services but don't fairly allocate stormwater costs. A utility fee ensures that properties generating more stormwater (like those with large parking lots) pay their fair share, rather than everyone paying equally regardless of impact.
        </Text>

        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Q: How do I know the money will be used properly?</Text>
        </Text>
        <Text style={styles.paragraph}>
          A: Utility fees go into a dedicated fund that can only be used for stormwater management. Regular financial reporting shows exactly how funds are spent, with public oversight and transparency requirements.
        </Text>

        <Text style={styles.sectionTitle}>Key Statistics</Text>
        <Text style={styles.bulletPoint}>• 2,000+ municipalities have implemented stormwater utility fees</Text>
        <Text style={styles.bulletPoint}>• $2+ billion generated annually nationwide</Text>
        <Text style={styles.bulletPoint}>• 85%+ compliance rate with MS4 requirements for utility-funded programs</Text>
        <Text style={styles.bulletPoint}>• 2-5x greater revenue than general fund allocations</Text>

        <Text style={styles.footer}>
          Stormwater Utility Fee Calculator - Advocacy Resources
        </Text>
      </Page>
    </Document>
  )
}

// Export functions to generate PDFs
export async function downloadForAdministratorsPDF() {
  try {
    const doc = <ForAdministratorsPDF />
    const blob = await pdf(doc).toBlob()
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'stormwater-utility-fee-for-administrators.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  } catch (error) {
    console.error('Error generating PDF:', error)
    alert('Failed to generate PDF. Please try again.')
  }
}

export async function downloadForThePublicPDF() {
  try {
    const doc = <ForThePublicPDF />
    const blob = await pdf(doc).toBlob()
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'stormwater-utility-fee-for-the-public.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  } catch (error) {
    console.error('Error generating PDF:', error)
    alert('Failed to generate PDF. Please try again.')
  }
}

export async function downloadFundingComparisonPDF() {
  try {
    const doc = <FundingComparisonPDF />
    const blob = await pdf(doc).toBlob()
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'stormwater-funding-model-comparison.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  } catch (error) {
    console.error('Error generating PDF:', error)
    alert('Failed to generate PDF. Please try again.')
  }
}

export async function downloadTalkingPointsFAQPDF() {
  try {
    const doc = <TalkingPointsFAQPDF />
    const blob = await pdf(doc).toBlob()
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'stormwater-talking-points-faq.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  } catch (error) {
    console.error('Error generating PDF:', error)
    alert('Failed to generate PDF. Please try again.')
  }
}
