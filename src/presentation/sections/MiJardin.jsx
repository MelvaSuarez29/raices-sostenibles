import { useMemo, useState } from 'react'
import {
  evaluarRevisionSustrato,
  etiquetaLuz,
  NIVELES_LUZ,
  validarPlanta,
  validarRiego,
} from '../../domain/index.js'
import { filtrarPlantas, useMiJardin } from '../../application/index.js'
import AnimatedTitle from '../components/AnimatedTitle.jsx'
import Button from '../components/Button.jsx'
import Tabs from '../components/Tabs.jsx'
import './MiJardin.css'

const FORM_VACIO = {
  nombre: '',
  especie: '',
  ubicacion: '',
  luz: 'brillante',
  intervaloRevisionDias: '',
}

function descargarCsv(contenidoCsv, fechaIso) {
  const blob = new Blob([`\uFEFF${contenidoCsv}`], {
    type: 'text/csv;charset=utf-8;',
  })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `raiz-historial-riegos-${fechaIso}.csv`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

function WeeklyWateringChart({ semanas }) {
  const maxValor = Math.max(1, ...semanas.map((semana) => semana.cantidad))
  const total = semanas.reduce((acc, s) => acc + s.cantidad, 0)

  return (
    <div className="jardin-chart-card">
      <div className="jardin-chart-card__header">
        <h3>Riegos por semana (últimas 6 semanas)</h3>
        <span className="badge">{total} registrados</span>
      </div>

      <div
        className="jardin-chart"
        role="img"
        aria-label={`Gráfico de barras de riegos por semana. Total de ${total} riegos en las últimas 6 semanas. Consulta la tabla inferior para ver el detalle.`}
      >
        {semanas.map((semana) => {
          const alturaPct =
            semana.cantidad === 0
              ? 0
              : Math.max(12, Math.round((semana.cantidad / maxValor) * 100))
          return (
            <div key={semana.clave} className="jardin-chart__col">
              <span className="jardin-chart__value">{semana.cantidad}</span>
              <div className="jardin-chart__track">
                <div
                  className="jardin-chart__bar"
                  style={{ height: `${alturaPct}%` }}
                  title={`${semana.tituloRango}: ${semana.cantidad} riego(s)`}
                />
              </div>
              <span className="jardin-chart__label">{semana.etiqueta}</span>
            </div>
          )
        })}
      </div>

      <div className="data-table-wrap">
        <table className="data-table">
          <caption className="sr-only">
            Alternativa en tabla de riegos por semana
          </caption>
          <thead>
            <tr>
              <th scope="col">Semana</th>
              <th scope="col">Riegos registrados</th>
            </tr>
          </thead>
          <tbody>
            {semanas.map((semana) => (
              <tr key={semana.clave}>
                <th scope="row">{semana.tituloRango}</th>
                <td>{semana.cantidad}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default function MiJardin({ copy, gardenRepository }) {
  const {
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
  } = useMiJardin(gardenRepository)

  const [tabActiva, setTabActiva] = useState('resumen')
  const [mostrarForm, setMostrarForm] = useState(false)
  const [editandoId, setEditandoId] = useState(null)
  const [formPlanta, setFormPlanta] = useState(FORM_VACIO)
  const [erroresPlanta, setErroresPlanta] = useState({})

  const [busqueda, setBusqueda] = useState('')
  const [filtroLuz, setFiltroLuz] = useState('todas')
  const [filtroUbicacion, setFiltroUbicacion] = useState('todas')
  const [soloPendientes, setSoloPendientes] = useState(false)

  const [formRiego, setFormRiego] = useState({
    plantaId: '',
    fecha: hoy,
    nota: '',
  })
  const [erroresRiego, setErroresRiego] = useState({})
  const [mensajeFeedback, setMensajeFeedback] = useState('')

  const plantasPorId = useMemo(
    () => new Map(plantas.map((planta) => [planta.id, planta])),
    [plantas],
  )

  const plantasFiltradas = useMemo(
    () =>
      filtrarPlantas(plantas, {
        busqueda,
        luz: filtroLuz,
        ubicacion: filtroUbicacion,
        soloPendientes,
        riegos,
        hoy,
      }),
    [plantas, busqueda, filtroLuz, filtroUbicacion, soloPendientes, riegos, hoy],
  )

  const abrirPrimeraPlanta = () => {
    setEditandoId(null)
    setFormPlanta(FORM_VACIO)
    setErroresPlanta({})
    setMostrarForm(true)
    setTabActiva('plantas')
  }

  const anunciar = (texto) => {
    setMensajeFeedback(texto)
    window.setTimeout(() => setMensajeFeedback(''), 3500)
  }

  const handleSubmitPlanta = (event) => {
    event.preventDefault()
    const validacion = validarPlanta(formPlanta)
    if (!validacion.valido) {
      setErroresPlanta(validacion.errores)
      return
    }
    setErroresPlanta({})

    if (editandoId) {
      editarPlanta(editandoId, formPlanta)
      anunciar('Planta actualizada.')
    } else {
      const nueva = agregarPlanta(formPlanta)
      if (!formRiego.plantaId) {
        setFormRiego((prev) => ({ ...prev, plantaId: nueva.id }))
      }
      anunciar('Planta agregada a tu jardín.')
    }

    setFormPlanta(FORM_VACIO)
    setEditandoId(null)
    setMostrarForm(false)
  }

  const iniciarEdicion = (planta) => {
    setEditandoId(planta.id)
    setFormPlanta({
      nombre: planta.nombre,
      especie: planta.especie,
      ubicacion: planta.ubicacion,
      luz: planta.luz,
      intervaloRevisionDias: planta.intervaloRevisionDias ?? '',
    })
    setErroresPlanta({})
    setMostrarForm(true)
    setTabActiva('plantas')
  }

  const handleEliminarPlanta = (planta) => {
    eliminarPlanta(planta.id)
    if (formRiego.plantaId === planta.id) {
      setFormRiego((prev) => ({ ...prev, plantaId: '' }))
    }
    anunciar(`Se eliminó "${planta.nombre}".`)
  }

  const handleRiegoRapido = (plantaId) => {
    registrarRiego({
      plantaId,
      fecha: hoy,
      nota: 'Registrado tras revisar el sustrato',
    })
    anunciar('Riego registrado en el historial.')
  }

  const handleSubmitRiego = (event) => {
    event.preventDefault()
    const validacion = validarRiego(formRiego)
    if (!validacion.valido) {
      setErroresRiego(validacion.errores)
      return
    }
    setErroresRiego({})
    registrarRiego(formRiego)
    setFormRiego((prev) => ({ ...prev, nota: '', fecha: hoy }))
    anunciar('Riego agregado al historial.')
  }

  const handleExportarCsv = () => {
    const csv = generarCsv()
    descargarCsv(csv, hoy)
    anunciar('Historial exportado en CSV.')
  }

  const emptyState = (
    <div className="jardin-empty">
      <h3>{copy.emptyTitle}</h3>
      <p>{copy.emptyText}</p>
      <Button type="button" variant="primary" onClick={abrirPrimeraPlanta}>
        {copy.emptyCta}
      </Button>
    </div>
  )

  const resumenContent =
    plantas.length === 0 ? (
      emptyState
    ) : (
      <div className="jardin-resumen">
        <div className="jardin-kpis">
          <article className="jardin-kpi">
            <p className="jardin-kpi__label">Plantas registradas</p>
            <p className="jardin-kpi__value">{resumen.totalPlantas}</p>
          </article>
          <article className="jardin-kpi">
            <p className="jardin-kpi__label">Revisiones pendientes hoy</p>
            <p className="jardin-kpi__value">
              {resumen.revisionesPendientesHoy}
            </p>
            <p className="jardin-kpi__hint">
              Recordatorio para revisar el sustrato
            </p>
          </article>
          <article className="jardin-kpi">
            <p className="jardin-kpi__label">Riegos del mes</p>
            <p className="jardin-kpi__value">{resumen.riegosDelMes}</p>
          </article>
        </div>

        {resumen.plantasPorRevisar.length > 0 && (
          <div className="jardin-alert">
            <h3>Revisa el sustrato hoy</h3>
            <p>
              Antes de regar, comprueba la humedad real en:{' '}
              <strong>
                {resumen.plantasPorRevisar.map((item) => item.nombre).join(', ')}
              </strong>
              .
            </p>
          </div>
        )}

        <WeeklyWateringChart semanas={resumen.riegosPorSemana} />
      </div>
    )

  const plantasContent = (
    <div className="jardin-plantas">
      <div className="jardin-toolbar">
        <div className="jardin-filters">
          <div className="field">
            <label htmlFor="jardin-busqueda">Buscar</label>
            <input
              id="jardin-busqueda"
              type="search"
              className="input"
              placeholder="Nombre, especie o ubicación…"
              value={busqueda}
              onChange={(event) => setBusqueda(event.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="jardin-filtro-luz">Luz</label>
            <select
              id="jardin-filtro-luz"
              className="select"
              value={filtroLuz}
              onChange={(event) => setFiltroLuz(event.target.value)}
            >
              <option value="todas">Todas</option>
              {NIVELES_LUZ.map((nivel) => (
                <option key={nivel.id} value={nivel.id}>
                  {nivel.label}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="jardin-filtro-ubicacion">Ubicación</label>
            <select
              id="jardin-filtro-ubicacion"
              className="select"
              value={filtroUbicacion}
              onChange={(event) => setFiltroUbicacion(event.target.value)}
            >
              <option value="todas">Todas</option>
              {ubicacionesDisponibles.map((ubicacion) => (
                <option key={ubicacion} value={ubicacion}>
                  {ubicacion}
                </option>
              ))}
            </select>
          </div>

          <label className="jardin-check">
            <input
              type="checkbox"
              checked={soloPendientes}
              onChange={(event) => setSoloPendientes(event.target.checked)}
            />
            <span>Solo revisiones pendientes hoy</span>
          </label>
        </div>

        <Button
          type="button"
          variant="primary"
          onClick={() => {
            if (mostrarForm && !editandoId) {
              setMostrarForm(false)
            } else {
              setEditandoId(null)
              setFormPlanta(FORM_VACIO)
              setErroresPlanta({})
              setMostrarForm(true)
            }
          }}
        >
          {mostrarForm && !editandoId ? 'Cerrar formulario' : '+ Agregar planta'}
        </Button>
      </div>

      {mostrarForm && (
        <form
          className="jardin-form"
          onSubmit={handleSubmitPlanta}
          noValidate
        >
          <h3>{editandoId ? 'Editar planta' : 'Nueva planta'}</h3>
          <p className="field-hint">{copy.notaIntervalo}</p>

          <div className="jardin-form__grid">
            <div className="field">
              <label htmlFor="planta-nombre">Nombre *</label>
              <input
                id="planta-nombre"
                type="text"
                className="input"
                value={formPlanta.nombre}
                onChange={(event) =>
                  setFormPlanta((prev) => ({
                    ...prev,
                    nombre: event.target.value,
                  }))
                }
                placeholder="Ej. Monstera de la sala"
                required
              />
              {erroresPlanta.nombre && (
                <span className="field-error">{erroresPlanta.nombre}</span>
              )}
            </div>

            <div className="field">
              <label htmlFor="planta-especie">Especie (opcional)</label>
              <input
                id="planta-especie"
                type="text"
                className="input"
                value={formPlanta.especie}
                onChange={(event) =>
                  setFormPlanta((prev) => ({
                    ...prev,
                    especie: event.target.value,
                  }))
                }
                placeholder="Ej. Monstera deliciosa"
              />
            </div>

            <div className="field">
              <label htmlFor="planta-ubicacion">Ubicación *</label>
              <input
                id="planta-ubicacion"
                type="text"
                className="input"
                value={formPlanta.ubicacion}
                onChange={(event) =>
                  setFormPlanta((prev) => ({
                    ...prev,
                    ubicacion: event.target.value,
                  }))
                }
                placeholder="Ej. Balcón, Sala"
                required
              />
              {erroresPlanta.ubicacion && (
                <span className="field-error">{erroresPlanta.ubicacion}</span>
              )}
            </div>

            <div className="field">
              <label htmlFor="planta-luz">Luz *</label>
              <select
                id="planta-luz"
                className="select"
                value={formPlanta.luz}
                onChange={(event) =>
                  setFormPlanta((prev) => ({
                    ...prev,
                    luz: event.target.value,
                  }))
                }
              >
                {NIVELES_LUZ.map((nivel) => (
                  <option key={nivel.id} value={nivel.id}>
                    {nivel.label}
                  </option>
                ))}
              </select>
              {erroresPlanta.luz && (
                <span className="field-error">{erroresPlanta.luz}</span>
              )}
            </div>

            <div className="field">
              <label htmlFor="planta-intervalo">
                Recordatorio para revisar el sustrato (días, opcional)
              </label>
              <input
                id="planta-intervalo"
                type="number"
                min="1"
                max="90"
                step="1"
                className="input"
                value={formPlanta.intervaloRevisionDias}
                onChange={(event) =>
                  setFormPlanta((prev) => ({
                    ...prev,
                    intervaloRevisionDias: event.target.value,
                  }))
                }
                placeholder="Ej. 7"
              />
              <span className="field-hint">
                Solo te recuerda revisar la humedad; nunca ordena regar.
              </span>
              {erroresPlanta.intervaloRevisionDias && (
                <span className="field-error">
                  {erroresPlanta.intervaloRevisionDias}
                </span>
              )}
            </div>
          </div>

          <div className="jardin-form__actions">
            <Button type="submit" variant="primary">
              {editandoId ? 'Guardar cambios' : 'Guardar planta'}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setMostrarForm(false)
                setEditandoId(null)
                setErroresPlanta({})
              }}
            >
              Cancelar
            </Button>
          </div>
        </form>
      )}

      {plantas.length === 0 ? (
        !mostrarForm && emptyState
      ) : plantasFiltradas.length === 0 ? (
        <div className="jardin-empty jardin-empty--compact">
          <p>Ninguna planta coincide con los filtros actuales.</p>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => {
              setBusqueda('')
              setFiltroLuz('todas')
              setFiltroUbicacion('todas')
              setSoloPendientes(false)
            }}
          >
            Limpiar filtros
          </Button>
        </div>
      ) : (
        <div className="jardin-list">
          {plantasFiltradas.map((planta) => {
            const revision = evaluarRevisionSustrato(planta, riegos, hoy)
            return (
              <article key={planta.id} className="jardin-plant-card">
                <div className="jardin-plant-card__head">
                  <div>
                    <h3>{planta.nombre}</h3>
                    {planta.especie && (
                      <p className="jardin-plant-card__species">
                        {planta.especie}
                      </p>
                    )}
                  </div>
                  <span
                    className={`badge${revision.pendiente ? ' badge--warning' : ''}`}
                  >
                    {revision.pendiente
                      ? 'Revisar sustrato'
                      : 'Al día'}
                  </span>
                </div>

                <dl className="jardin-plant-card__meta">
                  <div>
                    <dt>Ubicación</dt>
                    <dd>{planta.ubicacion}</dd>
                  </div>
                  <div>
                    <dt>Luz</dt>
                    <dd>{etiquetaLuz(planta.luz)}</dd>
                  </div>
                  <div>
                    <dt>Recordatorio</dt>
                    <dd>
                      {planta.intervaloRevisionDias
                        ? `Cada ${planta.intervaloRevisionDias} días — ${revision.mensaje}`
                        : revision.mensaje}
                    </dd>
                  </div>
                </dl>

                <div className="jardin-plant-card__actions">
                  <Button
                    type="button"
                    variant="accent"
                    size="sm"
                    onClick={() => handleRiegoRapido(planta.id)}
                  >
                    Registrar riego hoy
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => iniciarEdicion(planta)}
                  >
                    Editar
                  </Button>
                  <Button
                    type="button"
                    variant="danger"
                    size="sm"
                    onClick={() => handleEliminarPlanta(planta)}
                  >
                    Eliminar
                  </Button>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )

  const historialContent = (
    <div className="jardin-historial">
      {plantas.length === 0 ? (
        emptyState
      ) : (
        <>
          <form
            className="jardin-form"
            onSubmit={handleSubmitRiego}
            noValidate
          >
            <div className="jardin-historial__head">
              <h3>Registrar riego</h3>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={handleExportarCsv}
                disabled={riegos.length === 0}
              >
                Exportar CSV
              </Button>
            </div>

            <div className="jardin-form__grid">
              <div className="field">
                <label htmlFor="riego-planta">Planta *</label>
                <select
                  id="riego-planta"
                  className="select"
                  value={formRiego.plantaId}
                  onChange={(event) =>
                    setFormRiego((prev) => ({
                      ...prev,
                      plantaId: event.target.value,
                    }))
                  }
                  required
                >
                  <option value="">Selecciona una planta</option>
                  {plantas.map((planta) => (
                    <option key={planta.id} value={planta.id}>
                      {planta.nombre}
                    </option>
                  ))}
                </select>
                {erroresRiego.plantaId && (
                  <span className="field-error">{erroresRiego.plantaId}</span>
                )}
              </div>

              <div className="field">
                <label htmlFor="riego-fecha">Fecha *</label>
                <input
                  id="riego-fecha"
                  type="date"
                  className="input"
                  value={formRiego.fecha}
                  onChange={(event) =>
                    setFormRiego((prev) => ({
                      ...prev,
                      fecha: event.target.value,
                    }))
                  }
                  required
                />
                {erroresRiego.fecha && (
                  <span className="field-error">{erroresRiego.fecha}</span>
                )}
              </div>

              <div className="field jardin-field--full">
                <label htmlFor="riego-nota">Nota (opcional)</label>
                <textarea
                  id="riego-nota"
                  className="textarea"
                  value={formRiego.nota}
                  onChange={(event) =>
                    setFormRiego((prev) => ({
                      ...prev,
                      nota: event.target.value,
                    }))
                  }
                  placeholder="Ej. Sustrato seco a 3 cm; buen drenaje."
                />
                {erroresRiego.nota && (
                  <span className="field-error">{erroresRiego.nota}</span>
                )}
              </div>
            </div>

            <div className="jardin-form__actions">
              <Button type="submit" variant="primary">
                Guardar riego
              </Button>
            </div>
          </form>

          {riegos.length === 0 ? (
            <div className="jardin-empty jardin-empty--compact">
              <p>Aún no has registrado ningún riego.</p>
            </div>
          ) : (
            <div className="data-table-wrap">
              <table className="data-table">
                <caption className="sr-only">Historial de riegos</caption>
                <thead>
                  <tr>
                    <th scope="col">Fecha</th>
                    <th scope="col">Planta</th>
                    <th scope="col">Nota</th>
                    <th scope="col">Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {riegos.map((riego) => {
                    const planta = plantasPorId.get(riego.plantaId)
                    return (
                      <tr key={riego.id}>
                        <td>{riego.fecha}</td>
                        <th scope="row">
                          {planta?.nombre ?? 'Planta eliminada'}
                        </th>
                        <td>{riego.nota || '—'}</td>
                        <td>
                          <Button
                            type="button"
                            variant="danger"
                            size="sm"
                            onClick={() => {
                              eliminarRiego(riego.id)
                              anunciar('Registro de riego eliminado.')
                            }}
                          >
                            Quitar
                          </Button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  )

  const tabs = [
    {
      id: 'resumen',
      label: 'Resumen',
      content: resumenContent,
    },
    {
      id: 'plantas',
      label: 'Mis plantas',
      badge: plantas.length,
      content: plantasContent,
    },
    {
      id: 'historial',
      label: 'Historial',
      badge: riegos.length,
      content: historialContent,
    },
  ]

  return (
    <section
      className="mi-jardin"
      id="mi-jardin"
      aria-labelledby="mi-jardin-title"
    >
      <div className="container">
        <div className="section-header section-header--with-icon">
          <img
            src="/icons/icon-4.png"
            alt=""
            aria-hidden="true"
            className="section-header__icon"
            width="44"
            height="44"
          />
          <p className="section-label">{copy.label}</p>
          <AnimatedTitle
            id="mi-jardin-title"
            text={copy.title}
            className="section-title"
          />
          <p className="section-intro">{copy.intro}</p>
        </div>

        {errorAlmacenamiento && (
          <p className="jardin-alert jardin-alert--danger" role="alert">
            No se pudo guardar en el almacenamiento local de tu navegador.
          </p>
        )}

        {mensajeFeedback && (
          <p className="jardin-feedback" role="status" aria-live="polite">
            {mensajeFeedback}
          </p>
        )}

        <Tabs
          tabs={tabs}
          ariaLabel="Panel Mi jardín"
          idPrefix="mi-jardin"
          hashPrefix="mi-jardin"
          activeTabId={tabActiva}
          onTabChange={setTabActiva}
        />
      </div>
    </section>
  )
}
