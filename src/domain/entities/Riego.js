import { normalizarFechaIso } from './Planta.js'

/**
 * @typedef {Object} Riego
 * @property {string} id
 * @property {string} plantaId
 * @property {string} fecha - Fecha ISO (YYYY-MM-DD).
 * @property {string} nota
 * @property {string} registradoEn - Marca ISO de registro.
 */

/**
 * Valida los datos de entrada de un riego.
 * @param {Partial<Riego>} datos
 * @returns {{ valido: boolean, errores: Record<string, string> }}
 */
export function validarRiego(datos = {}) {
  const errores = {}
  const plantaId = String(datos.plantaId ?? '').trim()
  const fecha = String(datos.fecha ?? '').trim()
  const nota = String(datos.nota ?? '').trim()

  if (!plantaId) {
    errores.plantaId = 'Selecciona una planta.'
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
    errores.fecha = 'Indica una fecha válida.'
  } else {
    const parsed = Date.parse(`${fecha}T00:00:00Z`)
    if (Number.isNaN(parsed)) {
      errores.fecha = 'La fecha indicada no es válida.'
    }
  }

  if (nota.length > 240) {
    errores.nota = 'La nota no puede superar los 240 caracteres.'
  }

  return { valido: Object.keys(errores).length === 0, errores }
}

/**
 * Crea una entidad Riego validada.
 * @param {Object} datos
 * @param {{ id: string, ahora?: string }} opciones
 * @returns {Riego}
 */
export function crearRiego(datos, { id, ahora } = {}) {
  const { valido, errores } = validarRiego(datos)
  if (!valido) {
    const primerError = Object.values(errores)[0]
    throw new Error(primerError || 'Datos de riego inválidos.')
  }

  return Object.freeze({
    id: String(id),
    plantaId: String(datos.plantaId).trim(),
    fecha: normalizarFechaIso(datos.fecha),
    nota: String(datos.nota ?? '').trim(),
    registradoEn: ahora ?? new Date().toISOString(),
  })
}

/**
 * Ordena una lista de riegos de más reciente a más antiguo.
 * @param {Riego[]} riegos
 * @returns {Riego[]}
 */
export function ordenarRiegosPorFecha(riegos = []) {
  return [...riegos].sort((a, b) => {
    if (a.fecha !== b.fecha) return a.fecha < b.fecha ? 1 : -1
    return (a.registradoEn ?? '') < (b.registradoEn ?? '') ? 1 : -1
  })
}
