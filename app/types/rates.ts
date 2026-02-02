export interface RateSettings {
  // ERU-based rates
  eruSettings: {
    imperviousAreaPerERU: number // Default: 2500 sq ft
    ratePerERU: number // $ per ERU per year
  }
  
  // Flat fee by property type
  flatFeeByType: {
    Residential: number
    Commercial: number
    Industrial: number
    Institutional: number
    'Mixed Use': number
    Other: number
  }
  
  // Tiered by impervious area
  tieredRates: {
    tier1: { max: number; rate: number } // 0-2,500 sq ft
    tier2: { max: number; rate: number } // 2,501-5,000 sq ft
    tier3: { max: number; rate: number } // 5,001-10,000 sq ft
    tier4: { rate: number } // 10,001+ sq ft
  }
}

export const defaultRateSettings: RateSettings = {
  eruSettings: {
    imperviousAreaPerERU: 2500,
    ratePerERU: 50,
  },
  flatFeeByType: {
    Residential: 100,
    Commercial: 300,
    Industrial: 500,
    Institutional: 250,
    'Mixed Use': 400,
    Other: 200,
  },
  tieredRates: {
    tier1: { max: 2500, rate: 100 },
    tier2: { max: 5000, rate: 200 },
    tier3: { max: 10000, rate: 400 },
    tier4: { rate: 600 },
  },
}
