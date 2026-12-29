import './SourceCitation.css'

export default function SourceCitation({ fuente, className = '' }) {
  if (!fuente) return null

  return (
    <p className={`source-citation ${className}`.trim()}>
      <span>Fuente: </span>
      <a
        href={fuente.url}
        target="_blank"
        rel="noopener noreferrer"
        className="source-citation__link"
      >
        {fuente.organismo}
        {fuente.anio ? ` (${fuente.anio})` : ''} [{fuente.id}]{' '}
        <span aria-hidden="true">↗</span>
      </a>
    </p>
  )
}
