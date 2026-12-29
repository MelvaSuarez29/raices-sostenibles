import { calcularResumenJardin } from '../../domain/index.js'

/**
 * Calcula el resumen actual de "Mi jardín" a partir del repositorio inyectado.
 */
export function obtenerResumenJardin(gardenRepository, hoy) {
  const plantas = gardenRepository.obtenerPlantas()
  const riegos = gardenRepository.obtenerRiegos()
  return calcularResumenJardin(plantas, riegos, hoy)
}
