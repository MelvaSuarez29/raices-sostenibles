# raíz.

**Cultiva vida. Cuida el planeta.**

Aplicación web progresiva (PWA) para aprender a cuidar plantas, registrar tu jardín en el navegador y consultar cifras ambientales con fuentes enlazadas.

## Características

- Tema claro y oscuro con persistencia en `localStorage`
- Diseño adaptable a 375px, 768px y 1440px
- Instalable y disponible sin conexión (PWA con `vite-plugin-pwa`)
- Animaciones con respeto a `prefers-reduced-motion`
- Patrón de pestañas accesible (`Tabs`): `role="tablist"`, navegación con teclado, hash en URL y scroll horizontal en móvil
- Carga diferida (`React.lazy` + `Suspense`) para paneles y secciones extensas
- Panel **Mi jardín** (Resumen, Mis plantas con CRUD/búsqueda/filtros, Historial con exportación CSV)
- Panel **Planeta en cifras** (Turberas y Biodiversidad en Quito) con gráficos y tablas alternativas
- Secciones **Aprende**, **Biodiversidad cerca de ti**, **Plantas y mascotas** y **Fuentes** con pestañas y buscador
- Fichas de Monstera, Sansevieria y Albahaca

## Tecnologías

React · Vite · CSS con variables · Motion · vite-plugin-pwa · Vitest · ESLint

## Arquitectura por capas

```
src/
  domain/          Entidades y reglas puras (Planta, Riego, Fuente, resumen, CSV)
  application/     Casos de uso y hook useMiJardin (inyección de repositorios)
  infrastructure/  Repositorios (localStorage, sources.json, contenido) y servicio PWA
  presentation/    Componentes, secciones, pestañas, estilos y recursos gráficos
  app/             Arranque, proveedores e inyección de dependencias
```

```mermaid
flowchart TD
  App["app (arranque, DI y proveedores)"]
  Presentation["presentation (componentes, secciones, Tabs, estilos)"]
  Application["application (casos de uso y hooks)"]
  Infrastructure["infrastructure (localStorage, sources.json, PWA)"]
  Domain["domain (entidades y reglas puras)"]

  App --> Presentation
  App --> Application
  App --> Infrastructure
  Presentation --> Application
  Presentation --> Domain
  Application --> Domain
  Infrastructure --> Domain
```

Reglas verificadas automáticamente con ESLint (`no-restricted-imports` y `no-restricted-globals`):
- `domain` no importa React, APIs del navegador ni otras capas.
- `application` solo importa `domain` (y React en hooks) y recibe repositorios por inyección.
- `infrastructure` implementa los contratos documentados y no depende de `presentation` ni `app`.
- `presentation` nunca accede a `localStorage` ni lee JSON ni `infrastructure` directamente.
- Solo `app` conecta todas las capas.

## Resumen de auditoría (Fase 1 → Fase 2)

- **Estructura plana** (`components/`, `data/`, `hooks/`, `styles/`): reorganizada en `domain/`, `application/`, `infrastructure/`, `presentation/` y `app/`.
- **Autoría**: se eliminaron todas las menciones a nombres personales en textos y metadatos y se sustituyeron por `Anónimo`.
- **Acoplamiento a `localStorage` y navegador**: extraído de `useTheme` e `InstallButton` hacia repositorios/servicios en `infrastructure/` inyectados desde `app/`.
- **Datos y fuentes**: migrados de `content.js` monolítico a `sources.json` (F1–F14 y RHS1–RHS5, consulta `29-12-2026`) más repositorio de contenido.
- **UI y rendimiento**: se añadió `Tabs` reutilizable, carga diferida de paneles pesados, navegación con `"Mi jardín"`, `"Aprende"`, `"Cifras"` y menú `"Más"`, además de eliminar `.sr-only` duplicado en `AnimatedTitle.css` e importaciones redundantes de `Button.css`.
- **Calidad**: se agregaron reglas de frontera en ESLint y pruebas unitarias con Vitest para `domain` y `application`.

## Instalación

Requisitos: Node.js (versión LTS) y npm.

```bash
npm install
npm run dev
```

## Comandos

| Comando | Acción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compilación para producción |
| `npm run preview` | Vista previa de la compilación |
| `npm run lint` | Revisión del código y fronteras de capas |
| `npm run test` | Pruebas unitarias con Vitest |

## Fuentes y derechos

La información se presenta resumida y con enlace a su origen, incluyendo FAO, PNUMA, Inabio/Primicias, Jardín Botánico de Quito/Vistazo, Infobae/RHS, Cronista/UNAM, Helvetas, UNAM FES Zaragoza, MITECO/CENEAM, ASPCA, La Crónica de Hoy y RHS. El folleto HEU (F12) declara derechos reservados; solo se referencia el título y el listado resumido de especies.

> La información sobre plantas es orientativa. Ante una ingestión, contacta a tu veterinario.

Autor y responsable editorial: Anónimo.
© 2026 Anónimo. La información citada pertenece a sus respectivas fuentes.
