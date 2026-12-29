const STORAGE_KEY = 'raiz-theme'

function getSystemTheme() {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  }
  return 'light'
}

/**
 * Crea un repositorio de tema respaldado por localStorage.
 * Cumple el contrato: { obtenerTema, guardarTema }.
 */
export function createLocalStorageThemeRepository() {
  return {
    obtenerTema: () => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY)
        if (saved === 'light' || saved === 'dark') return saved
      } catch {
        return getSystemTheme()
      }
      return getSystemTheme()
    },
    guardarTema: (tema) => {
      try {
        window.localStorage.setItem(STORAGE_KEY, tema)
        return true
      } catch {
        return false
      }
    },
  }
}
