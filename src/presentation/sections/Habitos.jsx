import AnimatedTitle from '../components/AnimatedTitle.jsx'
import './Habitos.css'

export default function Habitos({ habitos }) {
  return (
    <section className="habitos band" id="planeta" aria-labelledby="habitos-title">
      <div className="container">
        <div className="section-header">
          <p className="section-label">{habitos.label}</p>
          <AnimatedTitle
            id="habitos-title"
            text={habitos.title}
            className="section-title"
          />
          <p className="section-intro habitos__intro">{habitos.intro}</p>
        </div>

        <ol className="habitos__grid">
          {habitos.items.map((item) => (
            <li key={item.number} className="habitos__item">
              <h3>
                <span className="habitos__number">{item.number} ·</span>{' '}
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
