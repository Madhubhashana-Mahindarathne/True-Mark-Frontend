import React, { type ReactNode } from 'react'

interface AppProvidersProps {
  children: ReactNode
}

export const AppProviders: React.FC<AppProvidersProps> = ({ children }) => {
  return (
    <>
      {/* Add providers like QueryClient, AuthProvider, etc. here */}
      {children}
    </>
  )
}
