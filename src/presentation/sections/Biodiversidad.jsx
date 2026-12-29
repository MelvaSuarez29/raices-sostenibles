import AnimatedTitle from '../components/AnimatedTitle.jsx'
import SourceCitation from '../components/SourceCitation.jsx'
import Tabs from '../components/Tabs.jsx'
import './Biodiversidad.css'

export default function Biodiversidad({ copy, getFuente }) {
  const tabs = copy.tabs.map((tab) => ({
    id: tab.id,
    label: tab.label,
    content: (
      <div className="bio-card">
        <h3>{tab.titulo}</h3>

        {tab.texto && <p className="bio-card__text">{tab.texto}</p>}

        {tab.especies && (
          <>
            <ul className="bio-species">
              {tab.especies.map((especie) => (
                <li key={especie.nombreCientifico} className="bio-species__item">
                  <strong>{especie.nombreComun}</strong>
                  <span>{especie.nombreCientifico}</span>
                </li>
              ))}
            </ul>
            {tab.nota && <p className="bio-card__note">{tab.nota}</p>}
          </>
        )}

        <SourceCitation
          fuente={getFuente(tab.sourceId)}
          className="bio-card__source"
        />
      </div>
    ),
  }))

  return (
    <section
      className="biodiversidad"
      id="biodiversidad"
      aria-labelledby="biodiversidad-title"
    >
      <div className="container">
        <div className="section-header">
          <p className="section-label">{copy.label}</p>
          <AnimatedTitle
            id="biodiversidad-title"
            text={copy.title}
            className="section-title"
          />
          <p className="section-intro">{copy.intro}</p>
        </div>

        <Tabs
          tabs={tabs}
          ariaLabel="Biodiversidad cerca de ti"
          idPrefix="biodiversidad"
          hashPrefix="biodiversidad"
        />
      </div>
    </section>
  )
}
