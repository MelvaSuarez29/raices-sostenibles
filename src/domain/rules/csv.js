import { ordenarRiegosPorFecha } from '../entities/Riego.js'

/**
 * Escapa un valor según RFC 4180 para exportación CSV segura.
 * También mitiga inyección de fórmulas en hojas de cálculo.
 * @param {unknown} valor
 * @returns {string}
 */
export function escaparCeldaCsv(valor) {
  let texto = String(valor ?? '')
  if (/^[=+\-@\t\r]/.test(texto)) {
    texto = `'${texto}`
  }
  const necesitaComillas = /[",\n\r;]/.test(texto)
  const escapado = texto.replace(/"/g, '""')
  return necesitaComillas ? `"${escapado}"` : escapado
}

/**
 * Genera un CSV (UTF-8 con BOM opcional fuera) del historial de riegos.
 * @param {Array<import('../entities/Riego.js').Riego>} riegos
 * @param {Array<import('../entities/Planta.js').Planta>} plantas
 * @returns {string}
 */
export function generarCsvHistorial(riegos = [], plantas = []) {
  const mapaPlantas = new Map(plantas.map((planta) => [planta.id, planta]))
  const encabezados = ['Fecha', 'Planta', 'Especie', 'Ubicación', 'Nota']
  const filas = ordenarRiegosPorFecha(riegos).map((riego) => {
    const planta = mapaPlantas.get(riego.plantaId)
    return [
      riego.fecha,
      planta?.nombre ?? 'Planta eliminada',
      planta?.especie ?? '',
      planta?.ubicacion ?? '',
      riego.nota ?? '',
    ]
      .map(escaparCeldaCsv)
      .join(',')
  })

  return [encabezados.map(escaparCeldaCsv).join(','), ...filas].join('\n')
}
