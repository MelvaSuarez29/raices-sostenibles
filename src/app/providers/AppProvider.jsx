import { useCallback, useEffect, useMemo, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { createLocalStorageGardenRepository } from '../../infrastructure/storage/localStorageGardenRepository.js'
import { createLocalStorageThemeRepository } from '../../infrastructure/storage/localStorageThemeRepository.js'
import { createJsonSourceRepository } from '../../infrastructure/repositories/jsonSourceRepository.js'
import { createStaticContentRepository } from '../../infrastructure/repositories/staticContentRepository.js'
import { createPwaService } from '../../infrastructure/pwa/registerPwa.js'
import { AppDependenciesContext } from '../context/AppDependenciesContext.jsx'

export function AppProvider({ children }) {
  const services = useMemo(() => {
    const gardenRepository = createLocalStorageGardenRepository()
    const themeRepository = createLocalStorageThemeRepository()
    const sourceRepository = createJsonSourceRepository()
    const contentRepository = createStaticContentRepository()
    const pwaService = createPwaService()
    return {
      gardenRepository,
      themeRepository,
      sourceRepository,
      content: contentRepository.obtenerContenido(),
      pwaService,
    }
  }, [])

  const [theme, setTheme] = useState(() => services.themeRepository.obtenerTema())

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#15231b' : '#f5f5ed')
    }
    services.themeRepository.guardarTema(theme)
  }, [theme, services.themeRepository])

  const toggleTheme = useCallback(
    () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark')),
    [],
  )

  const value = useMemo(
    () => ({
      ...services,
      theme,
      toggleTheme,
    }),
    [services, theme, toggleTheme],
  )

  return (
    <MotionConfig reducedMotion="user">
      <AppDependenciesContext.Provider value={value}>
        {children}
      </AppDependenciesContext.Provider>
    </MotionConfig>
  )
}
