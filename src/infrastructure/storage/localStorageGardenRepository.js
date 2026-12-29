const PLANTAS_KEY = 'raiz-mi-jardin-plantas-v1'
const RIEGOS_KEY = 'raiz-mi-jardin-riegos-v1'

function leerArray(clave) {
  try {
    const raw = window.localStorage.getItem(clave)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function escribirArray(clave, datos) {
  try {
    window.localStorage.setItem(clave, JSON.stringify(datos))
    return true
  } catch {
    return false
  }
}

/**
 * Crea un repositorio de "Mi jardín" respaldado por localStorage.
 * Cumple el contrato: { obtenerPlantas, guardarPlantas, obtenerRiegos, guardarRiegos }.
 */
export function createLocalStorageGardenRepository() {
  return {
    obtenerPlantas: () => leerArray(PLANTAS_KEY),
    guardarPlantas: (plantas) => escribirArray(PLANTAS_KEY, plantas),
    obtenerRiegos: () => leerArray(RIEGOS_KEY),
    guardarRiegos: (riegos) => escribirArray(RIEGOS_KEY, riegos),
  }
}
