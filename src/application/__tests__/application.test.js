import { describe, expect, it } from 'vitest'
import {
  agregarPlanta,
  editarPlanta,
  eliminarPlanta,
  eliminarRiego,
  exportarHistorialCsv,
  filtrarFuentes,
  filtrarPlantas,
  obtenerResumenJardin,
  registrarRiego,
} from '../index.js'

function createMemoryGardenRepository(initialPlantas = [], initialRiegos = []) {
  let plantas = [...initialPlantas]
  let riegos = [...initialRiegos]

  return {
    obtenerPlantas: () => [...plantas],
    guardarPlantas: (next) => {
      plantas = [...next]
      return true
    },
    obtenerRiegos: () => [...riegos],
    guardarRiegos: (next) => {
      riegos = [...next]
      return true
    },
  }
}

describe('application: casos de uso de Mi jardín', () => {
  it('permite agregar, editar, filtrar y eliminar plantas', () => {
    const repo = createMemoryGardenRepository()

    const { planta: p1 } = agregarPlanta(
      repo,
      {
        nombre: 'Monstera',
        especie: 'Monstera deliciosa',
        ubicacion: 'Sala',
        luz: 'brillante',
        intervaloRevisionDias: 7,
      },
      { id: 'p1', hoy: '2026-12-01' },
    )

    agregarPlanta(
      repo,
      {
        nombre: 'Sansevieria',
        especie: 'Dracaena trifasciata',
        ubicacion: 'Dormitorio',
        luz: 'baja',
        intervaloRevisionDias: 14,
      },
      { id: 'p2', hoy: '2026-12-01' },
    )

    expect(repo.obtenerPlantas()).toHaveLength(2)

    editarPlanta(repo, p1.id, { ubicacion: 'Estudio' })
    expect(repo.obtenerPlantas().find((item) => item.id === 'p1')?.ubicacion).toBe(
      'Estudio',
    )

    const porLuz = filtrarPlantas(repo.obtenerPlantas(), { luz: 'baja' })
    expect(porLuz.map((item) => item.id)).toEqual(['p2'])

    const porTexto = filtrarPlantas(repo.obtenerPlantas(), { busqueda: 'estudio' })
    expect(porTexto.map((item) => item.id)).toEqual(['p1'])

    const pendientes = filtrarPlantas(repo.obtenerPlantas(), {
      soloPendientes: true,
      riegos: [],
      hoy: '2026-12-10',
    })
    expect(pendientes.map((item) => item.id)).toEqual(['p1'])

    registrarRiego(
      repo,
      { plantaId: 'p1', fecha: '2026-12-09', nota: 'Sustrato seco al tacto' },
      { id: 'r1', ahora: '2026-12-09T10:00:00Z' },
    )

    const trasEliminar = eliminarPlanta(repo, 'p1')
    expect(trasEliminar.plantas.map((item) => item.id)).toEqual(['p2'])
    expect(trasEliminar.riegos).toHaveLength(0)
  })

  it('registra y elimina riegos, genera resumen y exporta CSV', () => {
    const repo = createMemoryGardenRepository()

    expect(() =>
      registrarRiego(
        repo,
        { plantaId: 'no-existe', fecha: '2026-12-29', nota: '' },
        { id: 'r0', ahora: '2026-12-29T10:00:00Z' },
      ),
    ).toThrow()

    agregarPlanta(
      repo,
      {
        nombre: 'Albahaca',
        especie: 'Ocimum basilicum',
        ubicacion: 'Balcón',
        luz: 'sol-directo',
        intervaloRevisionDias: 2,
      },
      { id: 'p1', hoy: '2026-12-20' },
    )

    registrarRiego(
      repo,
      { plantaId: 'p1', fecha: '2026-12-28', nota: 'Riego ligero' },
      { id: 'r1', ahora: '2026-12-28T08:00:00Z' },
    )

    const resumen = obtenerResumenJardin(repo, '2026-12-29')
    expect(resumen.totalPlantas).toBe(1)
    expect(resumen.riegosDelMes).toBe(1)
    expect(resumen.revisionesPendientesHoy).toBe(0)

    const csv = exportarHistorialCsv(repo)
    expect(csv).toContain('Albahaca')
    expect(csv).toContain('Riego ligero')

    eliminarRiego(repo, 'r1')
    expect(repo.obtenerRiegos()).toHaveLength(0)
  })
})

describe('application: filtrarFuentes', () => {
  const fuentes = [
    {
      id: 'F1',
      organismo: 'FAO',
      titulo: 'Turberas',
      tema: 'turberas',
      anio: null,
    },
    {
      id: 'F4',
      organismo: 'Primicias (estudio del Inabio)',
      titulo: 'Abejas en Quito',
      tema: 'biodiversidad',
      anio: null,
    },
    {
      id: 'RHS1',
      organismo: 'Royal Horticultural Society (RHS)',
      titulo: 'Cuidados de interior',
      tema: 'rhs',
      anio: null,
    },
  ]

  it('filtra por tema y término de búsqueda', () => {
    expect(filtrarFuentes(fuentes, { tema: 'turberas' })).toHaveLength(1)
    expect(filtrarFuentes(fuentes, { busqueda: 'inabio' })[0].id).toBe('F4')
    expect(filtrarFuentes(fuentes, { tema: 'todas', busqueda: 'rhs' })[0].id).toBe(
      'RHS1',
    )
  })
})
