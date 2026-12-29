import AnimatedTitle from '../components/AnimatedTitle.jsx'
import SourceCitation from '../components/SourceCitation.jsx'
import Tabs from '../components/Tabs.jsx'
import './Aprende.css'

export default function Aprende({ copy, getFuente }) {
  const tabs = copy.tabs.map((tab) => ({
    id: tab.id,
    label: tab.label,
    content: (
      <div className="aprende-panel">
        <h3 className="aprende-panel__title">{tab.titulo}</h3>
        <div className="aprende-grid">
          {tab.items.map((item) => (
            <article key={item.titulo} className="aprende-card">
              <h4>{item.titulo}</h4>
              <p>{item.texto}</p>
              <SourceCitation
                fuente={getFuente(item.sourceId)}
                className="aprende-card__source"
              />
            </article>
          ))}
        </div>
      </div>
    ),
  }))

  return (
    <section className="aprende" id="aprende" aria-labelledby="aprende-title">
      <div className="container">
        <div className="section-header">
          <p className="section-label">{copy.label}</p>
          <AnimatedTitle
            id="aprende-title"
            text={copy.title}
            className="section-title"
          />
          <p className="section-intro">{copy.intro}</p>
        </div>

        <Tabs
          tabs={tabs}
          ariaLabel="Aprende a cuidar tus plantas"
          idPrefix="aprende"
          hashPrefix="aprende"
        />
      </div>
    </section>
  )
}
