'use client'

import Link from 'next/link'
import { useCallback } from 'react'

export default function OutreachToolkitPage() {
  // Lazy load PDF functions to avoid blocking page load
  const handleDownload = useCallback(async (pdfType: string) => {
    try {
      switch (pdfType) {
        case 'administrators':
          const { downloadForAdministratorsPDF } = await import('../utils/advocacyPDFs')
          await downloadForAdministratorsPDF()
          break
        case 'public':
          const { downloadForThePublicPDF } = await import('../utils/advocacyPDFs')
          await downloadForThePublicPDF()
          break
        case 'comparison':
          const { downloadFundingComparisonPDF } = await import('../utils/advocacyPDFs')
          await downloadFundingComparisonPDF()
          break
        case 'talking-points':
          const { downloadTalkingPointsFAQPDF } = await import('../utils/advocacyPDFs')
          await downloadTalkingPointsFAQPDF()
          break
        case 'what-is':
          const { downloadWhatIsUtilityFeePDF } = await import('../utils/toolkitPDFs')
          await downloadWhatIsUtilityFeePDF()
          break
        case 'benefits':
          const { downloadBenefitsPDF } = await import('../utils/toolkitPDFs')
          await downloadBenefitsPDF()
          break
        case 'how-calculated':
          const { downloadHowFeesCalculatedPDF } = await import('../utils/toolkitPDFs')
          await downloadHowFeesCalculatedPDF()
          break
        case 'council':
          const { downloadCouncilPresentationPDF } = await import('../utils/toolkitPDFs')
          await downloadCouncilPresentationPDF()
          break
        case 'public-meeting':
          const { downloadPublicMeetingPDF } = await import('../utils/toolkitPDFs')
          await downloadPublicMeetingPDF()
          break
        case 'portland':
          const { downloadPortlandCaseStudyPDF } = await import('../utils/toolkitPDFs')
          await downloadPortlandCaseStudyPDF()
          break
        case 'philadelphia':
          const { downloadPhiladelphiaCaseStudyPDF } = await import('../utils/toolkitPDFs')
          await downloadPhiladelphiaCaseStudyPDF()
          break
        case 'charlotte':
          const { downloadCharlotteCaseStudyPDF } = await import('../utils/toolkitPDFs')
          await downloadCharlotteCaseStudyPDF()
          break
        case 'ordinance':
          const { downloadSampleOrdinancePDF } = await import('../utils/toolkitPDFs')
          await downloadSampleOrdinancePDF()
          break
        case 'compliance':
          const { downloadComplianceChecklistPDF } = await import('../utils/toolkitPDFs')
          await downloadComplianceChecklistPDF()
          break
        case 'press-release':
          const { downloadPressReleasePDF } = await import('../utils/toolkitPDFs')
          await downloadPressReleasePDF()
          break
        case 'public-notice':
          const { downloadPublicNoticePDF } = await import('../utils/toolkitPDFs')
          await downloadPublicNoticePDF()
          break
        case 'stakeholder-email':
          const { downloadStakeholderEmailPDF } = await import('../utils/toolkitPDFs')
          await downloadStakeholderEmailPDF()
          break
      }
    } catch (error) {
      console.error('Error loading PDF:', error)
      alert('Failed to load PDF. Please try again.')
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-gray-900 hover:text-blue-600 transition-colors">
              Stormwater Utility Fee Calculator
            </Link>
            <nav className="flex gap-4">
              <Link href="/calculate" className="text-gray-600 hover:text-gray-900 transition-colors">
                Calculate
              </Link>
              <Link href="/results" className="text-gray-600 hover:text-gray-900 transition-colors">
                Results
              </Link>
              <Link href="/settings" className="text-gray-600 hover:text-gray-900 transition-colors">
                Settings
              </Link>
              <Link href="/instructions" className="text-gray-600 hover:text-gray-900 transition-colors">
                Instructions
              </Link>
              <Link href="/outreach-toolkit" className="text-blue-600 font-semibold transition-colors">
                Outreach Toolkit
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
            Outreach Toolkit
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Resources to help stormwater managers advocate for and implement 
            stormwater utility fee structures in their communities.
          </p>
        </div>

        {/* Introduction Section */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg shadow-lg p-8 mb-12 text-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              About This Toolkit
            </h2>
            <p className="text-blue-100 leading-relaxed mb-4">
              Implementing a stormwater utility fee requires strong advocacy, clear communication, 
              and comprehensive planning. This toolkit provides essential resources to help you:
            </p>
            <ul className="list-disc list-inside space-y-2 text-blue-100 ml-4">
              <li>Build support among stakeholders and decision-makers</li>
              <li>Communicate the benefits and necessity of stormwater management</li>
              <li>Navigate legal and regulatory requirements</li>
              <li>Learn from successful implementations in other communities</li>
              <li>Address common concerns and objections</li>
            </ul>
          </div>
        </section>

        {/* Featured Advocacy Resources */}
        <section className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg shadow-xl p-8 mb-12 border-2 border-blue-200">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-blue-600 rounded-lg p-3">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Advocacy Resources</h2>
                <p className="text-gray-600 mt-1">Comprehensive guides for advocating stormwater utility fees</p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {/* For Administrators */}
              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border-l-4 border-blue-600">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">For Administrators</h3>
                    <p className="text-gray-700 text-sm mb-4">
                      Financial sustainability, operational benefits, legal advantages, and budget predictability arguments for town administrators, finance directors, and elected officials.
                    </p>
                    <ul className="text-sm text-gray-600 space-y-1 mb-4">
                      <li>• Revenue stability & dedicated funding</li>
                      <li>• Regulatory compliance advantages</li>
                      <li>• Multi-year planning capabilities</li>
                      <li>• Comparison with general fund challenges</li>
                    </ul>
                  </div>
                  <svg className="w-6 h-6 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <button
                  onClick={() => handleDownload('administrators')}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download PDF
                </button>
              </div>

              {/* For the Public */}
              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border-l-4 border-green-600">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">For the Public</h3>
                    <p className="text-gray-700 text-sm mb-4">
                      Equity, fairness, transparency, and environmental stewardship explanations designed for property owners and community members.
                    </p>
                    <ul className="text-sm text-gray-600 space-y-1 mb-4">
                      <li>• Fairness: pay based on actual impact</li>
                      <li>• Transparency & accountability</li>
                      <li>• Environmental benefits</li>
                      <li>• Common concerns addressed</li>
                    </ul>
                  </div>
                  <svg className="w-6 h-6 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <button
                  onClick={() => handleDownload('public')}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download PDF
                </button>
              </div>

              {/* Funding Comparison */}
              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border-l-4 border-purple-600">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Funding Model Comparison</h3>
                    <p className="text-gray-700 text-sm mb-4">
                      Comprehensive side-by-side analysis comparing utility fees, general fund allocation, and property tax-based funding models.
                    </p>
                    <ul className="text-sm text-gray-600 space-y-1 mb-4">
                      <li>• Detailed pros and cons analysis</li>
                      <li>• Cost-benefit comparisons</li>
                      <li>• Real-world examples</li>
                      <li>• Implementation recommendations</li>
                    </ul>
                  </div>
                  <svg className="w-6 h-6 text-purple-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <button
                  onClick={() => handleDownload('comparison')}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download PDF
                </button>
              </div>

              {/* Talking Points & FAQ */}
              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border-l-4 border-orange-600">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Talking Points & FAQ</h3>
                    <p className="text-gray-700 text-sm mb-4">
                      Quick reference guide with talking points, frequently asked questions, objection handling, and presentation tips.
                    </p>
                    <ul className="text-sm text-gray-600 space-y-1 mb-4">
                      <li>• Audience-specific talking points</li>
                      <li>• Comprehensive FAQ section</li>
                      <li>• Objection handling strategies</li>
                      <li>• Key statistics & data points</li>
                    </ul>
                  </div>
                  <svg className="w-6 h-6 text-orange-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <button
                  onClick={() => handleDownload('talking-points')}
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download PDF
                </button>
              </div>
            </div>

            <div className="mt-6 p-4 bg-blue-100 rounded-lg border border-blue-200">
              <p className="text-sm text-gray-700">
                <strong className="text-gray-900">📥 Download:</strong> Click the "Download PDF" button on any resource card above to instantly download a professionally formatted PDF document. 
                These PDFs are ready to share with stakeholders, use in presentations, or distribute at public meetings.
              </p>
            </div>
          </div>
        </section>

        {/* Resource Categories */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Fact Sheets & One-Pagers */}
          <section className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-blue-100 rounded-lg p-3">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Fact Sheets & One-Pagers</h2>
            </div>
            <p className="text-gray-700 mb-6">
              Concise, shareable documents that explain stormwater utility fees, their benefits, 
              and how they work. Perfect for council presentations, public meetings, and stakeholder briefings.
            </p>
            <div className="space-y-4">
              <div className="border border-blue-200 rounded-lg p-4 bg-white hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">What is a Stormwater Utility Fee?</h3>
                    <p className="text-sm text-gray-600">
                      One-pager explaining the basics of stormwater utility fees, how they work, and key benefits.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleDownload('what-is')}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download PDF
                </button>
              </div>

              <div className="border border-blue-200 rounded-lg p-4 bg-white hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">Benefits of Stormwater Utility Fees</h3>
                    <p className="text-sm text-gray-600">
                      Fact sheet highlighting benefits for property owners, municipalities, and the environment.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleDownload('benefits')}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download PDF
                </button>
              </div>

              <div className="border border-blue-200 rounded-lg p-4 bg-white hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">How Fees Are Calculated</h3>
                    <p className="text-sm text-gray-600">
                      Detailed explanation of ERU, Flat Fee, and Tiered calculation methods with examples.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleDownload('how-calculated')}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download PDF
                </button>
              </div>
            </div>
          </section>

          {/* Presentations & Templates */}
          <section className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-green-100 rounded-lg p-3">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Presentations & Templates</h2>
            </div>
            <p className="text-gray-700 mb-6">
              Ready-to-use presentation templates, talking points, and slide decks for council 
              meetings, public hearings, and stakeholder presentations.
            </p>
            <div className="space-y-4">
              <div className="border border-green-200 rounded-lg p-4 bg-white hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">Council Presentation Template</h3>
                    <p className="text-sm text-gray-600">
                      Structured guide with slide-by-slide content for presenting to city council or elected officials.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleDownload('council')}
                  className="w-full bg-green-600 hover:bg-green-700 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download PDF
                </button>
              </div>

              <div className="border border-green-200 rounded-lg p-4 bg-white hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">Public Meeting Presentation Template</h3>
                    <p className="text-sm text-gray-600">
                      Step-by-step guide for presenting to the public, including timing, key messages, and Q&A preparation.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleDownload('public-meeting')}
                  className="w-full bg-green-600 hover:bg-green-700 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download PDF
                </button>
              </div>
            </div>
          </section>

          {/* Case Studies & Success Stories */}
          <section className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-purple-100 rounded-lg p-3">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Case Studies & Success Stories</h2>
            </div>
            <p className="text-gray-700 mb-6">
              Real-world examples of successful stormwater utility fee implementations, including 
              lessons learned, best practices, and outcomes from municipalities across the country.
            </p>
            <div className="space-y-4">
              <div className="border border-purple-200 rounded-lg p-4 bg-white hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">Portland, Oregon Case Study</h3>
                    <p className="text-sm text-gray-600">
                      Success story of Portland's comprehensive green infrastructure program funded by utility fees.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleDownload('portland')}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download PDF
                </button>
              </div>

              <div className="border border-purple-200 rounded-lg p-4 bg-white hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">Philadelphia, Pennsylvania Case Study</h3>
                    <p className="text-sm text-gray-600">
                      Green City, Clean Waters program - one of the largest green infrastructure programs in the U.S.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleDownload('philadelphia')}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download PDF
                </button>
              </div>

              <div className="border border-purple-200 rounded-lg p-4 bg-white hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">Charlotte, North Carolina Case Study</h3>
                    <p className="text-sm text-gray-600">
                      Proactive infrastructure maintenance and excellent compliance record through dedicated funding.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleDownload('charlotte')}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download PDF
                </button>
              </div>
            </div>
          </section>

          {/* Legal & Regulatory Resources */}
          <section className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-orange-100 rounded-lg p-3">
                <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Legal & Regulatory Resources</h2>
            </div>
            <p className="text-gray-700 mb-6">
              Legal frameworks, regulatory guidance, sample ordinances, and compliance information 
              to help navigate the legal aspects of implementing a stormwater utility fee.
            </p>
            <div className="space-y-4">
              <div className="border border-orange-200 rounded-lg p-4 bg-white hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">Sample Stormwater Utility Ordinance</h3>
                    <p className="text-sm text-gray-600">
                      Template ordinance with sections for fee structure, definitions, credits, and implementation.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleDownload('ordinance')}
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download PDF
                </button>
              </div>

              <div className="border border-orange-200 rounded-lg p-4 bg-white hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">Regulatory Compliance Checklist</h3>
                    <p className="text-sm text-gray-600">
                      Comprehensive checklist covering MS4 requirements, NPDES compliance, legal framework, and program management.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleDownload('compliance')}
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download PDF
                </button>
              </div>
            </div>
          </section>

          {/* FAQs & Common Concerns */}
          <section className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-indigo-100 rounded-lg p-3">
                <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">FAQs & Common Concerns</h2>
            </div>
            <p className="text-gray-700 mb-6">
              Answers to frequently asked questions and responses to common objections, helping 
              you prepare for public meetings and stakeholder discussions.
            </p>
            <div className="space-y-4">
              <div className="border border-indigo-200 rounded-lg p-6 bg-gradient-to-r from-indigo-50 to-white hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-2 text-lg">Talking Points & FAQ Guide</h3>
                    <p className="text-sm text-gray-700 mb-3">
                      Comprehensive guide with talking points for different audiences, frequently asked questions with detailed answers, strategies for handling objections, and presentation tips.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="text-xs bg-indigo-100 text-indigo-800 px-2 py-1 rounded">Talking Points</span>
                      <span className="text-xs bg-indigo-100 text-indigo-800 px-2 py-1 rounded">FAQ</span>
                      <span className="text-xs bg-indigo-100 text-indigo-800 px-2 py-1 rounded">Objection Handling</span>
                      <span className="text-xs bg-indigo-100 text-indigo-800 px-2 py-1 rounded">Statistics</span>
                    </div>
                  </div>
                  <svg className="w-6 h-6 text-indigo-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <button
                  onClick={() => handleDownload('talking-points')}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download PDF
                </button>
              </div>
            </div>
          </section>

          {/* Communication Templates */}
          <section className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-teal-100 rounded-lg p-3">
                <svg className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Communication Templates</h2>
            </div>
            <p className="text-gray-700 mb-6">
              Email templates, press release formats, social media content, and other communication 
              materials to help you effectively communicate with stakeholders and the public.
            </p>
            <div className="space-y-4">
              <div className="border border-teal-200 rounded-lg p-4 bg-white hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">Press Release Template</h3>
                    <p className="text-sm text-gray-600">
                      Ready-to-customize press release template with contact information, headline, and key messaging.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleDownload('press-release')}
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download PDF
                </button>
              </div>

              <div className="border border-teal-200 rounded-lg p-4 bg-white hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">Public Notice Template</h3>
                    <p className="text-sm text-gray-600">
                      Template for public hearing notices with required information, meeting details, and comment submission instructions.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleDownload('public-notice')}
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download PDF
                </button>
              </div>

              <div className="border border-teal-200 rounded-lg p-4 bg-white hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">Stakeholder Email Template</h3>
                    <p className="text-sm text-gray-600">
                      Professional email template for reaching out to stakeholders with key information and meeting invitations.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleDownload('stakeholder-email')}
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download PDF
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* Additional Resources Section */}
        <section className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            Additional Resources
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <h3 className="font-semibold text-gray-900 mb-2">Research & Studies</h3>
              <p className="text-sm text-gray-600">
                Academic research, studies, and reports on stormwater management and utility fees.
              </p>
            </div>
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <h3 className="font-semibold text-gray-900 mb-2">Training Materials</h3>
              <p className="text-sm text-gray-600">
                Training guides, webinars, and educational materials for staff and stakeholders.
              </p>
            </div>
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <h3 className="font-semibold text-gray-900 mb-2">External Links</h3>
              <p className="text-sm text-gray-600">
                Links to relevant organizations, agencies, and additional resources.
              </p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg shadow-lg p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-4">
            Need Help Getting Started?
          </h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Use the calculator to generate revenue projections and fee estimates for your municipality. 
            These numbers can be powerful tools in your advocacy efforts.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/calculate"
              className="inline-block bg-white text-blue-600 font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors shadow-md"
            >
              Start Calculating
            </Link>
            <Link
              href="/instructions"
              className="inline-block bg-blue-800 text-white font-semibold px-8 py-3 rounded-lg hover:bg-blue-900 transition-colors shadow-md"
            >
              View Instructions
            </Link>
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
