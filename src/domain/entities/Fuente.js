/**
 * @typedef {Object} Fuente
 * @property {string} id
 * @property {string} organismo
 * @property {string} titulo
 * @property {string} url
 * @property {string} fechaConsulta
 * @property {string} tema
 * @property {string | null} [anio]
 * @property {string | null} [nota]
 * @property {string | null} [estadoVerificacion]
 */

export const TEMAS_FUENTE = Object.freeze([
  { id: 'todas', label: 'Todas' },
  { id: 'turberas', label: 'Turberas' },
  { id: 'biodiversidad', label: 'Biodiversidad' },
  { id: 'cuidados', label: 'Cuidados' },
  { id: 'compost', label: 'Compost' },
  { id: 'plagas', label: 'Plagas' },
  { id: 'mascotas', label: 'Mascotas' },
  { id: 'rhs', label: 'RHS' },
])

/**
 * Valida la estructura mínima de una fuente bibliográfica.
 * @param {Partial<Fuente>} datos
 * @returns {boolean}
 */
export function esFuenteValida(datos) {
  if (!datos || typeof datos !== 'object') return false
  if (!datos.id || !datos.organismo || !datos.titulo || !datos.url) return false
  return /^https?:\/\//i.test(String(datos.url))
}

/**
 * Normaliza una fuente en un objeto inmutable.
 * @param {Fuente} datos
 * @returns {Fuente}
 */
export function crearFuente(datos) {
  if (!esFuenteValida(datos)) {
    throw new Error(`Fuente inválida: ${datos?.id ?? 'sin id'}`)
  }

  return Object.freeze({
    id: String(datos.id),
    organismo: String(datos.organismo),
    titulo: String(datos.titulo),
    url: String(datos.url),
    fechaConsulta: String(datos.fechaConsulta ?? ''),
    tema: String(datos.tema ?? 'todas'),
    anio: datos.anio ? String(datos.anio) : null,
    nota: datos.nota ? String(datos.nota) : null,
    estadoVerificacion: datos.estadoVerificacion
      ? String(datos.estadoVerificacion)
      : null,
  })
}
