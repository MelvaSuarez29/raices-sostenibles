/**
 * @typedef {'baja' | 'media' | 'brillante' | 'sol-directo'} NivelLuz
 */

/**
 * @typedef {Object} Planta
 * @property {string} id
 * @property {string} nombre
 * @property {string} especie
 * @property {string} ubicacion
 * @property {NivelLuz} luz
 * @property {number | null} intervaloRevisionDias - Solo recordatorio para revisar el sustrato, nunca una orden de riego.
 * @property {string} creadaEn - Fecha ISO (YYYY-MM-DD).
 */

export const NIVELES_LUZ = Object.freeze([
  { id: 'baja', label: 'Poca luz' },
  { id: 'media', label: 'Luz media' },
  { id: 'brillante', label: 'Luz indirecta brillante' },
  { id: 'sol-directo', label: 'Sol directo' },
])

const LUZ_VALIDA = new Set(NIVELES_LUZ.map((nivel) => nivel.id))

/**
 * Normaliza una fecha a cadena YYYY-MM-DD en UTC para evitar desfases de zona horaria.
 * @param {string | Date} [fecha]
 * @returns {string}
 */
export function normalizarFechaIso(fecha) {
  if (typeof fecha === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(fecha.trim())) {
    return fecha.trim()
  }
  const date = fecha instanceof Date ? fecha : new Date()
  if (Number.isNaN(date.getTime())) {
    return new Date().toISOString().slice(0, 10)
  }
  return date.toISOString().slice(0, 10)
}

/**
 * Calcula la diferencia en días enteros entre dos fechas ISO (fechaB - fechaA).
 * @param {string} fechaA
 * @param {string} fechaB
 * @returns {number}
 */
export function diferenciaEnDias(fechaA, fechaB) {
  const a = Date.parse(`${normalizarFechaIso(fechaA)}T00:00:00Z`)
  const b = Date.parse(`${normalizarFechaIso(fechaB)}T00:00:00Z`)
  return Math.round((b - a) / 86_400_000)
}

/**
 * Valida los datos de entrada de una planta.
 * @param {Partial<Planta>} datos
 * @returns {{ valido: boolean, errores: Record<string, string> }}
 */
export function validarPlanta(datos = {}) {
  const errores = {}
  const nombre = String(datos.nombre ?? '').trim()
  const ubicacion = String(datos.ubicacion ?? '').trim()
  const luz = String(datos.luz ?? '').trim()

  if (!nombre) {
    errores.nombre = 'Escribe un nombre para tu planta.'
  } else if (nombre.length > 80) {
    errores.nombre = 'El nombre no puede superar los 80 caracteres.'
  }

  if (!ubicacion) {
    errores.ubicacion = 'Indica dónde está ubicada tu planta.'
  } else if (ubicacion.length > 80) {
    errores.ubicacion = 'La ubicación no puede superar los 80 caracteres.'
  }

  if (!LUZ_VALIDA.has(luz)) {
    errores.luz = 'Selecciona un nivel de luz válido.'
  }

  if (
    datos.intervaloRevisionDias !== null &&
    datos.intervaloRevisionDias !== undefined &&
    datos.intervaloRevisionDias !== ''
  ) {
    const intervalo = Number(datos.intervaloRevisionDias)
    if (!Number.isInteger(intervalo) || intervalo < 1 || intervalo > 90) {
      errores.intervaloRevisionDias =
        'Usa un número entero entre 1 y 90 días para el recordatorio de revisión.'
    }
  }

  return { valido: Object.keys(errores).length === 0, errores }
}

/**
 * Crea una nueva entidad Planta validada.
 * @param {Object} datos
 * @param {{ id: string, hoy?: string }} opciones
 * @returns {Planta}
 */
export function crearPlanta(datos, { id, hoy } = {}) {
  const { valido, errores } = validarPlanta(datos)
  if (!valido) {
    const primerError = Object.values(errores)[0]
    throw new Error(primerError || 'Datos de planta inválidos.')
  }

  const rawIntervalo = datos.intervaloRevisionDias
  const intervaloRevisionDias =
    rawIntervalo === null || rawIntervalo === undefined || rawIntervalo === ''
      ? null
      : Number(rawIntervalo)

  return Object.freeze({
    id: String(id),
    nombre: String(datos.nombre).trim(),
    especie: String(datos.especie ?? '').trim(),
    ubicacion: String(datos.ubicacion).trim(),
    luz: /** @type {NivelLuz} */ (String(datos.luz).trim()),
    intervaloRevisionDias,
    creadaEn: normalizarFechaIso(hoy),
  })
}

/**
 * Actualiza una entidad Planta existente preservando su id y fecha de creación.
 * @param {Planta} plantaActual
 * @param {Partial<Planta>} cambios
 * @returns {Planta}
 */
export function actualizarPlanta(plantaActual, cambios) {
  const fusion = {
    ...plantaActual,
    ...cambios,
  }
  return crearPlanta(fusion, { id: plantaActual.id, hoy: plantaActual.creadaEn })
}

/**
 * Devuelve la etiqueta legible del nivel de luz.
 * @param {string} luzId
 * @returns {string}
 */
export function etiquetaLuz(luzId) {
  return NIVELES_LUZ.find((nivel) => nivel.id === luzId)?.label ?? luzId
}

/**
 * Calcula la fecha del último riego registrado para una planta.
 * @param {string} plantaId
 * @param {Array<{ plantaId: string, fecha: string }>} riegos
 * @returns {string | null}
 */
export function obtenerFechaUltimoRiego(plantaId, riegos = []) {
  let ultima = null
  for (const riego of riegos) {
    if (riego.plantaId !== plantaId) continue
    const fecha = normalizarFechaIso(riego.fecha)
    if (!ultima || fecha > ultima) {
      ultima = fecha
    }
  }
  return ultima
}

/**
 * Determina si conviene recordar "revisa el sustrato" hoy.
 * El intervalo elegido por el usuario solo sirve como recordatorio de revisión,
 * nunca para ordenar regar.
 * @param {Planta} planta
 * @param {Array<{ plantaId: string, fecha: string }>} riegos
 * @param {string} hoy
 * @returns {{ pendiente: boolean, diasTranscurridos: number | null, mensaje: string }}
 */
export function evaluarRevisionSustrato(planta, riegos, hoy) {
  if (!planta.intervaloRevisionDias) {
    return {
      pendiente: false,
      diasTranscurridos: null,
      mensaje: 'Sin recordatorio configurado',
    }
  }

  const referencia =
    obtenerFechaUltimoRiego(planta.id, riegos) ?? planta.creadaEn
  const diasTranscurridos = Math.max(0, diferenciaEnDias(referencia, hoy))
  const pendiente = diasTranscurridos >= planta.intervaloRevisionDias

  return {
    pendiente,
    diasTranscurridos,
    mensaje: pendiente
      ? 'Revisa el sustrato hoy antes de decidir si regar'
      : `Próxima revisión en ${planta.intervaloRevisionDias - diasTranscurridos} día(s)`,
  }
}
