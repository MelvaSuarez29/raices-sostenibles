import { createContext, useContext } from 'react'

export const AppDependenciesContext = createContext(null)

export function useAppDependencies() {
  const ctx = useContext(AppDependenciesContext)
  if (!ctx) {
    throw new Error('useAppDependencies debe usarse dentro de <AppProvider>.')
  }
  return ctx
}

export function useContent() {
  return useAppDependencies().content
}

export function useSources() {
  return useAppDependencies().sourceRepository
}

export function useTheme() {
  const { theme, toggleTheme } = useAppDependencies()
  return { theme, toggleTheme }
}
