import { lazy, Suspense } from 'react'
import { useAppDependencies } from './context/AppDependenciesContext.jsx'
import Navbar from '../presentation/components/Navbar.jsx'
import OfflineNotice from '../presentation/components/OfflineNotice.jsx'
import Hero from '../presentation/sections/Hero.jsx'
import Manifiesto from '../presentation/sections/Manifiesto.jsx'
import Cuidados from '../presentation/sections/Cuidados.jsx'
import Plantas from '../presentation/sections/Plantas.jsx'
import Crecimiento from '../presentation/sections/Crecimiento.jsx'
import Habitos from '../presentation/sections/Habitos.jsx'
import Footer from '../presentation/components/Footer.jsx'

const MiJardin = lazy(() => import('../presentation/sections/MiJardin.jsx'))
const PlanetaCifras = lazy(
  () => import('../presentation/sections/PlanetaCifras.jsx'),
)
const Aprende = lazy(() => import('../presentation/sections/Aprende.jsx'))
const Biodiversidad = lazy(
  () => import('../presentation/sections/Biodiversidad.jsx'),
)
const Mascotas = lazy(() => import('../presentation/sections/Mascotas.jsx'))
const Fuentes = lazy(() => import('../presentation/sections/Fuentes.jsx'))

function SectionFallback({ label }) {
  return (
    <div className="container section-loading" role="status" aria-live="polite">
      <p>Cargando {label}…</p>
    </div>
  )
}

export default function App() {
  const { content, gardenRepository, sourceRepository, pwaService, theme, toggleTheme } =
    useAppDependencies()

  const fuentesLista = sourceRepository.obtenerFuentes()
  const getFuente = (id) => sourceRepository.obtenerFuentePorId(id)

  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <Navbar
        nav={content.nav}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <OfflineNotice pwaService={pwaService} />

      <main id="contenido">
        <Hero hero={content.hero} />
        <Manifiesto manifesto={content.manifesto} />

        <Suspense fallback={<SectionFallback label="Mi jardín" />}>
          <MiJardin
            copy={content.miJardin}
            gardenRepository={gardenRepository}
          />
        </Suspense>

        <Suspense fallback={<SectionFallback label="Aprende" />}>
          <Aprende copy={content.aprende} getFuente={getFuente} />
        </Suspense>

        <Suspense fallback={<SectionFallback label="Planeta en cifras" />}>
          <PlanetaCifras copy={content.planetaCifras} getFuente={getFuente} />
        </Suspense>

        <Cuidados cuidados={content.cuidados} />
        <Plantas plantas={content.plantas} />
        <Crecimiento crecimiento={content.crecimiento} />
        <Habitos habitos={content.habitos} />

        <Suspense fallback={<SectionFallback label="Biodiversidad" />}>
          <Biodiversidad copy={content.biodiversidad} getFuente={getFuente} />
        </Suspense>

        <Suspense fallback={<SectionFallback label="Plantas y mascotas" />}>
          <Mascotas copy={content.mascotas} getFuente={getFuente} />
        </Suspense>

        <Suspense fallback={<SectionFallback label="Fuentes" />}>
          <Fuentes copy={content.fuentes} fuentes={fuentesLista} />
        </Suspense>
      </main>

      <Footer footer={content.footer} pwaService={pwaService} />
    </>
  )
}
