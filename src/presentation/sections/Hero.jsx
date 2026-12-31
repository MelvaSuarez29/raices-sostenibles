import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import Button from '../components/Button.jsx'
import heroImg from '../assets/images/hero.webp'
import './Hero.css'

export default function Hero({ hero }) {
  const reduceMotion = useReducedMotion()
  const [loaded, setLoaded] = useState(false)

  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="hero__eyebrow">{hero.eyebrow}</p>

          <h1 id="hero-title" className="hero__title">
            <motion.span
              className="hero__line"
              animate={reduceMotion ? undefined : { y: [10, 0, 0] }}
              transition={
                reduceMotion
                  ? undefined
                  : {
                      duration: 2,
                      times: [0, 0.35, 1],
                      ease: ['easeOut', 'linear'],
                      repeat: Infinity,
                    }
              }
            >
              {hero.titleLine1}
            </motion.span>
            <motion.span
              className="hero__line hero__line--italic"
              animate={reduceMotion ? undefined : { y: [10, 10, 0, 0] }}
              transition={
                reduceMotion
                  ? undefined
                  : {
                      duration: 2,
                      times: [0, 0.06, 0.41, 1],
                      ease: ['linear', 'easeOut', 'linear'],
                      repeat: Infinity,
                    }
              }
            >
              {hero.titleLine2}
            </motion.span>
          </h1>

          <p className="hero__paragraph">{hero.paragraph}</p>

          <div className="hero__actions">
            <Button as="a" href="#mi-jardin" variant="primary">
              {hero.primaryCta}
            </Button>
            <Button as="a" href="#aprende" variant="accent">
              {hero.secondaryCta}
            </Button>
          </div>

          <p className="hero__footer-note">{hero.footerNote}</p>
        </div>

        <div className="hero__visual">
          <motion.div
            className="hero__image-wrap"
            initial={reduceMotion ? false : { scale: 1.06, opacity: 0 }}
            animate={
              loaded || reduceMotion
                ? { scale: 1, opacity: 1 }
                : { scale: 1.06, opacity: 0 }
            }
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <img
              src={heroImg}
              alt={hero.imageAlt}
              width="530"
              height="606"
              fetchPriority="high"
              onLoad={() => setLoaded(true)}
              onError={() => setLoaded(true)}
            />
          </motion.div>

          <motion.div
            className="hero__note"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={loaded || reduceMotion ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.5, delay: 0.45, ease: 'easeOut' }}
          >
            <motion.div
              className="hero__note-inner"
              animate={reduceMotion ? undefined : { y: [-6, 6, -6] }}
              transition={
                reduceMotion
                  ? undefined
                  : {
                      duration: 5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: 0.95,
                    }
              }
            >
              <img
                src="/icons/icon-2.png"
                alt=""
                aria-hidden="true"
                className="hero__note-icon"
                width="28"
                height="28"
              />
              <span className="hero__note-title">{hero.floatTitle}</span>
              <span className="hero__note-subtitle">{hero.floatSubtitle}</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
