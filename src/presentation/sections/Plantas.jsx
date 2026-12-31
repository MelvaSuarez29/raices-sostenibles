import AnimatedTitle from '../components/AnimatedTitle.jsx'
import PlantCard from '../components/PlantCard.jsx'
import './Plantas.css'

export default function Plantas({ plantas }) {
  return (
    <section className="plantas" id="plantas" aria-labelledby="plantas-title">
      <div className="container">
        <div className="section-header section-header--with-icon">
          <img
            src="/icons/icon-6.svg"
            alt=""
            aria-hidden="true"
            className="section-header__icon"
            width="44"
            height="44"
          />
          <p className="section-label">{plantas.label}</p>
          <AnimatedTitle
            id="plantas-title"
            text={plantas.title}
            className="section-title"
          />
          <p className="section-intro plantas__intro">{plantas.intro}</p>
        </div>

        <div className="plantas__grid">
          {plantas.items.map((plant) => (
            <PlantCard key={plant.name} plant={plant} />
          ))}
        </div>

        <p className="plantas__caution">{plantas.caution}</p>
      </div>
    </section>
  )
}
