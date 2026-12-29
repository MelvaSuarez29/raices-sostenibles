# Raíces Sostenibles 🌱

**Cultiva vida. Cuida el planeta.**

Raíces Sostenibles es una aplicación web progresiva (PWA) educativa para
aprender a elegir y cuidar plantas, registrar el mantenimiento de un
jardín personal desde el navegador y consultar información ambiental y
botánica respaldada por fuentes enlazadas.

[![Green Tech
Developer](https://img.shields.io/badge/GREEN%20TECH-PWA%20%7C%20React-2E7D32?style=for-the-badge&logo=react&logoColor=white)](https://github.com/MelvaSuarez29/raices-sostenibles)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=20232A)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat&logo=vite&logoColor=white)](https://vite.dev/)
[![PWA](https://img.shields.io/badge/PWA-Instalable-5A0FC8?style=flat&logo=pwa&logoColor=white)](https://web.dev/progressive-web-apps/)

> **Nota:** "Green Tech Developer" es una insignia visual personalizada
> creada con Shields.io para identificar el enfoque ambiental del
> proyecto. No es un logro oficial (*Achievement*) otorgado por GitHub.

-   **Autora:** Melva P. Suarez.
-   **Repositorio:**
    [MelvaSuarez29/raices-sostenibles](https://github.com/MelvaSuarez29/raices-sostenibles)
-   **Privacidad:** los datos de **Mi jardín** y la preferencia de tema
    se almacenan únicamente en el `localStorage` del navegador. La
    aplicación no requiere cuentas ni un servidor para estas funciones.
-   **Derechos:** © 2026 Melva P. Suarez. La información citada
    pertenece a sus respectivas fuentes.

## Tabla de contenidos

1. [Características](#características)
2. [Navegación](#navegación)
3. [Contenido completo de la página web](#contenido-completo-de-la-página-web)
4. [Fuentes citadas y estado de verificación](#fuentes-citadas-y-estado-de-verificación)
5. [Tecnologías](#tecnologías)
6. [Cómo ejecutar el proyecto](#cómo-ejecutar-el-proyecto)
7. [Comandos disponibles](#comandos-disponibles)
8. [Estructura completa del proyecto](#estructura-completa-del-proyecto)
9. [Arquitectura por capas y reglas ESLint](#arquitectura-por-capas-y-reglas-eslint)
10. [Resumen de auditoría (Fase 1 → Fase 2)](#resumen-de-auditoría-fase-1--fase-2)
11. [Despliegue](#despliegue)


## Características

- **Identidad visual:** paleta botánica en tonos crema, salvia, verde bosque y dorado; tipografías **Lora** (títulos) e **Inter** (interfaz y cuerpo) empaquetadas localmente con `@fontsource`.
- **Tema claro y oscuro:** selector accesible en la barra de navegación con persistencia en `localStorage` y detección inicial de `prefers-color-scheme` sin parpadeo al cargar.
- **Diseño adaptable (responsive):** optimizado para móvil (`375px`), tablet (`768px`) y escritorio (`1440px`).
- **PWA e instalable:** configurada con `vite-plugin-pwa`, manifiesto web en español, precache de recursos para uso sin conexión, botón **Instalar app** (cuando el navegador lo permite) y aviso discreto cuando el dispositivo está sin conexión.
- **Animaciones accesibles:** implementadas con `motion` y respeto estricto a `prefers-reduced-motion`.
- **Patrón de pestañas reutilizable (`Tabs`):** `role="tablist"`, `role="tab"`, `role="tabpanel"`, navegación con flechas del teclado / `Home` / `End`, reflejo en el hash de la URL (`#<seccion>/<pestana>`), desplazamiento horizontal en móvil y transición suave.
- **Carga diferida (`React.lazy` + `Suspense`):** los paneles y secciones extensas (`MiJardin`, `PlanetaCifras`, `Aprende`, `Biodiversidad`, `Mascotas` y `Fuentes`) se cargan bajo demanda en chunks separados.
- **Calidad de código:** fronteras entre capas verificadas con ESLint (`no-restricted-imports` y `no-restricted-globals`) y pruebas unitarias con Vitest para `domain` y `application`.

## Navegación

- **Barra principal (escritorio):**
  - Enlaces directos: **Mi jardín** (`#mi-jardin`), **Aprende** (`#aprende`), **Cifras** (`#cifras`).
  - Menú desplegable **Más** (cierra con `Escape` o clic fuera): **Cuidados** (`#cuidados`), **Plantas** (`#plantas`), **Crecimiento** (`#crecimiento`), **Planeta** (`#planeta`), **Biodiversidad** (`#biodiversidad`), **Mascotas** (`#mascotas`), **Fuentes** (`#fuentes`).
  - Controles: selector de tema claro/oscuro y botón **Mi jardín ↗**.
- **Menú móvil/tablet:** botón hamburguesa con todos los enlaces agrupados, selector de tema y acceso directo a **Mi jardín**.
- **Accesibilidad:** enlace inicial *"Saltar al contenido"*, etiquetas ARIA en todas las regiones, foco visible y navegación por teclado.

## Contenido completo de la página web

La página está organizada en las siguientes secciones:

### 1. Inicio / Hero (`#inicio`)
- Lema: *«UN POCO DE VERDE. UN GRAN CAMBIO.»*
- Título principal: **Cultiva vida. Cuida el planeta.**
- Presentación: *«Tu conexión con la naturaleza empieza en una maceta. Aprende a cuidar tus plantas y a crear un mundo más verde, un pequeño hábito a la vez.»*
- Acciones: **Abrir Mi jardín ↗** (`#mi-jardin`) y **Aprende a cuidarla ↓** (`#aprende`).
- Fotografía destacada de *Monstera deliciosa* con tarjeta flotante (*«Luz indirecta · Mucha vida»*) y nota *«SIN PRISAS. CON RAÍCES.»*

### 2. Manifiesto
Franja verde con cuatro ideas clave (y marquesina pausable en móvil, oculta cuando se activa `prefers-reduced-motion`):
- *Crecer a tu ritmo*
- *Conectar con la tierra*
- *Cuidar lo que importa*
- *Vivir más verde*

### 3. Panel **Mi jardín** (`#mi-jardin`) — carga diferida
Aplicación interactiva con datos del usuario guardados en `localStorage` (sin datos falsos iniciales; muestra estado vacío con el botón **«Agregar mi primera planta»**). Tiene 3 pestañas:
- **Resumen:** tarjetas con total de plantas registradas, revisiones pendientes hoy (recordatorios para revisar el sustrato), riegos del mes, aviso con nombres de plantas por revisar y **gráfico de barras de riegos por semana (últimas 6 semanas)** acompañado de su **tabla alternativa**.
- **Mis plantas:** alta, edición y eliminación de plantas (nombre, especie opcional, ubicación, nivel de luz —poca luz, luz media, luz indirecta brillante, sol directo— e intervalo opcional en días). Buscador por texto y filtros por luz, ubicación y *«Solo revisiones pendientes hoy»*. Cada tarjeta incluye acción rápida **«Registrar riego hoy»**.
  - *Regla de diseño:* el intervalo elegido por el usuario **solo sirve para recordar revisar el sustrato, nunca para ordenar regar**.
- **Historial:** formulario para registrar riegos (planta, fecha y nota opcional), tabla cronológica con opción de quitar registros y botón **«Exportar CSV»** (con escape seguro RFC 4180 y mitigación de inyección de fórmulas).

### 4. **Aprende** (`#aprende`) — carga diferida
Guía práctica organizada en 3 pestañas con cita y enlace a fuente:
- **Riego:** decidir según la humedad real del sustrato en lugar de un calendario fijo `[F6]`; el encharcamiento puede pudrir las raíces, por lo que conviene usar buen drenaje `[F7]`.
- **Compost:** se forma al descomponerse residuos orgánicos y sirve para nutrir el sustrato de las macetas `[F8]`; se puede preparar con restos de cocina y vegetales, además de estiércol `[F9]`.
- **Plagas:** revisar las plantas de forma continua para identificarlas a tiempo `[F10]`; en balcones, a veces basta retirar los insectos a mano o con un paño `[F11]`.

### 5. Panel **Planeta en cifras** (`#cifras`) — carga diferida
Tarjetas con valor, explicación, organismo, año (cuando consta) y enlace a la fuente, en 2 pestañas:
- **Turberas** (con gráfico de barras comparativo de porcentajes y **tabla alternativa**, sin inventar series):
  - **3 %** de la superficie terrestre ocupan las turberas (FAO `[F1]`).
  - **~20 %** del carbono del suelo mundial almacenan, estimación FAO `[F1]`.
  - **Hasta 1/3** del carbono del suelo mundial según el atlas de turberas del PNUMA (2024 `[F2]`) — presentada explícitamente como **estimación distinta** a la de FAO.
  - **~5 %** de las emisiones mundiales de GEI atribuidas a turberas drenadas y degradadas (FAO `[F1]`).
  - **800 Mt/año** (800 millones de toneladas al año) de reducción potencial al proteger y restaurar las turberas (PNUMA, 2021 `[F3]`).
- **Biodiversidad en Quito** (con **tabla resumen alternativa**):
  - **31** morfoespecies de abejas identificadas en áreas verdes de Quito (Inabio, vía Primicias `[F4]`).
  - **+5.900** plantas nativas en **1.750 m²** de Hábitats Ecológicos Urbanos del Parque Bicentenario (Jardín Botánico de Quito, vía Vistazo, 2026 `[F5]`).

### 6. **01 / El arte de cuidar** (`#cuidados`)
Cuatro principios básicos:
1. **01 · Luz que les sienta bien** — observar el espacio y adaptar la ubicación poco a poco.
2. **02 · Riega, no ahogues** — comprobar el sustrato antes de regar y vaciar el agua del plato.
3. **03 · Raíces con espacio** — usar maceta con drenaje y trasplantar cuando las raíces ocupen el recipiente.
4. **04 · Observa y acompaña** — revisar el envés de las hojas, limpiar el polvo y abonar solo durante el crecimiento.

### 7. **02 / Encuentra tu compañera verde** (`#plantas`)
Fichas ilustradas de tres especies para empezar:
- **Monstera** (*Monstera deliciosa*) — Tropical · Interior. Luz indirecta brillante.
- **Sansevieria** (*Dracaena trifasciata*) — Suculenta · Interior. Luz indirecta; tolera poca luz.
- **Albahaca** (*Ocimum basilicum*) — Aromática · Balcón. Lugar cálido y muy luminoso.
- Incluye nota de precaución sobre toxicidad de monstera y sansevieria al ingerirse.

### 8. **03 / Todo a su tiempo** (`#crecimiento`)
Tabla comparativa de tiempos orientativos de referencia (con notas al pie sobre referencias de RHS):
- **Monstera:** 10–20 años (altura final de referencia).
- **Sansevieria:** 5–10 años (altura final de referencia).
- **Albahaca:** 10–14 días (cosecha como microbrotes).

### 9. **04 / Pequeños hábitos, más futuro** (`#planeta`)
Tres hábitos cotidianos en franja destacada:
1. **01 · Cada gota cuenta** — aprovechar agua de lluvia cuando sea seguro y esté permitido; regar el sustrato, no por rutina.
2. **02 · Menos turba, más vida** — buscar sustratos sin turba para conservar turberas, hábitats y reservas de carbono.
3. **03 · Reutiliza y comparte** — reutilizar macetas limpias, compartir esquejes y elegir plantas nativas para apoyar a polinizadores.

### 10. **Biodiversidad cerca de ti** (`#biodiversidad`) — carga diferida
Ejemplo local en Quito organizado en 3 pestañas:
- **Proyecto:** Hábitats Ecológicos Urbanos, liderados por el Jardín Botánico de Quito con apoyo municipal y financiamiento del Fondo Ambiental `[F5]`.
- **Especies registradas:** Cholán (*Tecoma stans*), Arupo (*Chionanthus pubescens*), Ñachag (*Bidens andicola*) y Salvia morada (*Salvia pichinchensis*) `[F12]`. Incluye aviso explícito de que la guía mezcla especies nativas y ornamentales, por lo que no se etiqueta ninguna como nativa sin comprobación.
- **Polinizadores:** importancia de las plantas nativas para las abejas de Quito `[F4]`.

### 11. **Plantas y mascotas** (`#mascotas`) — carga diferida
Aviso destacado permanente: **«Ante una ingestión, contacta a tu veterinario.»** Pestañas por planta:
- **Monstera** (*Monstera deliciosa*): tóxica para perros y gatos por cristales de oxalato de calcio; puede causar irritación de boca, babeo, vómitos y dificultad para tragar `[F13]`.
- **Sansevieria** (*Dracaena trifasciata*): tóxica para perros y gatos por saponinas; puede causar náuseas, vómitos y diarrea `[F14]`.

### 12. **Fuentes y derechos** (`#fuentes`) — carga diferida
Catálogo completo cargado desde `src/infrastructure/data/sources.json` con:
- Pestañas por tema (**Todas**, **Turberas**, **Biodiversidad**, **Cuidados**, **Compost**, **Plagas**, **Mascotas**, **RHS**) con contador por categoría.
- Buscador instantáneo por ID, organismo, título, tema o año.
- Fecha de consulta (`29-12-2026`), enlace externo en nueva pestaña y avisos discretos de verificación.

### 13. Pie de página
- Lema: *«Una vida más verde empieza contigo.»*
- *«Un proyecto de autor anónimo»*
- *«Autor y responsable editorial: Anónimo.»*
- *«© 2026 Anónimo. La información citada pertenece a sus respectivas fuentes.»*
- Botón **Instalar app** (cuando el navegador dispara `beforeinstallprompt`) y enlace **Volver al inicio ↑**.


## Fuentes citadas y estado de verificación

Fecha de consulta de todas las fuentes: **`29-12-2026`**. No se copian párrafos, fotografías, logotipos ni gráficos de las fuentes.

| ID | Organismo | Título | Año | Tema | Verificación HTTP (29-12-2026) |
|---|---|---|---|---|---|
| F1 | FAO | Turberas — Panorama general | — | turberas | `200 OK` |
| F2 | PNUMA | Atlas de turberas: se están deteriorando en 177 países | 2024 | turberas | `403` en petición automatizada (puede abrir en navegador) |
| F3 | PNUMA | Informe: conservar y restaurar las turberas | 2021 | turberas | `403` en petición automatizada (puede abrir en navegador) |
| F4 | Primicias (estudio del Inabio) | Abejas en Quito: parques, espacios verdes y plantas | — | biodiversidad | `200 OK` |
| F5 | Vistazo (Jardín Botánico de Quito) | Siete Hábitats Ecológicos Urbanos en el Parque Bicentenario | 2026 | biodiversidad | `200 OK` |
| F6 | Infobae (citando a la RHS) | 10 plantas de interior para rincones con poca luz | 2026 | cuidados | `200 OK` |
| F7 | Cronista (citando al Jardín Botánico UNAM) | Cuidado en maceta y riesgo de encharcamiento | — | cuidados | `200 OK` |
| F8 | Helvetas | Manual de suelos (PDF) | — | compost | `200 OK` |
| F9 | FAO — Huerta para todos (vía Magdalena) | Abono orgánico o compost (PDF) | — | compost | Error SSL/TLS en el servidor remoto |
| F10 | UNAM FES Zaragoza | Plagas y control en huertos (PDF) | 2023 | plagas | Timeout en petición automatizada |
| F11 | MITECO / CENEAM | Pon un huerto en el balcón (PDF) | 2013 | plagas | `200 OK` |
| F12 | Jardín Botánico de Quito | Guía HEU: Flora, Fauna y Funga (PDF) | 2026 | biodiversidad | `200 OK` (declara derechos reservados) |
| F13 | ASPCA | Toxic and Non-toxic Plants: Mother-in-Law / *Monstera deliciosa* (en inglés) | — | mascotas | `200 OK` |
| F14 | La Crónica de Hoy (citando a la ASPCA) | Lengua de suegra: cuidados y toxicidad | 2026 | mascotas | `200 OK` |
| RHS1 | Royal Horticultural Society (RHS) | Cuidados de interior (*Growing guide*) | — | rhs | `200 OK` |
| RHS2 | Royal Horticultural Society (RHS) | Por qué elegir sin turba (*Peat-free gardening*) | — | rhs | `200 OK` |
| RHS3 | Royal Horticultural Society (RHS) | Cultivo de albahaca (*Grow your own basil*) | — | rhs | `200 OK` |
| RHS4 | Royal Horticultural Society (RHS) | *Monstera deliciosa*: ficha botánica | — | rhs | `200 OK` |
| RHS5 | Royal Horticultural Society (RHS) | Sansevieria (*Dracaena trifasciata*): ficha botánica | — | rhs | `200 OK` |

## Tecnologías

- **React 19** y **Vite 8**
- **CSS con variables** (tokens de color claro/oscuro, tipografía y espaciado)
- **@fontsource/lora** y **@fontsource/inter** (fuentes locales, aptas para offline)
- **Motion 15** (animaciones con `MotionConfig reducedMotion="user"`)
- **vite-plugin-pwa** (generación de Service Worker y manifiesto web con Workbox)
- **ESLint 10** (calidad y cumplimiento estricto de fronteras por capas)
- **Vitest 5** (pruebas unitarias)

## Cómo ejecutar el proyecto

### Requisitos
- **Node.js** (versión LTS recomendada)
- **npm**

### Pasos

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev
```

Abre la URL local que muestre Vite en la terminal (por defecto `http://localhost:5173`).

### Probar la compilación de producción y la PWA

El Service Worker y el modo sin conexión se prueban sobre la compilación de producción:

```bash
npm run build
npm run preview
```

Abre la URL de vista previa (por defecto `http://localhost:4173`).


## Comandos disponibles

| Comando | Acción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo con recarga en caliente |
| `npm run build` | Compila la app para producción en `dist/` y genera `sw.js` + manifiesto PWA |
| `npm run preview` | Sirve localmente la carpeta `dist/` para probar la compilación y el modo offline |
| `npm run lint` | Ejecuta ESLint y verifica las reglas de arquitectura entre capas |
| `npm run test` | Ejecuta las pruebas unitarias con Vitest (`domain` y `application`) |
| `npm run test:watch` | Ejecuta Vitest en modo observación |


## Estructura completa del proyecto

```text
proyecto_reciclaje/
├── eslint.config.js                         # Reglas ESLint y fronteras entre capas
├── index.html                               # Documento base y script inicial de tema
├── package.json                             # Dependencias, scripts y autor ("Anónimo")
├── package-lock.json
├── README.md                                # Documentación del proyecto
├── vite.config.js                           # Configuración de Vite y vite-plugin-pwa
├── public/
│   └── icons/
│       ├── apple-touch-icon.png
│       ├── icon.svg
│       ├── icon-192.png
│       ├── icon-512.png
│       └── icon-maskable-512.png
└── src/
    ├── domain/                              # Entidades y reglas puras (sin React ni navegador)
    │   ├── index.js                         # Exportaciones públicas del dominio
    │   ├── entities/
    │   │   ├── Fuente.js                    # Validación y temas de fuentes
    │   │   ├── Planta.js                    # Entidad Planta, niveles de luz y revisión de sustrato
    │   │   └── Riego.js                     # Entidad Riego, validación y orden cronológico
    │   ├── rules/
    │   │   ├── csv.js                       # Escape seguro RFC 4180 y generación CSV
    │   │   └── resumen.js                   # Métricas y agrupación de riegos por semana
    │   └── __tests__/
    │       └── domain.test.js               # Pruebas unitarias del dominio
    ├── application/                         # Casos de uso y hooks (repositorios inyectados)
    │   ├── index.js
    │   ├── hooks/
    │   │   └── useMiJardin.js               # Hook de estado y acciones para Mi jardín
    │   ├── use-cases/
    │   │   ├── calcularResumenJardin.js
    │   │   ├── exportarHistorialCsv.js
    │   │   ├── filtrarFuentes.js
    │   │   ├── filtrarPlantas.js
    │   │   ├── gestionarPlantas.js          # Agregar, editar y eliminar plantas
    │   │   └── registrarRiego.js            # Registrar y eliminar riegos
    │   └── __tests__/
    │       └── application.test.js          # Pruebas unitarias con repositorio en memoria
    ├── infrastructure/                      # Almacenamiento, JSON local y PWA
    │   ├── data/
    │   │   ├── content.js                   # Textos editoriales y configuración de secciones
    │   │   └── sources.json                 # Catálogo verificable F1–F14 y RHS1–RHS5
    │   ├── pwa/
    │   │   └── registerPwa.js               # Suscripción a instalación PWA y estado de red
    │   ├── repositories/
    │   │   ├── jsonSourceRepository.js      # Implementa repositorio de fuentes
    │   │   └── staticContentRepository.js   # Expone contenido editorial
    │   └── storage/
    │       ├── localStorageGardenRepository.js  # Persistencia de plantas y riegos
    │       └── localStorageThemeRepository.js   # Persistencia del tema claro/oscuro
    ├── presentation/                        # Componentes, secciones, estilos e imágenes
    │   ├── assets/
    │   │   └── images/
    │   │       ├── albahaca.webp
    │   │       ├── hero.webp
    │   │       ├── monstera.webp
    │   │       └── sansevieria.webp
    │   ├── components/
    │   │   ├── AnimatedTitle.jsx / .css
    │   │   ├── Button.jsx / .css
    │   │   ├── Footer.jsx / .css
    │   │   ├── InstallButton.jsx / .css
    │   │   ├── Navbar.jsx / .css
    │   │   ├── OfflineNotice.jsx / .css
    │   │   ├── PlantCard.jsx / .css
    │   │   ├── SourceCitation.jsx / .css
    │   │   ├── Tabs.jsx / .css              # Componente reutilizable de pestañas accesibles
    │   │   └── ThemeToggle.jsx / .css
    │   ├── sections/
    │   │   ├── Aprende.jsx / .css           # Riego, Compost, Plagas (pestañas)
    │   │   ├── Biodiversidad.jsx / .css     # Proyecto, Especies, Polinizadores (pestañas)
    │   │   ├── Crecimiento.jsx / .css       # Tabla de tiempos orientativos
    │   │   ├── Cuidados.jsx / .css          # 4 pasos básicos de cuidado
    │   │   ├── Fuentes.jsx / .css           # Pestañas por tema y buscador
    │   │   ├── Habitos.jsx / .css           # Hábitos sostenibles
    │   │   ├── Hero.jsx / .css              # Portada
    │   │   ├── Manifiesto.jsx / .css        # Franja manifiesto
    │   │   ├── Mascotas.jsx / .css          # Toxicidad Monstera y Sansevieria (pestañas)
    │   │   ├── MiJardin.jsx / .css          # Resumen, Mis plantas, Historial + CSV
    │   │   ├── PlanetaCifras.jsx / .css     # Turberas y Biodiversidad en Quito
    │   │   └── Plantas.jsx / .css           # Fichas de Monstera, Sansevieria y Albahaca
    │   └── styles/
    │       ├── global.css                   # Estilos base, utilidades, formularios y tablas
    │       └── tokens.css                   # Variables CSS de ambos temas
    └── app/                                 # Arranque, proveedores e inyección de dependencias
        ├── App.jsx                          # Composición general y carga diferida (lazy)
        ├── main.jsx                         # Punto de entrada de React y fuentes
        ├── context/
        │   └── AppDependenciesContext.jsx   # Contexto de dependencias inyectadas
        └── providers/
            └── AppProvider.jsx              # Instancia repositorios y gestiona tema/MotionConfig
```

---

## Arquitectura por capas y reglas ESLint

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

Reglas aplicadas automáticamente al ejecutar `npm run lint` (`eslint.config.js`):
- `domain` no importa React, APIs del navegador (`window`, `document`, `localStorage`, `sessionStorage`, `navigator`, `fetch`) ni otras capas.
- `application` solo importa `domain` (y React en hooks); recibe repositorios por inyección y no accede a `localStorage` ni archivos JSON.
- `infrastructure` implementa los contratos documentados y no puede depender de `presentation` ni de `app`.
- `presentation` nunca importa `infrastructure` ni JSON directamente y nunca usa `localStorage` / `sessionStorage`.
- Solo `app` conecta todas las capas.


## Resumen de auditoría (Fase 1 → Fase 2)

- **Estructura plana → arquitectura por capas:** reorganizada de `components/`, `data/`, `hooks/`, `styles/` a `domain/`, `application/`, `infrastructure/`, `presentation/` y `app/`.
- **Autoría:** se eliminaron todas las menciones a nombres personales en textos y metadatos y se sustituyeron por `Anónimo`.
- **Desacoplamiento de navegador y almacenamiento:** la persistencia del tema (`useTheme`) y los eventos PWA (`InstallButton`) se movieron a `infrastructure/` y se inyectan desde `app/`.
- **Fuentes estructuradas:** se separó el contenido monolítico en `sources.json` (F1–F14 y RHS1–RHS5, consulta `29-12-2026`) y un repositorio de contenido editorial.
- **Nuevas funcionalidades y navegación:** se añadieron `Tabs` reutilizable, **Mi jardín**, **Planeta en cifras**, **Aprende**, **Biodiversidad cerca de ti**, **Plantas y mascotas**, **Fuentes** con búsqueda/pestañas y la barra con **Mi jardín**, **Aprende**, **Cifras** y **Más**.
- **Limpieza y rendimiento:** se agregó carga diferida (`React.lazy` + `Suspense`), se eliminó `.sr-only` duplicado en `AnimatedTitle.css`, se centralizó la importación de `Button.css`, se renombró `plantImages` a `monsteraImg`, se añadió `id="crecimiento"` y se corrigió el cierre por clic fuera en `Navbar`.
- **Calidad:** se incorporaron reglas de frontera en ESLint y pruebas unitarias con Vitest (`11/11` pruebas pasando).


## Despliegue

La aplicación puede publicarse en servicios de hosting estático
compatibles, como Netlify o Vercel.

Configuración habitual:

1.  Importar el repositorio desde GitHub.
2.  Establecer `npm run build` como comando de compilación.
3.  Configurar `dist` como directorio de publicación.

La aplicación no necesita un backend para las funciones descritas de
**Mi jardín**, ya que sus datos se guardan en el navegador del usuario.
Ten en cuenta que `localStorage` es específico de cada navegador y
dispositivo; no sincroniza automáticamente los registros entre ellos.

------------------------------------------------------------------------

**Aviso:** la información sobre plantas es orientativa y no sustituye el
criterio de un profesional. Ante una ingestión por parte de una mascota,
contacta con tu veterinario.

**© 2026 Melva P. Suarez.** La información citada pertenece a sus
respectivas fuentes.
