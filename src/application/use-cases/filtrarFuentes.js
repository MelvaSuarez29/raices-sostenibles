/**
 * Filtra las fuentes bibliográficas por tema y término de búsqueda.
 * @param {Array<import('../../domain/entities/Fuente.js').Fuente>} fuentes
 * @param {{ tema?: string, busqueda?: string }} filtros
 */
export function filtrarFuentes(
  fuentes = [],
  { tema = 'todas', busqueda = '' } = {},
) {
  const termino = busqueda.trim().toLowerCase()

  return fuentes.filter((fuente) => {
    if (tema && tema !== 'todas' && fuente.tema !== tema) {
      return false
    }

    if (termino) {
      const texto = `${fuente.id} ${fuente.organismo} ${fuente.titulo} ${fuente.tema} ${fuente.anio ?? ''}`.toLowerCase()
      if (!texto.includes(termino)) return false
    }

    return true
  })
}
