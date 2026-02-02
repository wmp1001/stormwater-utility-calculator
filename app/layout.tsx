import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { SettingsProvider } from './context/SettingsContext'
import { PropertiesProvider } from './context/PropertiesContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Stormwater Utility Fee Calculator',
  description: 'Calculate stormwater utility fees for municipalities',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <SettingsProvider>
          <PropertiesProvider>
            {children}
          </PropertiesProvider>
        </SettingsProvider>
      </body>
    </html>
  )
}
