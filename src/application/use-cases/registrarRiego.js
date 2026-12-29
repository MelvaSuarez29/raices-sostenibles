import { crearRiego, ordenarRiegosPorFecha } from '../../domain/index.js'

/**
 * Registra un nuevo riego asociado a una planta existente.
 */
export function registrarRiego(gardenRepository, datos, { id, ahora }) {
  const plantas = gardenRepository.obtenerPlantas()
  const existePlanta = plantas.some((planta) => planta.id === datos.plantaId)
  if (!existePlanta) {
    throw new Error('Selecciona una planta registrada para anotar el riego.')
  }

  const actuales = gardenRepository.obtenerRiegos()
  const nuevo = crearRiego(datos, { id, ahora })
  const siguientes = ordenarRiegosPorFecha([nuevo, ...actuales])
  const guardado = gardenRepository.guardarRiegos(siguientes)
  return { riego: nuevo, riegos: siguientes, guardado }
}

/**
 * Elimina una entrada del historial de riegos.
 */
export function eliminarRiego(gardenRepository, id) {
  const actuales = gardenRepository.obtenerRiegos()
  const siguientes = actuales.filter((item) => item.id !== id)
  const guardado = gardenRepository.guardarRiegos(siguientes)
  return { riegos: siguientes, guardado }
}
