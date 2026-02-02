'use client'

import Link from 'next/link'
import { downloadCSVTemplate } from '../utils/csvTemplate'

export default function InstructionsPage() {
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
              <Link href="/instructions" className="text-blue-600 font-semibold transition-colors">
                Instructions
              </Link>
              <Link href="/outreach-toolkit" className="text-gray-600 hover:text-gray-900 transition-colors">
                Outreach Toolkit
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
            Instructions & User Guide
          </h1>
          <p className="text-xl text-gray-600">
            Learn how to use the Stormwater Utility Fee Calculator
          </p>
        </div>

        {/* Purpose Section */}
        <section className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Purpose of This Tool
          </h2>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-700 leading-relaxed mb-4">
              The <strong>Stormwater Utility Fee Calculator</strong> is a comprehensive web application designed 
              specifically for municipalities to calculate fair and accurate stormwater utility fees. This tool helps 
              local governments:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4 ml-4">
              <li>Calculate stormwater fees for individual properties or bulk property datasets</li>
              <li>Compare multiple fee calculation methods (ERU, Flat Fee, and Tiered)</li>
              <li>Generate revenue projections for municipality-wide fee programs</li>
              <li>Export results for reporting and record-keeping</li>
              <li>Customize fee rates and parameters to match local regulations</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              The tool is designed to be user-friendly, accurate, and flexible enough to accommodate various 
              municipal stormwater fee structures.
            </p>
          </div>
        </section>

        {/* Getting Started Section */}
        <section className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Getting Started
          </h2>
          
          <div className="space-y-6">
            <div className="border-l-4 border-blue-600 pl-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Step 1: Configure Settings</h3>
              <p className="text-gray-700 mb-3">
                Before calculating fees, visit the <Link href="/settings" className="text-blue-600 hover:underline font-semibold">Settings</Link> page 
                to configure your fee calculation parameters:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li><strong>ERU Settings:</strong> Set the impervious area per ERU and the rate per ERU</li>
                <li><strong>Flat Fees:</strong> Configure fixed fees for each property type (Residential, Commercial, Industrial, etc.)</li>
                <li><strong>Tiered Rates:</strong> Set up tiered pricing thresholds and rates based on impervious area</li>
              </ul>
              <p className="text-gray-600 text-sm mt-3 italic">
                Settings are automatically saved to your browser's local storage and persist between sessions.
              </p>
            </div>

            <div className="border-l-4 border-green-600 pl-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Step 2: Calculate Fees</h3>
              <p className="text-gray-700 mb-3">
                Navigate to the <Link href="/calculate" className="text-blue-600 hover:underline font-semibold">Calculate</Link> page to start calculating fees:
              </p>
              <div className="bg-gray-50 rounded-lg p-4 mb-3">
                <h4 className="font-semibold text-gray-900 mb-2">Option A: Single Property Entry</h4>
                <ol className="list-decimal list-inside space-y-1 text-gray-700 ml-2">
                  <li>Enter the Parcel ID</li>
                  <li>Select the Property Type</li>
                  <li>Enter the Lot Size (in square feet)</li>
                  <li>Enter the Impervious Area (in square feet)</li>
                  <li>Click "Calculate Fees"</li>
                  <li>Review the calculated fees for all three methods</li>
                  <li>Click "Add to Results" to save the property</li>
                </ol>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-gray-900">Option B: Bulk CSV Upload</h4>
                  <button
                    onClick={downloadCSVTemplate}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
                    title="Download CSV template"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Download Template
                  </button>
                </div>
                <ol className="list-decimal list-inside space-y-1 text-gray-700 ml-2">
                  <li>
                    <button
                      onClick={downloadCSVTemplate}
                      className="text-blue-600 hover:text-blue-800 hover:underline font-semibold"
                    >
                      Download the CSV template
                    </button>
                    {' '}or prepare a CSV file with columns: <code className="bg-gray-200 px-1 rounded">Parcel ID</code>, <code className="bg-gray-200 px-1 rounded">Property Type</code>, <code className="bg-gray-200 px-1 rounded">Lot Size</code>, <code className="bg-gray-200 px-1 rounded">Impervious Area</code>
                  </li>
                  <li>Fill in your property data in the CSV file</li>
                  <li>Click "Choose File" and select your CSV file</li>
                  <li>Review the parsed data preview</li>
                  <li>Click "Add Valid Property(ies) to Results" to process all properties</li>
                  <li>All properties will be automatically added to your results</li>
                </ol>
              </div>
            </div>

            <div className="border-l-4 border-purple-600 pl-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Step 3: View Results</h3>
              <p className="text-gray-700 mb-3">
                Go to the <Link href="/results" className="text-blue-600 hover:underline font-semibold">Results</Link> page to view:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Summary statistics (total properties, revenue, average/median fees)</li>
                <li>Revenue breakdown by property type with visual charts</li>
                <li>Fee distribution analysis</li>
                <li>Complete property details table with all fee calculations</li>
                <li>Residential statistics and impervious area percentages</li>
              </ul>
              <p className="text-gray-700 mt-3">
                Use the <strong>Calculation Method</strong> dropdown to switch between ERU, Flat Fee, and Tiered methods 
                and see how revenue projections change.
              </p>
            </div>

            <div className="border-l-4 border-orange-600 pl-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Step 4: Export Data</h3>
              <p className="text-gray-700 mb-3">
                Export your results for reporting and record-keeping:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                    PDF Export
                  </h4>
                  <p className="text-sm text-gray-700">
                    Generate a professional PDF report with summary statistics, revenue breakdown, and complete property details.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    CSV Export
                  </h4>
                  <p className="text-sm text-gray-700">
                    Download all property data as a CSV file for use in spreadsheet applications or database systems.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Calculation Methods Section */}
        <section className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
            Understanding Calculation Methods
          </h2>

          <div className="space-y-6">
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">1</span>
                ERU (Equivalent Residential Unit) Method
              </h3>
              <p className="text-gray-700 mb-3">
                This method calculates fees based on the impervious area of each property relative to a standard 
                residential unit (ERU). The formula is:
              </p>
              <div className="bg-gray-50 rounded-lg p-4 mb-3 font-mono text-sm">
                <p className="text-gray-800">
                  ERUs = Impervious Area ÷ Impervious Area per ERU
                </p>
                <p className="text-gray-800 mt-2">
                  Annual Fee = ERUs × Rate per ERU
                </p>
              </div>
              <p className="text-gray-700">
                <strong>Best for:</strong> Municipalities that want fees to directly reflect the impact of impervious 
                surfaces on stormwater runoff. This method is considered the most equitable as it charges based on 
                actual stormwater contribution.
              </p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <span className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">2</span>
                Flat Fee Method
              </h3>
              <p className="text-gray-700 mb-3">
                This method charges a fixed annual fee based on property type, regardless of lot size or impervious area.
              </p>
              <div className="bg-gray-50 rounded-lg p-4 mb-3">
                <p className="text-gray-800 font-semibold">Example:</p>
                <ul className="list-disc list-inside text-gray-700 mt-2 ml-4">
                  <li>Residential: $50/year</li>
                  <li>Commercial: $200/year</li>
                  <li>Industrial: $500/year</li>
                </ul>
              </div>
              <p className="text-gray-700">
                <strong>Best for:</strong> Municipalities seeking simplicity and ease of administration. This method 
                is easy to understand and implement but may be less equitable as it doesn't account for property size 
                or impervious area.
              </p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <span className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">3</span>
                Tiered Method
              </h3>
              <p className="text-gray-700 mb-3">
                This method uses tiered pricing based on impervious area thresholds. Properties are charged different 
                rates depending on which tier their impervious area falls into.
              </p>
              <div className="bg-gray-50 rounded-lg p-4 mb-3">
                <p className="text-gray-800 font-semibold">Example:</p>
                <ul className="list-disc list-inside text-gray-700 mt-2 ml-4 space-y-1">
                  <li>Tier 1 (0-1,000 sq ft): $25/year</li>
                  <li>Tier 2 (1,001-5,000 sq ft): $75/year</li>
                  <li>Tier 3 (5,001-10,000 sq ft): $150/year</li>
                  <li>Tier 4 (10,001+ sq ft): $300/year</li>
                </ul>
              </div>
              <p className="text-gray-700">
                <strong>Best for:</strong> Municipalities that want a balance between simplicity and equity. This method 
                provides some differentiation based on impervious area while remaining relatively simple to administer.
              </p>
            </div>
          </div>
        </section>

        {/* CSV Upload Section */}
        <section className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              CSV File Upload Guide
            </h2>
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

          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Required CSV Format</h3>
              <p className="text-gray-700 mb-3">
                Your CSV file must include the following columns (column names are case-sensitive):
              </p>
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-300">
                      <th className="text-left py-2 px-3 font-semibold text-gray-900">Column Name</th>
                      <th className="text-left py-2 px-3 font-semibold text-gray-900">Description</th>
                      <th className="text-left py-2 px-3 font-semibold text-gray-900">Format</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-700">
                    <tr className="border-b border-gray-200">
                      <td className="py-2 px-3 font-mono bg-white">Parcel ID</td>
                      <td className="py-2 px-3">Unique identifier for the property</td>
                      <td className="py-2 px-3">Text or number</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-2 px-3 font-mono bg-white">Property Type</td>
                      <td className="py-2 px-3">Type of property</td>
                      <td className="py-2 px-3">Residential, Commercial, Industrial, Institutional, Mixed Use, or Other</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-2 px-3 font-mono bg-white">Lot Size</td>
                      <td className="py-2 px-3">Total lot area</td>
                      <td className="py-2 px-3">Number (square feet)</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-mono bg-white">Impervious Area</td>
                      <td className="py-2 px-3">Area covered by impervious surfaces</td>
                      <td className="py-2 px-3">Number (square feet)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-900">Example CSV File</h3>
                <button
                  onClick={downloadCSVTemplate}
                  className="text-sm text-blue-600 hover:text-blue-800 hover:underline font-semibold flex items-center gap-1"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download Template
                </button>
              </div>
              <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                <pre className="text-green-400 text-sm font-mono">
{`Parcel ID,Property Type,Lot Size,Impervious Area
12345,Residential,5000,1500
67890,Commercial,15000,12000
11111,Industrial,25000,20000
22222,Residential,6000,2000`}
                </pre>
              </div>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
              <p className="text-sm text-gray-700">
                <strong>Tip:</strong> The CSV parser is flexible and will attempt to handle variations in formatting. 
                Make sure your file is saved as a CSV (comma-separated values) file, not Excel (.xlsx) format.
              </p>
            </div>
          </div>
        </section>

        {/* Tips & Best Practices */}
        <section className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            Tips & Best Practices
          </h2>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <svg className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Compare Multiple Methods</h3>
                <p className="text-gray-700 text-sm">
                  Use the Results page to switch between calculation methods and compare revenue projections. 
                  This helps you choose the method that best fits your municipality's goals.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <svg className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Save Your Settings</h3>
                <p className="text-gray-700 text-sm">
                  Configure your fee rates in Settings before starting. Settings are automatically saved and will 
                  persist between sessions, so you only need to set them once.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <svg className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Export Regularly</h3>
                <p className="text-gray-700 text-sm">
                  Export your results to PDF or CSV regularly to maintain records. Data is stored in your browser's 
                  local storage, so clearing browser data will remove your saved properties.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <svg className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Verify Impervious Area Data</h3>
                <p className="text-gray-700 text-sm">
                  Accurate impervious area measurements are crucial for ERU and Tiered calculations. Ensure your 
                  data sources (GIS, aerial imagery, or property surveys) are up-to-date and accurate.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Can I use multiple calculation methods at once?</h3>
              <p className="text-gray-700">
                Yes! The tool calculates fees using all three methods (ERU, Flat Fee, and Tiered) for each property. 
                You can view and compare all three methods in the Results page, and select which method to use for 
                revenue projections.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">How do I change the calculation method for revenue projections?</h3>
              <p className="text-gray-700">
                On the Results page, use the "Calculation Method" dropdown at the top to select ERU, Flat Fee, or 
                Tiered. This will update all revenue statistics and projections to reflect the selected method.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Is my data saved?</h3>
              <p className="text-gray-700">
                Yes, your properties and settings are automatically saved to your browser's local storage. However, 
                if you clear your browser data or use a different browser, you'll need to re-enter the data. We 
                recommend exporting your results regularly for backup.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Can I edit a property after adding it?</h3>
              <p className="text-gray-700">
                Currently, you can remove a property from the Results page and re-add it with corrected information. 
                Simply click "Remove" next to the property, then go back to the Calculate page to enter the corrected data.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">What if my CSV file has different column names?</h3>
              <p className="text-gray-700">
                The CSV parser looks for exact column names: "Parcel ID", "Property Type", "Lot Size", and "Impervious Area". 
                If your CSV uses different column names, you'll need to rename them to match these exact names (case-sensitive).
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <div className="bg-blue-600 rounded-lg shadow-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">
            Ready to Start Calculating?
          </h3>
          <p className="text-blue-100 mb-6">
            Now that you understand how the tool works, you're ready to calculate stormwater utility fees!
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/settings"
              className="inline-block bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Configure Settings
            </Link>
            <Link
              href="/calculate"
              className="inline-block bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-800 transition-colors"
            >
              Calculate Fees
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
