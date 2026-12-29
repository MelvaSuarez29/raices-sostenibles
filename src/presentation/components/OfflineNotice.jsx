import { useEffect, useState } from 'react'
import './OfflineNotice.css'

export default function OfflineNotice({ pwaService }) {
  const [online, setOnline] = useState(() =>
    pwaService ? pwaService.obtenerEstadoConexion() : true,
  )

  useEffect(() => {
    if (!pwaService) return undefined
    return pwaService.suscribirConexion(setOnline)
  }, [pwaService])

  if (online) return null

  return (
    <div className="offline-notice" role="status" aria-live="polite">
      <div className="container offline-notice__inner">
        <span>
          Estás sin conexión. Puedes seguir consultando la guía y usando Mi
          jardín en este dispositivo.
        </span>
      </div>
    </div>
  )
}
