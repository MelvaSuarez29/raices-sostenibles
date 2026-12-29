import { crearFuente } from '../../domain/index.js'
import sourcesData from '../data/sources.json'

/**
 * Crea un repositorio de fuentes bibliográficas respaldado por sources.json local.
 * Cumple el contrato: { obtenerFuentes, obtenerFuentePorId }.
 */
export function createJsonSourceRepository() {
  const fuentes = Object.freeze(sourcesData.map((item) => crearFuente(item)))
  const porId = new Map(fuentes.map((item) => [item.id, item]))

  return {
    obtenerFuentes: () => fuentes,
    obtenerFuentePorId: (id) => porId.get(id) ?? null,
  }
}
