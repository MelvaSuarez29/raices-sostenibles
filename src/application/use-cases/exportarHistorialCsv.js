import { generarCsvHistorial } from '../../domain/index.js'

/**
 * Exporta el historial de riegos como texto CSV.
 */
export function exportarHistorialCsv(gardenRepository) {
  const plantas = gardenRepository.obtenerPlantas()
  const riegos = gardenRepository.obtenerRiegos()
  return generarCsvHistorial(riegos, plantas)
}
