import AnimatedTitle from '../components/AnimatedTitle.jsx'
import './Crecimiento.css'

export default function Crecimiento({ crecimiento }) {
  return (
    <section
      className="crecimiento"
      id="crecimiento"
      aria-labelledby="crecimiento-title"
    >
      <div className="container crecimiento__grid">
        <div className="section-header crecimiento__header">
          <p className="section-label">{crecimiento.label}</p>
          <AnimatedTitle
            id="crecimiento-title"
            text={crecimiento.title}
            className="section-title"
          />
          <p className="section-intro">{crecimiento.intro}</p>
        </div>

        <div className="crecimiento__table-wrap">
          <table className="crecimiento__table">
            <caption className="sr-only">{crecimiento.title}</caption>
            <thead>
              <tr>
                {crecimiento.headers.map((header) => (
                  <th key={header} scope="col">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {crecimiento.rows.map((row) => (
                <tr key={row.planta}>
                  <th scope="row" data-label={crecimiento.headers[0]}>
                    {row.planta}
                  </th>
                  <td data-label={crecimiento.headers[1]}>{row.tiempo}</td>
                  <td data-label={crecimiento.headers[2]}>{row.significado}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="crecimiento__notes">
            {crecimiento.notes.map((note) => (
              <p key={note}>{note}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
