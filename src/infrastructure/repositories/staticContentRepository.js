import * as content from '../data/content.js'

/**
 * Expone el contenido editorial estático a través de un repositorio
 * para que presentation no importe archivos de datos directamente.
 */
export function createStaticContentRepository() {
  return {
    obtenerContenido: () => content,
  }
}
