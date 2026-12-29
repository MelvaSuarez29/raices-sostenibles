import { useCallback, useMemo, useState } from 'react'
import {
  calcularResumenJardin,
  normalizarFechaIso,
  ordenarRiegosPorFecha,
} from '../../domain/index.js'
import {
  agregarPlanta as agregarPlantaUseCase,
  editarPlanta as editarPlantaUseCase,
  eliminarPlanta as eliminarPlantaUseCase,
} from '../use-cases/gestionarPlantas.js'
import {
  eliminarRiego as eliminarRiegoUseCase,
  registrarRiego as registrarRiegoUseCase,
} from '../use-cases/registrarRiego.js'
import { exportarHistorialCsv } from '../use-cases/exportarHistorialCsv.js'

function generarId(prefijo) {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefijo}-${crypto.randomUUID()}`
  }
  return `${prefijo}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

/**
 * Hook de aplicación para gestionar "Mi jardín" con un repositorio inyectado.
 */
export function useMiJardin(gardenRepository, { getNow } = {}) {
  const getHoy = useCallback(
    () => normalizarFechaIso(getNow ? getNow() : new Date()),
    [getNow],
  )
  const hoy = getHoy()

  const [plantas, setPlantas] = useState(() =>
    gardenRepository.obtenerPlantas(),
  )
  const [riegos, setRiegos] = useState(() =>
    ordenarRiegosPorFecha(gardenRepository.obtenerRiegos()),
  )
  const [errorAlmacenamiento, setErrorAlmacenamiento] = useState(false)

  const agregarPlanta = useCallback(
    (datos) => {
      const resultado = agregarPlantaUseCase(gardenRepository, datos, {
        id: generarId('planta'),
        hoy: getHoy(),
      })
      setPlantas(resultado.plantas)
      setErrorAlmacenamiento(!resultado.guardado)
      return resultado.planta
    },
    [gardenRepository, getHoy],
  )

  const editarPlanta = useCallback(
    (id, cambios) => {
      const resultado = editarPlantaUseCase(gardenRepository, id, cambios)
      setPlantas(resultado.plantas)
      setErrorAlmacenamiento(!resultado.guardado)
      return resultado.planta
    },
    [gardenRepository],
  )

  const eliminarPlanta = useCallback(
    (id) => {
      const resultado = eliminarPlantaUseCase(gardenRepository, id)
      setPlantas(resultado.plantas)
      setRiegos(ordenarRiegosPorFecha(resultado.riegos))
      setErrorAlmacenamiento(!resultado.guardado)
    },
    [gardenRepository],
  )

  const registrarRiego = useCallback(
    (datos) => {
      const resultado = registrarRiegoUseCase(gardenRepository, datos, {
        id: generarId('riego'),
        ahora: new Date().toISOString(),
      })
      setRiegos(resultado.riegos)
      setErrorAlmacenamiento(!resultado.guardado)
      return resultado.riego
    },
    [gardenRepository],
  )

  const eliminarRiego = useCallback(
    (id) => {
      const resultado = eliminarRiegoUseCase(gardenRepository, id)
      setRiegos(ordenarRiegosPorFecha(resultado.riegos))
      setErrorAlmacenamiento(!resultado.guardado)
    },
    [gardenRepository],
  )

  const generarCsv = useCallback(
    () => exportarHistorialCsv(gardenRepository),
    [gardenRepository],
  )

  const resumen = useMemo(
    () => calcularResumenJardin(plantas, riegos, hoy),
    [plantas, riegos, hoy],
  )

  const ubicacionesDisponibles = useMemo(() => {
    const unicas = new Set(plantas.map((planta) => planta.ubicacion).filter(Boolean))
    return Array.from(unicas).sort((a, b) => a.localeCompare(b, 'es'))
  }, [plantas])

  return {
    hoy,
    plantas,
    riegos,
    resumen,
    ubicacionesDisponibles,
    errorAlmacenamiento,
    agregarPlanta,
    editarPlanta,
    eliminarPlanta,
    registrarRiego,
    eliminarRiego,
    generarCsv,
  }
}
