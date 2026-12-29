import {
  diferenciaEnDias,
  evaluarRevisionSustrato,
  normalizarFechaIso,
} from '../entities/Planta.js'

/**
 * Agrupa los riegos de las últimas `numSemanas` semanas (incluyendo la actual).
 * @param {Array<{ fecha: string }>} riegos
 * @param {string} hoy
 * @param {number} [numSemanas]
 * @returns {Array<{ clave: string, etiqueta: string, inicio: string, fin: string, cantidad: number }>}
 */
export function agruparRiegosPorSemana(riegos = [], hoy, numSemanas = 6) {
  const hoyIso = normalizarFechaIso(hoy)
  const hoyMs = Date.parse(`${hoyIso}T00:00:00Z`)
  const hoyDia = new Date(hoyMs).getUTCDay() // 0 = domingo, 1 = lunes
  const desplazamientoLunes = hoyDia === 0 ? -6 : 1 - hoyDia
  const lunesActualMs = hoyMs + desplazamientoLunes * 86_400_000

  const semanas = []
  for (let i = numSemanas - 1; i >= 0; i -= 1) {
    const inicioMs = lunesActualMs - i * 7 * 86_400_000
    const finMs = inicioMs + 6 * 86_400_000
    const inicio = new Date(inicioMs).toISOString().slice(0, 10)
    const fin = new Date(finMs).toISOString().slice(0, 10)
    const [anio, mes, dia] = inicio.split('-')
    semanas.push({
      clave: inicio,
      etiqueta: `${dia}/${mes}`,
      tituloRango: `${dia}/${mes}/${anio} – ${fin.slice(8, 10)}/${fin.slice(5, 7)}`,
      inicio,
      fin,
      cantidad: 0,
    })
  }

  for (const riego of riegos) {
    const fecha = normalizarFechaIso(riego.fecha)
    const semana = semanas.find(
      (item) => fecha >= item.inicio && fecha <= item.fin,
    )
    if (semana) {
      semana.cantidad += 1
    }
  }

  return semanas
}

/**
 * Calcula las métricas del panel Resumen de "Mi jardín".
 * @param {Array<import('../entities/Planta.js').Planta>} plantas
 * @param {Array<import('../entities/Riego.js').Riego>} riegos
 * @param {string} hoy
 */
export function calcularResumenJardin(plantas = [], riegos = [], hoy) {
  const hoyIso = normalizarFechaIso(hoy)
  const mesActual = hoyIso.slice(0, 7)

  const revisionesPendientes = plantas.filter(
    (planta) => evaluarRevisionSustrato(planta, riegos, hoyIso).pendiente,
  )

  const riegosDelMes = riegos.filter((riego) => {
    const fecha = normalizarFechaIso(riego.fecha)
    return fecha.startsWith(mesActual) && diferenciaEnDias(fecha, hoyIso) >= 0
  }).length

  const riegosPorSemana = agruparRiegosPorSemana(riegos, hoyIso, 6)

  return {
    totalPlantas: plantas.length,
    revisionesPendientesHoy: revisionesPendientes.length,
    plantasPorRevisar: revisionesPendientes,
    riegosDelMes,
    totalRiegos: riegos.length,
    riegosPorSemana,
  }
}
