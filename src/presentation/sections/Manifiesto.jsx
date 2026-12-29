import { useState } from 'react'
import './Manifiesto.css'

export default function Manifiesto({ manifesto }) {
  const [paused, setPaused] = useState(false)

  return (
    <section className="manifesto band" aria-label="Nuestro manifiesto">
      <div className="container">
        <ul className="manifesto__grid">
          {manifesto.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div
        className={`manifesto__marquee${paused ? ' is-paused' : ''}`}
        onClick={() => setPaused((prev) => !prev)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            setPaused((prev) => !prev)
          }
        }}
        role="button"
        tabIndex={0}
        aria-label={paused ? 'Reanudar manifiesto' : 'Pausar manifiesto'}
      >
        <div className="manifesto__track">
          {[...manifesto, ...manifesto, ...manifesto, ...manifesto].map(
            (item, index) => (
              <span key={`${item}-${index}`} aria-hidden={index >= 4}>
                {item}
              </span>
            ),
          )}
        </div>
      </div>
    </section>
  )
}
