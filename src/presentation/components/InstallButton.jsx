import { useEffect, useState } from 'react'
import Button from './Button.jsx'
import './InstallButton.css'

export default function InstallButton({ pwaService }) {
  const [promptEvent, setPromptEvent] = useState(null)

  useEffect(() => {
    if (!pwaService) return undefined
    return pwaService.suscribirInstalacion(
      (event) => setPromptEvent(event),
      () => setPromptEvent(null),
    )
  }, [pwaService])

  if (!promptEvent) return null

  const handleInstall = async () => {
    await promptEvent.prompt()
    const choice = await promptEvent.userChoice
    if (choice.outcome === 'accepted') setPromptEvent(null)
  }

  return (
    <Button
      type="button"
      variant="accent"
      className="install-button"
      onClick={handleInstall}
    >
      Instalar app
    </Button>
  )
}
