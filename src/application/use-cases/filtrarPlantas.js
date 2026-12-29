import { evaluarRevisionSustrato } from '../../domain/index.js'

/**
 * Filtra la colección de plantas según búsqueda textual, nivel de luz, ubicación y revisión pendiente.
 * @param {Array<import('../../domain/entities/Planta.js').Planta>} plantas
 * @param {{ busqueda?: string, luz?: string, ubicacion?: string, soloPendientes?: boolean, riegos?: Array<any>, hoy?: string }} filtros
 */
export function filtrarPlantas(
  plantas = [],
  {
    busqueda = '',
    luz = 'todas',
    ubicacion = 'todas',
    soloPendientes = false,
    riegos = [],
    hoy,
  } = {},
) {
  const termino = busqueda.trim().toLowerCase()

  return plantas.filter((planta) => {
    if (luz && luz !== 'todas' && planta.luz !== luz) {
      return false
    }

    if (
      ubicacion &&
      ubicacion !== 'todas' &&
      planta.ubicacion.toLowerCase() !== ubicacion.toLowerCase()
    ) {
      return false
    }

    if (soloPendientes && hoy) {
      const estado = evaluarRevisionSustrato(planta, riegos, hoy)
      if (!estado.pendiente) return false
    }

    if (termino) {
      const texto = `${planta.nombre} ${planta.especie} ${planta.ubicacion}`.toLowerCase()
      if (!texto.includes(termino)) return false
    }

    return true
  })
}
