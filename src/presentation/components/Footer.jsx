import InstallButton from './InstallButton.jsx'
import './Footer.css'

export default function Footer({ footer, pwaService }) {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__left">
          <p className="footer__logo">raíz.</p>
          <p className="footer__tagline">{footer.tagline}</p>
          <p className="footer__copyright">{footer.copyright}</p>
        </div>

        <div className="footer__right">
          <p className="footer__credit">{footer.credit}</p>
          <p className="footer__editorial">{footer.editorial}</p>
          <InstallButton pwaService={pwaService} />
          <a className="footer__back" href="#inicio">
            {footer.backToTop}
          </a>
        </div>
      </div>
    </footer>
  )
}
