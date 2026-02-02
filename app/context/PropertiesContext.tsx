'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import type { PropertyData } from '../utils/calculations'
import type { FeeCalculation } from '../utils/calculations'

export interface PropertyWithFees extends PropertyData {
  id: string
  fees: FeeCalculation[]
  selectedMethod: 'ERU' | 'Flat Fee' | 'Tiered'
}

interface PropertiesContextType {
  properties: PropertyWithFees[]
  selectedMethod: 'ERU' | 'Flat Fee' | 'Tiered'
  addProperty: (property: PropertyData, fees: FeeCalculation[], selectedMethod: 'ERU' | 'Flat Fee' | 'Tiered') => void
  addProperties: (properties: Array<{
    id: string
    parcelId: string
    propertyType: string
    lotSize: number
    imperviousArea: number
    fees: FeeCalculation[]
    selectedMethod: 'ERU' | 'Flat Fee' | 'Tiered'
  }>) => void
  removeProperty: (id: string) => void
  clearAll: () => void
  setSelectedMethod: (method: 'ERU' | 'Flat Fee' | 'Tiered') => void
}

const PropertiesContext = createContext<PropertiesContextType | undefined>(undefined)

export function PropertiesProvider({ children }: { children: ReactNode }) {
  const [properties, setProperties] = useState<PropertyWithFees[]>([])
  const [selectedMethod, setSelectedMethod] = useState<'ERU' | 'Flat Fee' | 'Tiered'>('ERU')
  const [loaded, setLoaded] = useState(false)

  // Load properties and selected method from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('stormwater-properties')
      if (stored) {
        try {
          const parsed = JSON.parse(stored)
          setProperties(parsed)
        } catch (e) {
          console.error('Failed to parse stored properties', e)
        }
      }
      
      const storedMethod = localStorage.getItem('stormwater-selected-method')
      if (storedMethod) {
        try {
          const method = JSON.parse(storedMethod) as 'ERU' | 'Flat Fee' | 'Tiered'
          if (['ERU', 'Flat Fee', 'Tiered'].includes(method)) {
            setSelectedMethod(method)
          }
        } catch (e) {
          console.error('Failed to parse stored method', e)
        }
      }
      
      setLoaded(true)
    }
  }, [])

  // Save properties to localStorage when they change
  useEffect(() => {
    if (loaded && typeof window !== 'undefined') {
      try {
        // Only save if properties array is reasonable size (prevent localStorage overflow)
        if (properties.length <= 10000) {
          localStorage.setItem('stormwater-properties', JSON.stringify(properties))
        } else {
          console.warn('Too many properties to save to localStorage, skipping save')
        }
      } catch (error) {
        console.error('Failed to save properties to localStorage:', error)
        // If localStorage is full or has issues, try to clear old data
        try {
          localStorage.removeItem('stormwater-properties')
          if (properties.length <= 1000) {
            localStorage.setItem('stormwater-properties', JSON.stringify(properties))
          }
        } catch (e) {
          console.error('Failed to recover from localStorage error:', e)
        }
      }
    }
  }, [properties, loaded])

  // Save selected method to localStorage when it changes
  useEffect(() => {
    if (loaded && typeof window !== 'undefined') {
      localStorage.setItem('stormwater-selected-method', JSON.stringify(selectedMethod))
    }
  }, [selectedMethod, loaded])

  const addProperty = (property: PropertyData, fees: FeeCalculation[], selectedMethod: 'ERU' | 'Flat Fee' | 'Tiered') => {
    const newProperty: PropertyWithFees = {
      ...property,
      id: `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`,
      fees,
      selectedMethod,
    }
    setProperties(prev => [...prev, newProperty])
  }

  const addProperties = (propertiesToAdd: Array<{
    id: string
    parcelId: string
    propertyType: string
    lotSize: number
    imperviousArea: number
    fees: FeeCalculation[]
    selectedMethod: 'ERU' | 'Flat Fee' | 'Tiered'
  }>) => {
    // Validate and filter out any invalid properties before adding
    const validProperties = propertiesToAdd.filter(p => 
      p.id && 
      p.parcelId && 
      typeof p.lotSize === 'number' && 
      !isNaN(p.lotSize) &&
      typeof p.imperviousArea === 'number' && 
      !isNaN(p.imperviousArea) &&
      Array.isArray(p.fees) &&
      ['ERU', 'Flat Fee', 'Tiered'].includes(p.selectedMethod)
    )
    
    if (validProperties.length === 0) {
      console.warn('No valid properties to add')
      return
    }
    
    setProperties(prev => {
      // Prevent duplicates by checking IDs
      const existingIds = new Set(prev.map(p => p.id))
      const newProperties = validProperties.filter(p => !existingIds.has(p.id))
      return [...prev, ...newProperties]
    })
  }

  const removeProperty = (id: string) => {
    setProperties(prev => prev.filter(p => p.id !== id))
  }

  const clearAll = () => {
    setProperties([])
  }

  return (
    <PropertiesContext.Provider
      value={{
        properties,
        selectedMethod,
        addProperty,
        addProperties,
        removeProperty,
        clearAll,
        setSelectedMethod,
      }}
    >
      {children}
    </PropertiesContext.Provider>
  )
}

export function useProperties() {
  const context = useContext(PropertiesContext)
  if (context === undefined) {
    throw new Error('useProperties must be used within a PropertiesProvider')
  }
  return context
}
