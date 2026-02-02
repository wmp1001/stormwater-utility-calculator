import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">
              Stormwater Utility Fee Calculator
            </h1>
            <nav className="flex gap-4">
              <Link
                href="/calculate"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Calculate
              </Link>
              <Link
                href="/results"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Results
              </Link>
              <Link
                href="/settings"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Settings
              </Link>
              <Link
                href="/instructions"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Instructions
              </Link>
              <Link
                href="/outreach-toolkit"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Outreach Toolkit
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900 sm:text-5xl mb-4">
            Calculate Stormwater Utility Fees
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive tool for municipalities to calculate fair and accurate 
            stormwater utility fees based on property characteristics and multiple calculation models.
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-blue-600 mb-4">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Property Data Input
            </h3>
            <p className="text-gray-600">
              Enter property information including parcel ID, property type, lot size, and impervious area.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-blue-600 mb-4">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Multiple Calculation Models
            </h3>
            <p className="text-gray-600">
              Choose from ERU-based, flat fee by type, or tiered by impervious area calculation methods.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-blue-600 mb-4">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Revenue Projections
            </h3>
            <p className="text-gray-600">
              Generate municipality-wide revenue projections and export results to PDF.
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-blue-600 rounded-lg shadow-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">
            Ready to get started?
          </h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Start calculating stormwater utility fees for your properties. 
            The tool is simple, accurate, and designed specifically for municipal use.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/instructions"
              className="inline-block bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg hover:bg-blue-800 transition-colors duration-200 shadow-md"
            >
              View Instructions
            </Link>
            <Link
              href="/calculate"
              className="inline-block bg-white text-blue-600 font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-200 shadow-md"
            >
              Calculate Fees
            </Link>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">
            How It Works
          </h3>
          <div className="grid md:grid-cols-3 gap-6 text-left max-w-4xl mx-auto">
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center mb-3">
                <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">1</span>
                <h4 className="font-semibold text-gray-900">Enter Property Data</h4>
              </div>
              <p className="text-gray-600 text-sm">
                Input property details including parcel ID, type, lot size, and impervious surface area.
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center mb-3">
                <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">2</span>
                <h4 className="font-semibold text-gray-900">Choose Calculation Model</h4>
              </div>
              <p className="text-gray-600 text-sm">
                Select from multiple fee calculation models that best fit your municipality's needs.
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center mb-3">
                <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">3</span>
                <h4 className="font-semibold text-gray-900">View Results & Export</h4>
              </div>
              <p className="text-gray-600 text-sm">
                Review individual property fees and municipality-wide projections, then export to PDF.
              </p>
            </div>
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
