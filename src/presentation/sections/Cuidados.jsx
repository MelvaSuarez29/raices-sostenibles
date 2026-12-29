import AnimatedTitle from '../components/AnimatedTitle.jsx'
import './Cuidados.css'

export default function Cuidados({ cuidados }) {
  return (
    <section className="cuidados" id="cuidados" aria-labelledby="cuidados-title">
      <div className="container">
        <div className="section-header">
          <p className="section-label">{cuidados.label}</p>
          <AnimatedTitle
            id="cuidados-title"
            text={cuidados.title}
            className="section-title"
          />
        </div>

        <ol className="cuidados__grid">
          {cuidados.items.map((item) => (
            <li key={item.number} className="cuidados__item">
              <h3>
                <span className="cuidados__number">{item.number} ·</span>{' '}
                {item.title}
              </h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
