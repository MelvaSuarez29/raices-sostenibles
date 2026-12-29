import AnimatedTitle from '../components/AnimatedTitle.jsx'
import SourceCitation from '../components/SourceCitation.jsx'
import Tabs from '../components/Tabs.jsx'
import './Mascotas.css'

export default function Mascotas({ copy, getFuente }) {
  const tabs = copy.tabs.map((tab) => ({
    id: tab.id,
    label: tab.label,
    content: (
      <article className="mascota-card">
        <div className="mascota-card__head">
          <div>
            <h3>{tab.label}</h3>
            <p className="mascota-card__scientific">{tab.cientifico}</p>
          </div>
          <span className="badge badge--danger">{tab.toxicidad}</span>
        </div>

        <dl className="mascota-card__details">
          <div>
            <dt>Compuesto responsable</dt>
            <dd>{tab.compuesto}</dd>
          </div>
          <div>
            <dt>Posibles síntomas</dt>
            <dd>{tab.sintomas}</dd>
          </div>
        </dl>

        <SourceCitation
          fuente={getFuente(tab.sourceId)}
          className="mascota-card__source"
        />
      </article>
    ),
  }))

  return (
    <section
      className="mascotas"
      id="mascotas"
      aria-labelledby="mascotas-title"
    >
      <div className="container">
        <div className="section-header">
          <p className="section-label">{copy.label}</p>
          <AnimatedTitle
            id="mascotas-title"
            text={copy.title}
            className="section-title"
          />
          <p className="section-intro">{copy.intro}</p>
        </div>

        <div className="mascotas__warning" role="note">
          <strong>Importante:</strong> {copy.aviso}
        </div>

        <Tabs
          tabs={tabs}
          ariaLabel="Plantas y mascotas"
          idPrefix="mascotas"
          hashPrefix="mascotas"
        />
      </div>
    </section>
  )
}
