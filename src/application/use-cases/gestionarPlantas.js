import { actualizarPlanta, crearPlanta } from '../../domain/index.js'

/**
 * Agrega una planta usando el repositorio inyectado.
 */
export function agregarPlanta(gardenRepository, datos, { id, hoy }) {
  const actuales = gardenRepository.obtenerPlantas()
  const nueva = crearPlanta(datos, { id, hoy })
  const siguientes = [nueva, ...actuales]
  const guardado = gardenRepository.guardarPlantas(siguientes)
  return { planta: nueva, plantas: siguientes, guardado }
}

/**
 * Edita una planta existente usando el repositorio inyectado.
 */
export function editarPlanta(gardenRepository, id, cambios) {
  const actuales = gardenRepository.obtenerPlantas()
  const index = actuales.findIndex((item) => item.id === id)
  if (index === -1) {
    throw new Error('La planta que intentas editar no existe.')
  }
  const actualizada = actualizarPlanta(actuales[index], cambios)
  const siguientes = actuales.map((item, idx) =>
    idx === index ? actualizada : item,
  )
  const guardado = gardenRepository.guardarPlantas(siguientes)
  return { planta: actualizada, plantas: siguientes, guardado }
}

/**
 * Elimina una planta y opcionalmente sus riegos asociados.
 */
export function eliminarPlanta(gardenRepository, id, { eliminarRiegos = true } = {}) {
  const actuales = gardenRepository.obtenerPlantas()
  const siguientes = actuales.filter((item) => item.id !== id)
  const guardadoPlantas = gardenRepository.guardarPlantas(siguientes)

  let riegos = gardenRepository.obtenerRiegos()
  let guardadoRiegos = true
  if (eliminarRiegos) {
    riegos = riegos.filter((item) => item.plantaId !== id)
    guardadoRiegos = gardenRepository.guardarRiegos(riegos)
  }

  return {
    plantas: siguientes,
    riegos,
    guardado: guardadoPlantas && guardadoRiegos,
  }
}
