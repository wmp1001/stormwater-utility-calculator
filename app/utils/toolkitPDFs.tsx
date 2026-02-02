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
  highlight: {
    backgroundColor: '#dbeafe',
    padding: 8,
    marginBottom: 10,
    borderRadius: 4,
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

// ========== FACT SHEETS & ONE-PAGERS ==========

const WhatIsStormwaterUtilityFeePDF = () => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>What is a Stormwater Utility Fee?</Text>
        <Text style={styles.paragraph}>One-Pager | {currentDate}</Text>
        
        <View style={styles.highlight}>
          <Text style={styles.paragraph}>
            A stormwater utility fee is a dedicated charge based on the amount of impervious surface (roofs, driveways, parking lots) on a property. It provides dedicated funding for stormwater management programs.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>How It Works</Text>
        <Text style={styles.bulletPoint}>• Fees are based on impervious surface area</Text>
        <Text style={styles.bulletPoint}>• More impervious surface = more stormwater runoff = higher fee</Text>
        <Text style={styles.bulletPoint}>• Direct connection between property impact and payment</Text>
        <Text style={styles.bulletPoint}>• Fair and equitable: you pay based on your actual contribution</Text>

        <Text style={styles.sectionTitle}>Key Benefits</Text>
        <Text style={styles.bulletPoint}>✅ Fair: Pay based on actual impact, not property value</Text>
        <Text style={styles.bulletPoint}>✅ Transparent: Clear fee structure and reporting</Text>
        <Text style={styles.bulletPoint}>✅ Sustainable: Dedicated funding that can't be diverted</Text>
        <Text style={styles.bulletPoint}>✅ Effective: Ensures adequate resources for compliance</Text>

        <Text style={styles.sectionTitle}>Typical Fees</Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Residential:</Text> $3-8 per month ($36-96 annually)
        </Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Commercial:</Text> Based on impervious area, typically $0.002-0.005 per sq ft/month
        </Text>

        <Text style={styles.footer}>
          Stormwater Utility Fee Calculator - Fact Sheet
        </Text>
      </Page>
    </Document>
  )
}

const BenefitsOfUtilityFeesPDF = () => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>Benefits of Stormwater Utility Fees</Text>
        <Text style={styles.paragraph}>Fact Sheet | {currentDate}</Text>
        
        <Text style={styles.sectionTitle}>For Property Owners</Text>
        <Text style={styles.bulletPoint}>• Fair cost distribution based on actual impact</Text>
        <Text style={styles.bulletPoint}>• Transparent fee structure and reporting</Text>
        <Text style={styles.bulletPoint}>• Predictable costs for budgeting</Text>
        <Text style={styles.bulletPoint}>• Credits available for on-site management</Text>
        <Text style={styles.bulletPoint}>• Better infrastructure and reduced flooding</Text>

        <Text style={styles.sectionTitle}>For Municipalities</Text>
        <Text style={styles.bulletPoint}>• Dedicated revenue stream (can't be diverted)</Text>
        <Text style={styles.bulletPoint}>• Stable, predictable funding</Text>
        <Text style={styles.bulletPoint}>• Enables long-term capital planning</Text>
        <Text style={styles.bulletPoint}>• Better regulatory compliance</Text>
        <Text style={styles.bulletPoint}>• Professional program management</Text>

        <Text style={styles.sectionTitle}>For the Environment</Text>
        <Text style={styles.bulletPoint}>• Improved water quality</Text>
        <Text style={styles.bulletPoint}>• Reduced pollution in waterways</Text>
        <Text style={styles.bulletPoint}>• Better flood control</Text>
        <Text style={styles.bulletPoint}>• Protection of natural resources</Text>
        <Text style={styles.bulletPoint}>• Compliance with environmental regulations</Text>

        <Text style={styles.sectionTitle}>Key Statistics</Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>2,000+</Text> municipalities use utility fees nationwide
        </Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>85%+</Text> compliance rate with MS4 requirements
        </Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>2-5x</Text> greater revenue than general fund allocations
        </Text>

        <Text style={styles.footer}>
          Stormwater Utility Fee Calculator - Fact Sheet
        </Text>
      </Page>
    </Document>
  )
}

const HowFeesAreCalculatedPDF = () => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>How Stormwater Fees Are Calculated</Text>
        <Text style={styles.paragraph}>Fact Sheet | {currentDate}</Text>
        
        <Text style={styles.sectionTitle}>Calculation Methods</Text>
        
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>1. ERU (Equivalent Residential Unit) Method</Text>
        </Text>
        <Text style={styles.bulletPoint}>• Based on impervious surface area</Text>
        <Text style={styles.bulletPoint}>• Standard ERU = average residential impervious area</Text>
        <Text style={styles.bulletPoint}>• Commercial properties pay based on ERUs</Text>
        <Text style={styles.bulletPoint}>• Example: 2,500 sq ft impervious = 1 ERU</Text>

        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>2. Flat Fee Method</Text>
        </Text>
        <Text style={styles.bulletPoint}>• Fixed fee by property type</Text>
        <Text style={styles.bulletPoint}>• Residential: Standard rate</Text>
        <Text style={styles.bulletPoint}>• Commercial/Industrial: Higher rates</Text>
        <Text style={styles.bulletPoint}>• Simple and easy to understand</Text>

        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>3. Tiered Method</Text>
        </Text>
        <Text style={styles.bulletPoint}>• Tiered pricing based on impervious area thresholds</Text>
        <Text style={styles.bulletPoint}>• Lower rates for smaller properties</Text>
        <Text style={styles.bulletPoint}>• Higher rates for larger properties</Text>
        <Text style={styles.bulletPoint}>• Progressive fee structure</Text>

        <Text style={styles.sectionTitle}>Example Calculation</Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Residential Property:</Text>
        </Text>
        <Text style={styles.bulletPoint}>• Impervious area: 2,500 sq ft</Text>
        <Text style={styles.bulletPoint}>• Rate: $0.002 per sq ft per month</Text>
        <Text style={styles.bulletPoint}>• Monthly fee: 2,500 × $0.002 = $5.00</Text>
        <Text style={styles.bulletPoint}>• Annual fee: $60.00</Text>

        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Commercial Property:</Text>
        </Text>
        <Text style={styles.bulletPoint}>• Impervious area: 50,000 sq ft</Text>
        <Text style={styles.bulletPoint}>• Rate: $0.003 per sq ft per month</Text>
        <Text style={styles.bulletPoint}>• Monthly fee: 50,000 × $0.003 = $150.00</Text>
        <Text style={styles.bulletPoint}>• Annual fee: $1,800.00</Text>

        <Text style={styles.sectionTitle}>Credits & Reductions</Text>
        <Text style={styles.bulletPoint}>• On-site stormwater management (rain gardens, detention ponds)</Text>
        <Text style={styles.bulletPoint}>• Green infrastructure (permeable pavement, green roofs)</Text>
        <Text style={styles.bulletPoint}>• Low-impact development practices</Text>
        <Text style={styles.bulletPoint}>• Participation in stormwater programs</Text>

        <Text style={styles.footer}>
          Stormwater Utility Fee Calculator - Fact Sheet
        </Text>
      </Page>
    </Document>
  )
}

// ========== PRESENTATIONS & TEMPLATES ==========

const CouncilPresentationTemplatePDF = () => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>Council Presentation Template</Text>
        <Text style={styles.paragraph}>Presentation Guide | {currentDate}</Text>
        
        <Text style={styles.sectionTitle}>Slide 1: Title Slide</Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Title:</Text> Implementing a Stormwater Utility Fee
        </Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Subtitle:</Text> A Sustainable and Equitable Funding Model
        </Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Presenter:</Text> [Your Name/Department]
        </Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Date:</Text> [Date]
        </Text>

        <Text style={styles.sectionTitle}>Slide 2: Current Situation</Text>
        <Text style={styles.bulletPoint}>• Current funding: General fund allocation</Text>
        <Text style={styles.bulletPoint}>• Challenges: Inadequate, unpredictable funding</Text>
        <Text style={styles.bulletPoint}>• Impact: Deferred maintenance, compliance risks</Text>
        <Text style={styles.bulletPoint}>• Need: Sustainable, dedicated funding source</Text>

        <Text style={styles.sectionTitle}>Slide 3: Why Utility Fees?</Text>
        <Text style={styles.bulletPoint}>• Fair: Pay based on actual impact</Text>
        <Text style={styles.bulletPoint}>• Sustainable: Dedicated revenue stream</Text>
        <Text style={styles.bulletPoint}>• Transparent: Clear fee structure</Text>
        <Text style={styles.bulletPoint}>• Effective: Ensures compliance</Text>

        <Text style={styles.sectionTitle}>Slide 4: Financial Benefits</Text>
        <Text style={styles.bulletPoint}>• Dedicated revenue (can't be diverted)</Text>
        <Text style={styles.bulletPoint}>• Predictable funding for planning</Text>
        <Text style={styles.bulletPoint}>• Enables bond financing</Text>
        <Text style={styles.bulletPoint}>• 2-5x greater revenue than general fund</Text>

        <Text style={styles.sectionTitle}>Slide 5: Regulatory Compliance</Text>
        <Text style={styles.bulletPoint}>• MS4 permit requirements</Text>
        <Text style={styles.bulletPoint}>• 85%+ compliance rate with utility fees</Text>
        <Text style={styles.bulletPoint}>• Adequate resources for required programs</Text>
        <Text style={styles.bulletPoint}>• Reduces legal risk</Text>

        <Text style={styles.sectionTitle}>Slide 6: Implementation Plan</Text>
        <Text style={styles.bulletPoint}>• Phase 1: Feasibility study (6-12 months)</Text>
        <Text style={styles.bulletPoint}>• Phase 2: Public engagement (3-6 months)</Text>
        <Text style={styles.bulletPoint}>• Phase 3: Ordinance development (3-6 months)</Text>
        <Text style={styles.bulletPoint}>• Phase 4: System setup and launch</Text>

        <Text style={styles.sectionTitle}>Slide 7: Next Steps</Text>
        <Text style={styles.bulletPoint}>• Approve feasibility study</Text>
        <Text style={styles.bulletPoint}>• Allocate resources for implementation</Text>
        <Text style={styles.bulletPoint}>• Establish stakeholder committee</Text>
        <Text style={styles.bulletPoint}>• Begin public engagement process</Text>

        <Text style={styles.footer}>
          Stormwater Utility Fee Calculator - Presentation Template
        </Text>
      </Page>
    </Document>
  )
}

const PublicMeetingTemplatePDF = () => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>Public Meeting Presentation Template</Text>
        <Text style={styles.paragraph}>Presentation Guide | {currentDate}</Text>
        
        <Text style={styles.sectionTitle}>Opening (2 minutes)</Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Welcome:</Text> Thank you for attending. We're here to discuss a proposed stormwater utility fee and answer your questions.
        </Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Purpose:</Text> Explain why we need dedicated funding for stormwater management and how a utility fee works.
        </Text>

        <Text style={styles.sectionTitle}>The Problem (5 minutes)</Text>
        <Text style={styles.bulletPoint}>• Current funding is inadequate and unpredictable</Text>
        <Text style={styles.bulletPoint}>• Stormwater infrastructure needs maintenance</Text>
        <Text style={styles.bulletPoint}>• Regulatory requirements must be met</Text>
        <Text style={styles.bulletPoint}>• General fund competes with other priorities</Text>

        <Text style={styles.sectionTitle}>The Solution (10 minutes)</Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>What is a utility fee?</Text>
        </Text>
        <Text style={styles.bulletPoint}>• Based on impervious surface area</Text>
        <Text style={styles.bulletPoint}>• Fair: You pay based on your impact</Text>
        <Text style={styles.bulletPoint}>• Transparent: Clear fee structure</Text>
        <Text style={styles.bulletPoint}>• Dedicated: Funds can only be used for stormwater</Text>

        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>How much will I pay?</Text>
        </Text>
        <Text style={styles.bulletPoint}>• Residential: $3-8 per month</Text>
        <Text style={styles.bulletPoint}>• Commercial: Based on impervious area</Text>
        <Text style={styles.bulletPoint}>• Credits available for on-site management</Text>

        <Text style={styles.sectionTitle}>Benefits (5 minutes)</Text>
        <Text style={styles.bulletPoint}>• Better drainage and reduced flooding</Text>
        <Text style={styles.bulletPoint}>• Cleaner waterways</Text>
        <Text style={styles.bulletPoint}>• Improved water quality</Text>
        <Text style={styles.bulletPoint}>• Better maintained infrastructure</Text>

        <Text style={styles.sectionTitle}>Q&A Session (20 minutes)</Text>
        <Text style={styles.paragraph}>
          Be prepared to answer questions about:
        </Text>
        <Text style={styles.bulletPoint}>• Fee calculation methods</Text>
        <Text style={styles.bulletPoint}>• Credits and exemptions</Text>
        <Text style={styles.bulletPoint}>• Implementation timeline</Text>
        <Text style={styles.bulletPoint}>• How funds will be used</Text>

        <Text style={styles.footer}>
          Stormwater Utility Fee Calculator - Presentation Template
        </Text>
      </Page>
    </Document>
  )
}

// ========== CASE STUDIES ==========

const PortlandCaseStudyPDF = () => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>Case Study: Portland, Oregon</Text>
        <Text style={styles.paragraph}>Success Story | {currentDate}</Text>
        
        <Text style={styles.sectionTitle}>Overview</Text>
        <Text style={styles.paragraph}>
          Portland implemented a stormwater utility fee in 1991 to fund comprehensive stormwater management and green infrastructure programs. The program has become a national model for sustainable stormwater management.
        </Text>

        <Text style={styles.sectionTitle}>Implementation</Text>
        <Text style={styles.bulletPoint}>• <Text style={{ fontWeight: 'bold' }}>Year Started:</Text> 1991</Text>
        <Text style={styles.bulletPoint}>• <Text style={{ fontWeight: 'bold' }}>Fee Structure:</Text> Based on impervious surface area</Text>
        <Text style={styles.bulletPoint}>• <Text style={{ fontWeight: 'bold' }}>Residential Rate:</Text> ~$12-15 per month</Text>
        <Text style={styles.bulletPoint}>• <Text style={{ fontWeight: 'bold' }}>Annual Revenue:</Text> ~$50 million</Text>

        <Text style={styles.sectionTitle}>Key Achievements</Text>
        <Text style={styles.bulletPoint}>• Comprehensive green infrastructure program</Text>
        <Text style={styles.bulletPoint}>• Significant water quality improvements</Text>
        <Text style={styles.bulletPoint}>• Reduced combined sewer overflows by 80%</Text>
        <Text style={styles.bulletPoint}>• Created thousands of green infrastructure projects</Text>
        <Text style={styles.bulletPoint}>• Strong public support and participation</Text>

        <Text style={styles.sectionTitle}>Lessons Learned</Text>
        <Text style={styles.bulletPoint}>• Early public engagement is critical</Text>
        <Text style={styles.bulletPoint}>• Green infrastructure provides multiple benefits</Text>
        <Text style={styles.bulletPoint}>• Transparent reporting builds trust</Text>
        <Text style={styles.bulletPoint}>• Credits encourage on-site management</Text>
        <Text style={styles.bulletPoint}>• Long-term planning enables major projects</Text>

        <Text style={styles.sectionTitle}>Results</Text>
        <Text style={styles.paragraph}>
          Portland's stormwater utility has enabled the city to:
        </Text>
        <Text style={styles.bulletPoint}>• Meet all regulatory requirements</Text>
        <Text style={styles.bulletPoint}>• Improve water quality significantly</Text>
        <Text style={styles.bulletPoint}>• Reduce flooding in neighborhoods</Text>
        <Text style={styles.bulletPoint}>• Create a more sustainable city</Text>
        <Text style={styles.bulletPoint}>• Serve as a model for other cities</Text>

        <Text style={styles.footer}>
          Stormwater Utility Fee Calculator - Case Study
        </Text>
      </Page>
    </Document>
  )
}

const PhiladelphiaCaseStudyPDF = () => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>Case Study: Philadelphia, Pennsylvania</Text>
        <Text style={styles.paragraph}>Success Story | {currentDate}</Text>
        
        <Text style={styles.sectionTitle}>Overview</Text>
        <Text style={styles.paragraph}>
          Philadelphia's Green City, Clean Waters program, funded through stormwater utility fees, is one of the largest green infrastructure programs in the United States, transforming the city's approach to stormwater management.
        </Text>

        <Text style={styles.sectionTitle}>Implementation</Text>
        <Text style={styles.bulletPoint}>• <Text style={{ fontWeight: 'bold' }}>Year Started:</Text> 2011</Text>
        <Text style={styles.bulletPoint}>• <Text style={{ fontWeight: 'bold' }}>Fee Structure:</Text> Based on impervious area with credits</Text>
        <Text style={styles.bulletPoint}>• <Text style={{ fontWeight: 'bold' }}>Residential Rate:</Text> ~$8-12 per month</Text>
        <Text style={styles.bulletPoint}>• <Text style={{ fontWeight: 'bold' }}>Annual Revenue:</Text> ~$100 million</Text>

        <Text style={styles.sectionTitle}>Key Achievements</Text>
        <Text style={styles.bulletPoint}>• 25-year green infrastructure plan</Text>
        <Text style={styles.bulletPoint}>• Thousands of green infrastructure installations</Text>
        <Text style={styles.bulletPoint}>• Significant CSO reduction</Text>
        <Text style={styles.bulletPoint}>• Job creation and economic development</Text>
        <Text style={styles.bulletPoint}>• Improved neighborhood aesthetics</Text>

        <Text style={styles.sectionTitle}>Innovative Features</Text>
        <Text style={styles.bulletPoint}>• Comprehensive credit system</Text>
        <Text style={styles.bulletPoint}>• Public-private partnerships</Text>
        <Text style={styles.bulletPoint}>• Community engagement programs</Text>
        <Text style={styles.bulletPoint}>• Integration with city planning</Text>
        <Text style={styles.bulletPoint}>• Long-term financial sustainability</Text>

        <Text style={styles.sectionTitle}>Lessons Learned</Text>
        <Text style={styles.bulletPoint}>• Large-scale programs require long-term commitment</Text>
        <Text style={styles.bulletPoint}>• Credits drive private investment</Text>
        <Text style={styles.bulletPoint}>• Community involvement is essential</Text>
        <Text style={styles.bulletPoint}>• Multiple benefits increase support</Text>
        <Text style={styles.bulletPoint}>• Transparent reporting maintains trust</Text>

        <Text style={styles.footer}>
          Stormwater Utility Fee Calculator - Case Study
        </Text>
      </Page>
    </Document>
  )
}

const CharlotteCaseStudyPDF = () => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>Case Study: Charlotte, North Carolina</Text>
        <Text style={styles.paragraph}>Success Story | {currentDate}</Text>
        
        <Text style={styles.sectionTitle}>Overview</Text>
        <Text style={styles.paragraph}>
          Charlotte's stormwater utility fee program, established in 2007, has enabled proactive infrastructure maintenance, improved compliance, and better flood control throughout the city.
        </Text>

        <Text style={styles.sectionTitle}>Implementation</Text>
        <Text style={styles.bulletPoint}>• <Text style={{ fontWeight: 'bold' }}>Year Started:</Text> 2007</Text>
        <Text style={styles.bulletPoint}>• <Text style={{ fontWeight: 'bold' }}>Fee Structure:</Text> ERU-based system</Text>
        <Text style={styles.bulletPoint}>• <Text style={{ fontWeight: 'bold' }}>Residential Rate:</Text> ~$6-10 per month</Text>
        <Text style={styles.bulletPoint}>• <Text style={{ fontWeight: 'bold' }}>Annual Revenue:</Text> ~$30 million</Text>

        <Text style={styles.sectionTitle}>Key Achievements</Text>
        <Text style={styles.bulletPoint}>• Proactive infrastructure maintenance</Text>
        <Text style={styles.bulletPoint}>• Excellent MS4 compliance record</Text>
        <Text style={styles.bulletPoint}>• Reduced flooding incidents</Text>
        <Text style={styles.bulletPoint}>• Improved water quality</Text>
        <Text style={styles.bulletPoint}>• Strong public support</Text>

        <Text style={styles.sectionTitle}>Program Features</Text>
        <Text style={styles.bulletPoint}>• Regular maintenance schedules</Text>
        <Text style={styles.bulletPoint}>• Capital improvement planning</Text>
        <Text style={styles.bulletPoint}>• Public education programs</Text>
        <Text style={styles.bulletPoint}>• Transparent financial reporting</Text>
        <Text style={styles.bulletPoint}>• Performance metrics tracking</Text>

        <Text style={styles.sectionTitle}>Lessons Learned</Text>
        <Text style={styles.bulletPoint}>• Proactive maintenance reduces long-term costs</Text>
        <Text style={styles.bulletPoint}>• Dedicated funding enables planning</Text>
        <Text style={styles.bulletPoint}>• Public education increases support</Text>
        <Text style={styles.bulletPoint}>• Transparency builds trust</Text>
        <Text style={styles.bulletPoint}>• Regular reporting demonstrates value</Text>

        <Text style={styles.sectionTitle}>Results</Text>
        <Text style={styles.paragraph}>
          Charlotte's program has resulted in:
        </Text>
        <Text style={styles.bulletPoint}>• 100% MS4 permit compliance</Text>
        <Text style={styles.bulletPoint}>• Reduced emergency repairs</Text>
        <Text style={styles.bulletPoint}>• Better flood control</Text>
        <Text style={styles.bulletPoint}>• Improved water quality</Text>
        <Text style={styles.bulletPoint}>• High public satisfaction</Text>

        <Text style={styles.footer}>
          Stormwater Utility Fee Calculator - Case Study
        </Text>
      </Page>
    </Document>
  )
}

// ========== LEGAL & REGULATORY RESOURCES ==========

const SampleOrdinanceTemplatePDF = () => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>Sample Stormwater Utility Ordinance</Text>
        <Text style={styles.paragraph}>Legal Template | {currentDate}</Text>
        
        <Text style={styles.sectionTitle}>ORDINANCE NO. [NUMBER]</Text>
        <Text style={styles.paragraph}>
          AN ORDINANCE ESTABLISHING A STORMWATER UTILITY FEE FOR THE CITY OF [MUNICIPALITY NAME]
        </Text>

        <Text style={styles.sectionTitle}>Section 1. Purpose and Intent</Text>
        <Text style={styles.paragraph}>
          The purpose of this ordinance is to establish a stormwater utility fee to provide dedicated funding for stormwater management programs, including but not limited to:
        </Text>
        <Text style={styles.bulletPoint}>• Storm drain maintenance and repair</Text>
        <Text style={styles.bulletPoint}>• Flood control infrastructure</Text>
        <Text style={styles.bulletPoint}>• Water quality monitoring and treatment</Text>
        <Text style={styles.bulletPoint}>• Regulatory compliance (MS4 permits)</Text>
        <Text style={styles.bulletPoint}>• Public education and outreach</Text>

        <Text style={styles.sectionTitle}>Section 2. Definitions</Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Impervious Surface:</Text> Any surface that prevents or significantly impedes the infiltration of stormwater into the soil, including but not limited to roofs, driveways, parking lots, sidewalks, and patios.
        </Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Equivalent Residential Unit (ERU):</Text> The average impervious surface area of a single-family residential property, as determined by the City.
        </Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Stormwater Utility Fee:</Text> A fee charged to property owners based on the amount of impervious surface on their property.
        </Text>

        <Text style={styles.sectionTitle}>Section 3. Fee Structure</Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Residential Properties:</Text> All single-family residential properties shall be charged a standard fee of [AMOUNT] per month, equivalent to one ERU.
        </Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Non-Residential Properties:</Text> All non-residential properties shall be charged based on the number of ERUs, calculated by dividing the total impervious surface area by the standard ERU size.
        </Text>

        <Text style={styles.sectionTitle}>Section 4. Credits and Exemptions</Text>
        <Text style={styles.paragraph}>
          Property owners may be eligible for credits or exemptions as established by City policy, including:
        </Text>
        <Text style={styles.bulletPoint}>• On-site stormwater management systems</Text>
        <Text style={styles.bulletPoint}>• Green infrastructure installations</Text>
        <Text style={styles.bulletPoint}>• Low-impact development practices</Text>

        <Text style={styles.sectionTitle}>Section 5. Billing and Collection</Text>
        <Text style={styles.paragraph}>
          Stormwater utility fees shall be billed [MONTHLY/QUARTERLY/ANNUALLY] and collected in the same manner as other utility fees. Non-payment may result in liens on the property.
        </Text>

        <Text style={styles.sectionTitle}>Section 6. Dedicated Fund</Text>
        <Text style={styles.paragraph}>
          All revenue from stormwater utility fees shall be deposited into a dedicated Stormwater Management Fund, which shall be used exclusively for stormwater management purposes as defined in Section 1.
        </Text>

        <Text style={styles.sectionTitle}>Section 7. Effective Date</Text>
        <Text style={styles.paragraph}>
          This ordinance shall take effect on [DATE], and fees shall begin to be collected on [DATE].
        </Text>

        <Text style={styles.footer}>
          Stormwater Utility Fee Calculator - Legal Template | NOTE: This is a sample template. Consult with legal counsel before adoption.
        </Text>
      </Page>
    </Document>
  )
}

const RegulatoryComplianceChecklistPDF = () => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>Regulatory Compliance Checklist</Text>
        <Text style={styles.paragraph}>Compliance Guide | {currentDate}</Text>
        
        <Text style={styles.sectionTitle}>MS4 Permit Requirements</Text>
        <Text style={styles.bulletPoint}>☐ Public Education and Outreach</Text>
        <Text style={styles.bulletPoint}>☐ Public Participation and Involvement</Text>
        <Text style={styles.bulletPoint}>☐ Illicit Discharge Detection and Elimination</Text>
        <Text style={styles.bulletPoint}>☐ Construction Site Stormwater Runoff Control</Text>
        <Text style={styles.bulletPoint}>☐ Post-Construction Stormwater Management</Text>
        <Text style={styles.bulletPoint}>☐ Pollution Prevention/Good Housekeeping</Text>

        <Text style={styles.sectionTitle}>NPDES Requirements</Text>
        <Text style={styles.bulletPoint}>☐ Permit application submitted</Text>
        <Text style={styles.bulletPoint}>☐ Monitoring plan in place</Text>
        <Text style={styles.bulletPoint}>☐ Reporting requirements met</Text>
        <Text style={styles.bulletPoint}>☐ Best Management Practices (BMPs) implemented</Text>
        <Text style={styles.bulletPoint}>☐ Annual reports submitted</Text>

        <Text style={styles.sectionTitle}>Legal Framework</Text>
        <Text style={styles.bulletPoint}>☐ State authority for utility fees verified</Text>
        <Text style={styles.bulletPoint}>☐ Local ordinance adopted</Text>
        <Text style={styles.bulletPoint}>☐ Fee structure legally defensible</Text>
        <Text style={styles.bulletPoint}>☐ Collection policies established</Text>
        <Text style={styles.bulletPoint}>☐ Appeals process defined</Text>

        <Text style={styles.sectionTitle}>Financial Management</Text>
        <Text style={styles.bulletPoint}>☐ Dedicated fund established</Text>
        <Text style={styles.bulletPoint}>☐ Accounting system in place</Text>
        <Text style={styles.bulletPoint}>☐ Financial reporting procedures</Text>
        <Text style={styles.bulletPoint}>☐ Annual budget process</Text>
        <Text style={styles.bulletPoint}>☐ Rate review schedule</Text>

        <Text style={styles.sectionTitle}>Program Management</Text>
        <Text style={styles.bulletPoint}>☐ Staff assigned and trained</Text>
        <Text style={styles.bulletPoint}>☐ Program goals defined</Text>
        <Text style={styles.bulletPoint}>☐ Performance metrics established</Text>
        <Text style={styles.bulletPoint}>☐ Maintenance schedules created</Text>
        <Text style={styles.bulletPoint}>☐ Capital improvement plan</Text>

        <Text style={styles.footer}>
          Stormwater Utility Fee Calculator - Compliance Checklist
        </Text>
      </Page>
    </Document>
  )
}

// ========== COMMUNICATION TEMPLATES ==========

const PressReleaseTemplatePDF = () => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>Press Release Template</Text>
        <Text style={styles.paragraph}>Communication Template | {currentDate}</Text>
        
        <Text style={styles.sectionTitle}>FOR IMMEDIATE RELEASE</Text>
        
        <Text style={styles.sectionTitle}>Contact Information</Text>
        <Text style={styles.paragraph}>
          [Your Name]
        </Text>
        <Text style={styles.paragraph}>
          [Your Title]
        </Text>
        <Text style={styles.paragraph}>
          [Phone Number]
        </Text>
        <Text style={styles.paragraph}>
          [Email Address]
        </Text>

        <Text style={styles.sectionTitle}>Headline</Text>
        <Text style={styles.paragraph}>
          [MUNICIPALITY NAME] Proposes Stormwater Utility Fee to Improve Infrastructure and Water Quality
        </Text>

        <Text style={styles.sectionTitle}>Body</Text>
        <Text style={styles.paragraph}>
          [CITY, STATE] - [DATE] - The [Municipality Name] is proposing the implementation of a stormwater utility fee to provide dedicated, sustainable funding for stormwater management programs that protect water quality and reduce flooding.
        </Text>

        <Text style={styles.paragraph}>
          "A stormwater utility fee is the fairest and most sustainable way to fund stormwater management," said [Official Name], [Title]. "This dedicated funding will ensure we can maintain our infrastructure, meet regulatory requirements, and protect our waterways for future generations."
        </Text>

        <Text style={styles.paragraph}>
          The proposed fee structure is based on the amount of impervious surface (roofs, driveways, parking lots) on each property, ensuring that properties generating more stormwater runoff pay proportionally more. Most residential properties would pay approximately $[AMOUNT] per month.
        </Text>

        <Text style={styles.paragraph}>
          Key benefits of the stormwater utility fee include:
        </Text>
        <Text style={styles.bulletPoint}>• Fair cost distribution based on actual impact</Text>
        <Text style={styles.bulletPoint}>• Dedicated funding that can't be diverted to other uses</Text>
        <Text style={styles.bulletPoint}>• Better infrastructure maintenance and flood control</Text>
        <Text style={styles.bulletPoint}>• Improved water quality and environmental protection</Text>
        <Text style={styles.bulletPoint}>• Compliance with environmental regulations</Text>

        <Text style={styles.paragraph}>
          Public meetings will be held on [DATES] to provide information and gather input. For more information, visit [WEBSITE] or contact [CONTACT INFORMATION].
        </Text>

        <Text style={styles.sectionTitle}>###</Text>

        <Text style={styles.footer}>
          Stormwater Utility Fee Calculator - Communication Template
        </Text>
      </Page>
    </Document>
  )
}

const PublicNoticeTemplatePDF = () => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>Public Notice Template</Text>
        <Text style={styles.paragraph}>Communication Template | {currentDate}</Text>
        
        <Text style={styles.sectionTitle}>PUBLIC NOTICE</Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>NOTICE OF PUBLIC HEARING</Text>
        </Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>PROPOSED STORMWATER UTILITY FEE</Text>
        </Text>

        <Text style={styles.sectionTitle}>Notice</Text>
        <Text style={styles.paragraph}>
          The [Municipality Name] will hold a public hearing on [DATE] at [TIME] at [LOCATION] to consider the adoption of a stormwater utility fee ordinance.
        </Text>

        <Text style={styles.paragraph}>
          The proposed ordinance would establish a stormwater utility fee to provide dedicated funding for stormwater management programs, including infrastructure maintenance, flood control, water quality protection, and regulatory compliance.
        </Text>

        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Proposed Fee Structure:</Text>
        </Text>
        <Text style={styles.bulletPoint}>• Residential properties: $[AMOUNT] per month</Text>
        <Text style={styles.bulletPoint}>• Commercial/Industrial properties: Based on impervious surface area</Text>
        <Text style={styles.bulletPoint}>• Credits available for on-site stormwater management</Text>

        <Text style={styles.paragraph}>
          All interested persons are invited to attend and provide comments. Written comments may be submitted to [ADDRESS] or [EMAIL] by [DATE].
        </Text>

        <Text style={styles.paragraph}>
          Copies of the proposed ordinance and related materials are available for review at [LOCATION] during regular business hours or online at [WEBSITE].
        </Text>

        <Text style={styles.paragraph}>
          For questions or additional information, please contact [NAME] at [PHONE] or [EMAIL].
        </Text>

        <Text style={styles.paragraph}>
          [Municipality Name]
        </Text>
        <Text style={styles.paragraph}>
          [Date]
        </Text>

        <Text style={styles.footer}>
          Stormwater Utility Fee Calculator - Communication Template
        </Text>
      </Page>
    </Document>
  )
}

const StakeholderEmailTemplatePDF = () => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>Stakeholder Email Template</Text>
        <Text style={styles.paragraph}>Communication Template | {currentDate}</Text>
        
        <Text style={styles.sectionTitle}>Subject Line Options</Text>
        <Text style={styles.bulletPoint}>• Proposed Stormwater Utility Fee - Public Input Requested</Text>
        <Text style={styles.bulletPoint}>• Invitation: Stormwater Utility Fee Public Meeting</Text>
        <Text style={styles.bulletPoint}>• Important: Stormwater Funding Proposal</Text>

        <Text style={styles.sectionTitle}>Email Template</Text>
        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Dear [STAKEHOLDER NAME],</Text>
        </Text>

        <Text style={styles.paragraph}>
          I am writing to inform you about a proposed stormwater utility fee that [Municipality Name] is considering to provide dedicated, sustainable funding for our stormwater management programs.
        </Text>

        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Why a Stormwater Utility Fee?</Text>
        </Text>
        <Text style={styles.paragraph}>
          Current funding from general taxes is inadequate and unpredictable, making it difficult to maintain infrastructure, meet regulatory requirements, and protect water quality. A stormwater utility fee would provide:
        </Text>
        <Text style={styles.bulletPoint}>• Fair cost distribution based on actual property impact</Text>
        <Text style={styles.bulletPoint}>• Dedicated funding that can't be diverted to other uses</Text>
        <Text style={styles.bulletPoint}>• Stable, predictable revenue for long-term planning</Text>
        <Text style={styles.bulletPoint}>• Better infrastructure maintenance and flood control</Text>

        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>How It Works</Text>
        </Text>
        <Text style={styles.paragraph}>
          Fees would be based on the amount of impervious surface (roofs, driveways, parking lots) on each property. Most residential properties would pay approximately $[AMOUNT] per month. Commercial and industrial properties would pay based on their actual impervious area.
        </Text>

        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Public Input</Text>
        </Text>
        <Text style={styles.paragraph}>
          We value your input and invite you to attend a public meeting on [DATE] at [TIME] at [LOCATION]. We will provide detailed information and answer questions.
        </Text>

        <Text style={styles.paragraph}>
          For more information, please visit [WEBSITE] or contact me at [PHONE] or [EMAIL].
        </Text>

        <Text style={styles.paragraph}>
          Thank you for your consideration.
        </Text>

        <Text style={styles.paragraph}>
          <Text style={{ fontWeight: 'bold' }}>Sincerely,</Text>
        </Text>
        <Text style={styles.paragraph}>
          [Your Name]
        </Text>
        <Text style={styles.paragraph}>
          [Your Title]
        </Text>

        <Text style={styles.footer}>
          Stormwater Utility Fee Calculator - Communication Template
        </Text>
      </Page>
    </Document>
  )
}

// Export all download functions
export async function downloadWhatIsUtilityFeePDF() {
  try {
    const doc = <WhatIsStormwaterUtilityFeePDF />
    const blob = await pdf(doc).toBlob()
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'what-is-stormwater-utility-fee.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  } catch (error) {
    console.error('Error generating PDF:', error)
    alert('Failed to generate PDF. Please try again.')
  }
}

export async function downloadBenefitsPDF() {
  try {
    const doc = <BenefitsOfUtilityFeesPDF />
    const blob = await pdf(doc).toBlob()
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'benefits-of-stormwater-utility-fees.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  } catch (error) {
    console.error('Error generating PDF:', error)
    alert('Failed to generate PDF. Please try again.')
  }
}

export async function downloadHowFeesCalculatedPDF() {
  try {
    const doc = <HowFeesAreCalculatedPDF />
    const blob = await pdf(doc).toBlob()
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'how-fees-are-calculated.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  } catch (error) {
    console.error('Error generating PDF:', error)
    alert('Failed to generate PDF. Please try again.')
  }
}

export async function downloadCouncilPresentationPDF() {
  try {
    const doc = <CouncilPresentationTemplatePDF />
    const blob = await pdf(doc).toBlob()
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'council-presentation-template.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  } catch (error) {
    console.error('Error generating PDF:', error)
    alert('Failed to generate PDF. Please try again.')
  }
}

export async function downloadPublicMeetingPDF() {
  try {
    const doc = <PublicMeetingTemplatePDF />
    const blob = await pdf(doc).toBlob()
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'public-meeting-presentation-template.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  } catch (error) {
    console.error('Error generating PDF:', error)
    alert('Failed to generate PDF. Please try again.')
  }
}

export async function downloadPortlandCaseStudyPDF() {
  try {
    const doc = <PortlandCaseStudyPDF />
    const blob = await pdf(doc).toBlob()
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'case-study-portland-oregon.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  } catch (error) {
    console.error('Error generating PDF:', error)
    alert('Failed to generate PDF. Please try again.')
  }
}

export async function downloadPhiladelphiaCaseStudyPDF() {
  try {
    const doc = <PhiladelphiaCaseStudyPDF />
    const blob = await pdf(doc).toBlob()
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'case-study-philadelphia-pennsylvania.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  } catch (error) {
    console.error('Error generating PDF:', error)
    alert('Failed to generate PDF. Please try again.')
  }
}

export async function downloadCharlotteCaseStudyPDF() {
  try {
    const doc = <CharlotteCaseStudyPDF />
    const blob = await pdf(doc).toBlob()
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'case-study-charlotte-north-carolina.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  } catch (error) {
    console.error('Error generating PDF:', error)
    alert('Failed to generate PDF. Please try again.')
  }
}

export async function downloadSampleOrdinancePDF() {
  try {
    const doc = <SampleOrdinanceTemplatePDF />
    const blob = await pdf(doc).toBlob()
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'sample-stormwater-ordinance-template.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  } catch (error) {
    console.error('Error generating PDF:', error)
    alert('Failed to generate PDF. Please try again.')
  }
}

export async function downloadComplianceChecklistPDF() {
  try {
    const doc = <RegulatoryComplianceChecklistPDF />
    const blob = await pdf(doc).toBlob()
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'regulatory-compliance-checklist.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  } catch (error) {
    console.error('Error generating PDF:', error)
    alert('Failed to generate PDF. Please try again.')
  }
}

export async function downloadPressReleasePDF() {
  try {
    const doc = <PressReleaseTemplatePDF />
    const blob = await pdf(doc).toBlob()
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'press-release-template.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  } catch (error) {
    console.error('Error generating PDF:', error)
    alert('Failed to generate PDF. Please try again.')
  }
}

export async function downloadPublicNoticePDF() {
  try {
    const doc = <PublicNoticeTemplatePDF />
    const blob = await pdf(doc).toBlob()
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'public-notice-template.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  } catch (error) {
    console.error('Error generating PDF:', error)
    alert('Failed to generate PDF. Please try again.')
  }
}

export async function downloadStakeholderEmailPDF() {
  try {
    const doc = <StakeholderEmailTemplatePDF />
    const blob = await pdf(doc).toBlob()
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'stakeholder-email-template.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  } catch (error) {
    console.error('Error generating PDF:', error)
    alert('Failed to generate PDF. Please try again.')
  }
}
