import { useEffect, useRef, useState } from 'react'
import Button from './Button.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import './Navbar.css'

export default function Navbar({ nav, theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const moreRef = useRef(null)
  const headerRef = useRef(null)

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
        setMoreOpen(false)
      }
    }
    const onPointerDown = (event) => {
      if (moreRef.current && !moreRef.current.contains(event.target)) {
        setMoreOpen(false)
      }
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMobileOpen(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onPointerDown)
    }
  }, [])

  return (
    <header className="navbar" ref={headerRef}>
      <div className="container navbar__inner">
        <a
          className="navbar__logo"
          href="#inicio"
          onClick={() => {
            setMobileOpen(false)
            setMoreOpen(false)
          }}
        >
          {nav.logo}
        </a>

        <nav className="navbar__links" aria-label="Navegación principal">
          <ul>
            {nav.primaryLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
            <li className="navbar__more" ref={moreRef}>
              <button
                type="button"
                className="navbar__more-button"
                aria-expanded={moreOpen}
                aria-haspopup="true"
                aria-controls="navbar-more-menu"
                onClick={() => setMoreOpen((prev) => !prev)}
              >
                <span>{nav.moreLabel}</span>
                <span
                  className={`navbar__chevron${moreOpen ? ' is-open' : ''}`}
                  aria-hidden="true"
                >
                  ▾
                </span>
              </button>
              {moreOpen && (
                <ul id="navbar-more-menu" className="navbar__dropdown">
                  {nav.moreLinks.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} onClick={() => setMoreOpen(false)}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          </ul>
        </nav>

        <div className="navbar__actions">
          <ThemeToggle
            theme={theme}
            onToggleTheme={onToggleTheme}
            darkLabel={nav.themeDark}
            lightLabel={nav.themeLight}
          />
          <Button
            as="a"
            href="#mi-jardin"
            variant="primary"
            className="navbar__cta"
          >
            {nav.cta}
          </Button>
          <button
            type="button"
            className="navbar__menu-button"
            aria-label={mobileOpen ? nav.menuClose : nav.menuOpen}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-menu"
          className="navbar__mobile"
          aria-label="Navegación móvil"
        >
          <ul>
            {nav.primaryLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setMobileOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="navbar__mobile-heading">{nav.moreLabel}</p>
          <ul className="navbar__mobile-secondary">
            {nav.moreLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setMobileOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle
            theme={theme}
            onToggleTheme={onToggleTheme}
            darkLabel={nav.themeDark}
            lightLabel={nav.themeLight}
          />
          <Button
            as="a"
            href="#mi-jardin"
            variant="primary"
            onClick={() => setMobileOpen(false)}
          >
            {nav.cta}
          </Button>
        </nav>
      )}
    </header>
  )
}
