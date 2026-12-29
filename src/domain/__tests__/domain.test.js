import { describe, expect, it } from 'vitest'
import {
  actualizarPlanta,
  agruparRiegosPorSemana,
  calcularResumenJardin,
  crearFuente,
  crearPlanta,
  crearRiego,
  escaparCeldaCsv,
  evaluarRevisionSustrato,
  generarCsvHistorial,
  ordenarRiegosPorFecha,
  validarPlanta,
  validarRiego,
} from '../index.js'

describe('domain: Planta', () => {
  it('crea una planta válida e inmutable', () => {
    const planta = crearPlanta(
      {
        nombre: '  Monstera sala  ',
        especie: 'Monstera deliciosa',
        ubicacion: 'Sala',
        luz: 'brillante',
        intervaloRevisionDias: 7,
      },
      { id: 'p1', hoy: '2026-12-01' },
    )

    expect(planta).toEqual({
      id: 'p1',
      nombre: 'Monstera sala',
      especie: 'Monstera deliciosa',
      ubicacion: 'Sala',
      luz: 'brillante',
      intervaloRevisionDias: 7,
      creadaEn: '2026-12-01',
    })
    expect(Object.isFrozen(planta)).toBe(true)
  })

  it('rechaza datos inválidos con mensajes claros', () => {
    const resultado = validarPlanta({
      nombre: '',
      ubicacion: '',
      luz: 'invalida',
      intervaloRevisionDias: 0,
    })

    expect(resultado.valido).toBe(false)
    expect(resultado.errores.nombre).toBeTruthy()
    expect(resultado.errores.ubicacion).toBeTruthy()
    expect(resultado.errores.luz).toBeTruthy()
    expect(resultado.errores.intervaloRevisionDias).toBeTruthy()
  })

  it('actualiza una planta conservando id y creadaEn', () => {
    const inicial = crearPlanta(
      { nombre: 'Poto', especie: '', ubicacion: 'Estante', luz: 'media' },
      { id: 'p2', hoy: '2026-12-10' },
    )
    const editada = actualizarPlanta(inicial, {
      ubicacion: 'Balcón',
      intervaloRevisionDias: 5,
    })

    expect(editada.id).toBe('p2')
    expect(editada.creadaEn).toBe('2026-12-10')
    expect(editada.ubicacion).toBe('Balcón')
    expect(editada.intervaloRevisionDias).toBe(5)
  })

  it('evalúa revisión de sustrato sin ordenar regar', () => {
    const planta = crearPlanta(
      {
        nombre: 'Sansevieria',
        ubicacion: 'Dormitorio',
        luz: 'baja',
        intervaloRevisionDias: 10,
      },
      { id: 'p3', hoy: '2026-12-01' },
    )

    const sinRiegos = evaluarRevisionSustrato(planta, [], '2026-12-12')
    expect(sinRiegos.pendiente).toBe(true)
    expect(sinRiegos.mensaje.toLowerCase()).toContain('revisa el sustrato')

    const conRiegoReciente = evaluarRevisionSustrato(
      planta,
      [{ plantaId: 'p3', fecha: '2026-12-10' }],
      '2026-12-12',
    )
    expect(conRiegoReciente.pendiente).toBe(false)
    expect(conRiegoReciente.diasTranscurridos).toBe(2)
  })
})

describe('domain: Riego', () => {
  it('valida y ordena riegos de más reciente a más antiguo', () => {
    expect(validarRiego({ plantaId: '', fecha: 'no-fecha' }).valido).toBe(false)

    const r1 = crearRiego(
      { plantaId: 'p1', fecha: '2026-12-10', nota: 'Sustrato seco' },
      { id: 'r1', ahora: '2026-12-10T10:00:00Z' },
    )
    const r2 = crearRiego(
      { plantaId: 'p1', fecha: '2026-12-20', nota: 'Buen drenaje' },
      { id: 'r2', ahora: '2026-12-20T09:00:00Z' },
    )

    const ordenados = ordenarRiegosPorFecha([r1, r2])
    expect(ordenados.map((item) => item.id)).toEqual(['r2', 'r1'])
  })
})

describe('domain: Fuente', () => {
  it('valida URLs http/https y congela la entidad', () => {
    const fuente = crearFuente({
      id: 'F1',
      organismo: 'FAO',
      titulo: 'Turberas',
      url: 'https://www.fao.org/peatlands/overview/es',
      fechaConsulta: '29-12-2026',
      tema: 'turberas',
    })
    expect(Object.isFrozen(fuente)).toBe(true)
    expect(() =>
      crearFuente({
        id: 'X',
        organismo: 'Org',
        titulo: 'Bad',
        url: 'javascript:alert(1)',
      }),
    ).toThrow()
  })
})

describe('domain: resumen y CSV', () => {
  it('calcula métricas y agrupa riegos por semana', () => {
    const p1 = crearPlanta(
      {
        nombre: 'Monstera',
        ubicacion: 'Sala',
        luz: 'brillante',
        intervaloRevisionDias: 5,
      },
      { id: 'p1', hoy: '2026-12-01' },
    )
    const riegos = [
      crearRiego(
        { plantaId: 'p1', fecha: '2026-12-22', nota: 'OK' },
        { id: 'r1', ahora: '2026-12-22T10:00:00Z' },
      ),
      crearRiego(
        { plantaId: 'p1', fecha: '2026-12-29', nota: 'OK' },
        { id: 'r2', ahora: '2026-12-29T10:00:00Z' },
      ),
    ]

    const semanas = agruparRiegosPorSemana(riegos, '2026-12-29', 4)
    expect(semanas).toHaveLength(4)
    expect(semanas.reduce((acc, s) => acc + s.cantidad, 0)).toBe(2)

    const resumen = calcularResumenJardin([p1], riegos, '2026-12-29')
    expect(resumen.totalPlantas).toBe(1)
    expect(resumen.riegosDelMes).toBe(2)
    expect(resumen.revisionesPendientesHoy).toBe(0)
  })

  it('escapa celdas CSV y previene inyección de fórmulas', () => {
    expect(escaparCeldaCsv('=SUM(A1:A2)')).toBe("'=SUM(A1:A2)")
    expect(escaparCeldaCsv('nota, con "comillas"')).toBe('"nota, con ""comillas"""')

    const p1 = crearPlanta(
      {
        nombre: 'Albahaca',
        especie: 'Ocimum basilicum',
        ubicacion: 'Balcón',
        luz: 'sol-directo',
      },
      { id: 'p1', hoy: '2026-12-01' },
    )
    const r1 = crearRiego(
      { plantaId: 'p1', fecha: '2026-12-28', nota: 'Hojas firmes, tierra seca' },
      { id: 'r1', ahora: '2026-12-28T10:00:00Z' },
    )

    const csv = generarCsvHistorial([r1], [p1])
    expect(csv).toContain('Fecha,Planta,Especie,Ubicación,Nota')
    expect(csv).toContain('2026-12-28,Albahaca,Ocimum basilicum,Balcón,"Hojas firmes, tierra seca"')
  })
})
