import { RateSettings } from '../types/rates'

export interface PropertyData {
  parcelId: string
  propertyType: string
  lotSize: number
  imperviousArea: number
}

export interface FeeCalculation {
  method: 'ERU' | 'Flat Fee' | 'Tiered'
  annualFee: number
  details: string
}

/**
 * Calculate fee using ERU-based method
 * 1 ERU = imperviousAreaPerERU sq ft
 */
export function calculateERUFee(
  imperviousArea: number,
  settings: RateSettings
): FeeCalculation {
  const { imperviousAreaPerERU, ratePerERU } = settings.eruSettings
  const erus = imperviousArea / imperviousAreaPerERU
  const annualFee = erus * ratePerERU
  
  return {
    method: 'ERU',
    annualFee: Math.round(annualFee * 100) / 100, // Round to 2 decimals
    details: `${imperviousArea.toLocaleString()} sq ft ÷ ${imperviousAreaPerERU.toLocaleString()} sq ft/ERU = ${erus.toFixed(2)} ERUs × $${ratePerERU}/ERU`,
  }
}

/**
 * Calculate fee using flat fee by property type
 */
export function calculateFlatFee(
  propertyType: string,
  settings: RateSettings
): FeeCalculation {
  const annualFee = settings.flatFeeByType[propertyType as keyof typeof settings.flatFeeByType] || 0
  
  return {
    method: 'Flat Fee',
    annualFee: Math.round(annualFee * 100) / 100,
    details: `Flat fee for ${propertyType} property type`,
  }
}

/**
 * Calculate fee using tiered by impervious area method
 */
export function calculateTieredFee(
  imperviousArea: number,
  settings: RateSettings
): FeeCalculation {
  const { tieredRates } = settings
  let annualFee = 0
  let tier = ''
  
  if (imperviousArea <= tieredRates.tier1.max) {
    annualFee = tieredRates.tier1.rate
    tier = `0-${tieredRates.tier1.max.toLocaleString()} sq ft`
  } else if (imperviousArea <= tieredRates.tier2.max) {
    annualFee = tieredRates.tier2.rate
    tier = `${(tieredRates.tier1.max + 1).toLocaleString()}-${tieredRates.tier2.max.toLocaleString()} sq ft`
  } else if (imperviousArea <= tieredRates.tier3.max) {
    annualFee = tieredRates.tier3.rate
    tier = `${(tieredRates.tier2.max + 1).toLocaleString()}-${tieredRates.tier3.max.toLocaleString()} sq ft`
  } else {
    annualFee = tieredRates.tier4.rate
    tier = `${(tieredRates.tier3.max + 1).toLocaleString()}+ sq ft`
  }
  
  return {
    method: 'Tiered',
    annualFee: Math.round(annualFee * 100) / 100,
    details: `Impervious area: ${imperviousArea.toLocaleString()} sq ft (${tier} tier)`,
  }
}

/**
 * Calculate all fees for a property using all three methods
 */
export function calculateAllFees(
  property: PropertyData,
  settings: RateSettings
): FeeCalculation[] {
  return [
    calculateERUFee(property.imperviousArea, settings),
    calculateFlatFee(property.propertyType, settings),
    calculateTieredFee(property.imperviousArea, settings),
  ]
}
