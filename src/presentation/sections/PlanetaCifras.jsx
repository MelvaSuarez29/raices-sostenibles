import AnimatedTitle from '../components/AnimatedTitle.jsx'
import SourceCitation from '../components/SourceCitation.jsx'
import Tabs from '../components/Tabs.jsx'
import './PlanetaCifras.css'

export default function PlanetaCifras({ copy, getFuente }) {
  const turberasTab = copy.tabs[0]
  const quitoTab = copy.tabs[1]
  const maxPct = Math.max(...turberasTab.chartItems.map((item) => item.valor))

  const tabs = [
    {
      id: turberasTab.id,
      label: turberasTab.label,
      content: (
        <div className="cifras-panel">
          <div className="cifras-grid">
            {turberasTab.cards.map((card) => (
              <article key={card.id} className="cifra-card">
                <p className="cifra-card__value">{card.valor}</p>
                <h3 className="cifra-card__title">{card.titulo}</h3>
                <p className="cifra-card__text">{card.explicacion}</p>
                {card.notaEstimacion && (
                  <p className="cifra-card__note">{card.notaEstimacion}</p>
                )}
                <div className="cifra-card__footer">
                  <span className="cifra-card__org">
                    {card.organismo}
                    {card.anio ? ` · ${card.anio}` : ''}
                  </span>
                  <SourceCitation fuente={getFuente(card.sourceId)} />
                </div>
              </article>
            ))}
          </div>

          <div className="cifras-chart-box">
            <div className="cifras-chart-box__head">
              <h3>{turberasTab.chartTitle}</h3>
              <p>{turberasTab.chartNote}</p>
            </div>

            <div
              className="cifras-bars"
              role="img"
              aria-label="Comparación visual de porcentajes reportados sobre turberas. Consulta la tabla inferior para los valores exactos y sus fuentes."
            >
              {turberasTab.chartItems.map((item) => (
                <div key={item.id} className="cifras-bar-row">
                  <div className="cifras-bar-row__meta">
                    <span>{item.etiqueta}</span>
                    <strong>{item.valorTexto}</strong>
                  </div>
                  <div className="cifras-bar-row__track">
                    <div
                      className="cifras-bar-row__fill"
                      style={{
                        width: `${Math.round((item.valor / maxPct) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="data-table-wrap">
              <table className="data-table">
                <caption className="sr-only">
                  Alternativa en tabla: cifras porcentuales sobre turberas
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Indicador</th>
                    <th scope="col">Valor reportado</th>
                    <th scope="col">Referencia</th>
                    <th scope="col">Fuente</th>
                  </tr>
                </thead>
                <tbody>
                  {turberasTab.chartItems.map((item) => (
                    <tr key={item.id}>
                      <th scope="row">{item.etiqueta}</th>
                      <td>{item.valorTexto}</td>
                      <td>{item.referencia}</td>
                      <td>{item.fuente}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: quitoTab.id,
      label: quitoTab.label,
      content: (
        <div className="cifras-panel">
          <div className="cifras-grid cifras-grid--two">
            {quitoTab.cards.map((card) => (
              <article key={card.id} className="cifra-card">
                <p className="cifra-card__value">{card.valor}</p>
                <h3 className="cifra-card__title">{card.titulo}</h3>
                <p className="cifra-card__text">{card.explicacion}</p>
                <div className="cifra-card__footer">
                  <span className="cifra-card__org">
                    {card.organismo}
                    {card.anio ? ` · ${card.anio}` : ''}
                  </span>
                  <SourceCitation fuente={getFuente(card.sourceId)} />
                </div>
              </article>
            ))}
          </div>

          <div className="cifras-chart-box">
            <h3>{quitoTab.tableCaption}</h3>
            <div className="data-table-wrap">
              <table className="data-table">
                <caption className="sr-only">{quitoTab.tableCaption}</caption>
                <thead>
                  <tr>
                    <th scope="col">Indicador</th>
                    <th scope="col">Valor</th>
                    <th scope="col">Ámbito</th>
                    <th scope="col">Fuente</th>
                  </tr>
                </thead>
                <tbody>
                  {quitoTab.tableRows.map((row) => (
                    <tr key={row.indicador}>
                      <th scope="row">{row.indicador}</th>
                      <td>{row.valor}</td>
                      <td>{row.ambito}</td>
                      <td>
                        <SourceCitation fuente={getFuente(row.sourceId)} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ),
    },
  ]

  return (
    <section
      className="planeta-cifras"
      id="cifras"
      aria-labelledby="cifras-title"
    >
      <div className="container">
        <div className="section-header">
          <p className="section-label">{copy.label}</p>
          <AnimatedTitle
            id="cifras-title"
            text={copy.title}
            className="section-title"
          />
          <p className="section-intro">{copy.intro}</p>
        </div>

        <Tabs
          tabs={tabs}
          ariaLabel="Planeta en cifras"
          idPrefix="cifras"
          hashPrefix="cifras"
        />
      </div>
    </section>
  )
}
