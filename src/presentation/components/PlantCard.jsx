import { motion, useReducedMotion } from 'motion/react'
import monsteraImg from '../assets/images/monstera.webp'
import sansevieriaImg from '../assets/images/sansevieria.webp'
import albahacaImg from '../assets/images/albahaca.webp'
import './PlantCard.css'

const images = {
  'monstera.webp': monsteraImg,
  'sansevieria.webp': sansevieriaImg,
  'albahaca.webp': albahacaImg,
}

export default function PlantCard({ plant }) {
  const reduceMotion = useReducedMotion()
  const image = images[plant.image]

  return (
    <motion.article
      className="plant-card"
      tabIndex={0}
      whileHover={reduceMotion ? undefined : { y: -6 }}
      whileFocus={reduceMotion ? undefined : { y: -6 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      <div className="plant-card__media">
        <img
          src={image}
          alt={plant.alt}
          width="1264"
          height="848"
          loading="lazy"
        />
      </div>
      <div className="plant-card__body">
        <p className="plant-card__category">{plant.category}</p>
        <h3 className="plant-card__name">{plant.name}</h3>
        <p className="plant-card__scientific">{plant.scientific}</p>
        <dl className="plant-card__details">
          <div>
            <dt>Luz</dt>
            <dd>{plant.light}</dd>
          </div>
          <div>
            <dt>Consejos</dt>
            <dd>
              <ul>
                {plant.tips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </div>
    </motion.article>
  )
}
