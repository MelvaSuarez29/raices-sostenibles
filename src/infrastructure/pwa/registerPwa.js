/**
 * Servicio de infraestructura para capacidades PWA (instalación y estado de red).
 */
export function createPwaService() {
  return {
    suscribirInstalacion: (onPromptAvailable, onInstalled) => {
      const handleBeforeInstall = (event) => {
        event.preventDefault()
        onPromptAvailable(event)
      }
      const handleInstalled = () => onInstalled()

      window.addEventListener('beforeinstallprompt', handleBeforeInstall)
      window.addEventListener('appinstalled', handleInstalled)

      return () => {
        window.removeEventListener('beforeinstallprompt', handleBeforeInstall)
        window.removeEventListener('appinstalled', handleInstalled)
      }
    },
    obtenerEstadoConexion: () =>
      typeof navigator !== 'undefined' ? navigator.onLine : true,
    suscribirConexion: (onChange) => {
      const handleOnline = () => onChange(true)
      const handleOffline = () => onChange(false)

      window.addEventListener('online', handleOnline)
      window.addEventListener('offline', handleOffline)

      return () => {
        window.removeEventListener('online', handleOnline)
        window.removeEventListener('offline', handleOffline)
      }
    },
  }
}
