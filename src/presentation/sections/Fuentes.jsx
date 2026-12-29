import { useMemo, useState } from 'react'
import { TEMAS_FUENTE } from '../../domain/index.js'
import { filtrarFuentes } from '../../application/index.js'
import AnimatedTitle from '../components/AnimatedTitle.jsx'
import Tabs from '../components/Tabs.jsx'
import './Fuentes.css'

export default function Fuentes({ copy, fuentes }) {
  const [temaActivo, setTemaActivo] = useState('todas')
  const [busqueda, setBusqueda] = useState('')

  const conteosPorTema = useMemo(() => {
    const conteo = { todas: fuentes.length }
    for (const fuente of fuentes) {
      conteo[fuente.tema] = (conteo[fuente.tema] ?? 0) + 1
    }
    return conteo
  }, [fuentes])

  const renderLista = (temaId) => {
    const filtradas = filtrarFuentes(fuentes, { tema: temaId, busqueda })

    if (filtradas.length === 0) {
      return (
        <div className="fuentes-empty">
          <p>No hay fuentes que coincidan con tu búsqueda en este tema.</p>
        </div>
      )
    }

    return (
      <ul className="fuentes__grid">
        {filtradas.map((fuente) => (
          <li key={fuente.id} className="fuente-card">
            <div className="fuente-card__meta">
              <span className="badge">{fuente.id}</span>
              <span className="fuente-card__tema">{fuente.tema}</span>
              {fuente.anio && (
                <span className="fuente-card__anio">{fuente.anio}</span>
              )}
            </div>

            <a
              href={fuente.url}
              target="_blank"
              rel="noopener noreferrer"
              className="fuente-card__link"
            >
              <span className="fuente-card__title">{fuente.titulo}</span>
              <span aria-hidden="true">↗</span>
            </a>

            <p className="fuente-card__org">{fuente.organismo}</p>
            <p className="fuente-card__date">
              Consulta: {fuente.fechaConsulta}
            </p>
            {fuente.nota && (
              <p
                className={`fuente-card__note${fuente.estadoVerificacion === 'aviso' ? ' is-warning' : ''}`}
              >
                {fuente.nota}
              </p>
            )}
          </li>
        ))}
      </ul>
    )
  }

  const tabs = TEMAS_FUENTE.map((tema) => ({
    id: tema.id,
    label: tema.label,
    badge: conteosPorTema[tema.id] ?? 0,
    content: renderLista(tema.id),
  }))

  return (
    <section className="fuentes" id="fuentes" aria-labelledby="fuentes-title">
      <div className="container">
        <div className="section-header">
          <p className="section-label">{copy.label}</p>
          <AnimatedTitle
            id="fuentes-title"
            text={copy.title}
            className="section-title"
          />
          <p className="section-intro">{copy.intro}</p>
        </div>

        <div className="fuentes__search field">
          <label htmlFor="fuentes-busqueda">Buscar fuente</label>
          <input
            id="fuentes-busqueda"
            type="search"
            className="input"
            placeholder="Ej. FAO, F12, RHS, abejas, turberas…"
            value={busqueda}
            onChange={(event) => setBusqueda(event.target.value)}
          />
        </div>

        <Tabs
          tabs={tabs}
          ariaLabel="Fuentes por tema"
          idPrefix="fuentes"
          hashPrefix="fuentes"
          activeTabId={temaActivo}
          onTabChange={setTemaActivo}
        />
      </div>
    </section>
  )
}
