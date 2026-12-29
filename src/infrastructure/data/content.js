export const nav = {
  logo: 'raíz.',
  primaryLinks: [
    { label: 'Mi jardín', href: '#mi-jardin' },
    { label: 'Aprende', href: '#aprende' },
    { label: 'Cifras', href: '#cifras' },
  ],
  moreLabel: 'Más',
  moreLinks: [
    { label: 'Cuidados', href: '#cuidados' },
    { label: 'Plantas', href: '#plantas' },
    { label: 'Crecimiento', href: '#crecimiento' },
    { label: 'Planeta', href: '#planeta' },
    { label: 'Biodiversidad', href: '#biodiversidad' },
    { label: 'Mascotas', href: '#mascotas' },
    { label: 'Fuentes', href: '#fuentes' },
  ],
  themeDark: '◐ Tema oscuro',
  themeLight: '◐ Tema claro',
  cta: 'Mi jardín ↗',
  menuOpen: 'Abrir menú',
  menuClose: 'Cerrar menú',
}

export const hero = {
  eyebrow: 'UN POCO DE VERDE. UN GRAN CAMBIO.',
  titleLine1: 'Cultiva vida.',
  titleLine2: 'Cuida el planeta.',
  paragraph:
    'Tu conexión con la naturaleza empieza en una maceta. Aprende a cuidar tus plantas y a crear un mundo más verde, un pequeño hábito a la vez.',
  primaryCta: 'Abrir Mi jardín ↗',
  secondaryCta: 'Aprende a cuidarla ↓',
  footerNote: 'SIN PRISAS. CON RAÍCES.',
  imageAlt:
    'Hojas verdes de monstera iluminadas con luz natural sobre un fondo cálido',
  floatTitle: 'Monstera deliciosa',
  floatSubtitle: 'Luz indirecta · Mucha vida',
}

export const manifesto = [
  'Crecer a tu ritmo',
  'Conectar con la tierra',
  'Cuidar lo que importa',
  'Vivir más verde',
]

export const cuidados = {
  label: '01 / EL ARTE DE CUIDAR',
  title: 'No necesitas un don. Solo atención.',
  items: [
    {
      number: '01',
      title: 'Luz que les sienta bien',
      text: 'Observa tu espacio. Las tropicales suelen preferir luz brillante indirecta; las suculentas necesitan más sol. Adapta la ubicación poco a poco.',
    },
    {
      number: '02',
      title: 'Riega, no ahogues',
      text: 'Comprueba el sustrato antes de regar. Si está seco a la profundidad que necesita tu planta, riega a fondo y vacía el agua del plato.',
    },
    {
      number: '03',
      title: 'Raíces con espacio',
      text: 'Elige una maceta con drenaje y una mezcla adecuada. Trasplanta cuando las raíces ocupen el recipiente, no por calendario.',
    },
    {
      number: '04',
      title: 'Observa y acompaña',
      text: 'Revisa el envés de las hojas, limpia el polvo y retira partes secas. Abona solo durante el crecimiento y según la etiqueta.',
    },
  ],
}

export const plantas = {
  label: '02 / ENCUENTRA TU COMPAÑERA VERDE',
  title: 'Hay una planta para ti.',
  intro: 'Tres formas de empezar. Elige según tu luz, tu espacio y tu ritmo.',
  caution:
    'Precaución: monstera y sansevieria pueden ser tóxicas al ingerirse. Manténlas fuera del alcance de mascotas y niños.',
  items: [
    {
      category: 'TROPICAL · INTERIOR',
      name: 'Monstera',
      scientific: 'Monstera deliciosa',
      light: 'Luz indirecta brillante',
      tips: ['Deja secar la capa superior.', 'Mantén lejos del sol intenso.'],
      image: 'monstera.webp',
      alt: 'Planta monstera deliciosa con hojas grandes y recortadas',
    },
    {
      category: 'SUCULENTA · INTERIOR',
      name: 'Sansevieria',
      scientific: 'Dracaena trifasciata',
      light: 'Luz indirecta; tolera poca luz',
      tips: [
        'Deja secar el sustrato entre riegos.',
        'Con poca luz crecerá más despacio.',
      ],
      image: 'sansevieria.webp',
      alt: 'Planta sansevieria de hojas erguidas y rayadas',
    },
    {
      category: 'AROMÁTICA · BALCÓN',
      name: 'Albahaca',
      scientific: 'Ocimum basilicum',
      light: 'Lugar cálido y muy luminoso',
      tips: ['Mantén humedad sin encharcar.', 'Pinza las puntas para ramificar.'],
      image: 'albahaca.webp',
      alt: 'Planta de albahaca con hojas verdes frescas',
    },
  ],
}

export const crecimiento = {
  label: '03 / TODO A SU TIEMPO',
  title: 'Lo bueno echa raíces.',
  intro:
    'Cada especie tiene su propio reloj. La luz, el clima y el cuidado cambian su velocidad de crecimiento.',
  headers: ['PLANTA', 'TIEMPO DE REFERENCIA', 'QUÉ SIGNIFICA'],
  rows: [
    {
      planta: 'Monstera',
      tiempo: '10–20 años',
      significado: 'Altura final de referencia¹',
    },
    {
      planta: 'Sansevieria',
      tiempo: '5–10 años',
      significado: 'Altura final de referencia¹',
    },
    {
      planta: 'Albahaca',
      tiempo: '10–14 días',
      significado: 'Cosecha como microbrotes²',
    },
  ],
  notes: [
    '¹ Rangos orientativos de RHS; en maceta puede no alcanzar su tamaño final.',
    '² No equivale a una planta adulta. Depende de luz y temperatura.',
  ],
}

export const habitos = {
  label: '04 / PEQUEÑOS HÁBITOS, MÁS FUTURO',
  title: 'Cuidar una planta también es cuidar lo que nos rodea.',
  intro: 'Empieza con lo que tienes. Hazlo un poco mejor cada día.',
  items: [
    {
      number: '01',
      title: 'Cada gota cuenta',
      text: 'Aprovecha el agua de lluvia cuando sea seguro y esté permitido. Riega el sustrato, no por rutina.',
    },
    {
      number: '02',
      title: 'Menos turba, más vida',
      text: 'Busca sustratos sin turba: conservar las turberas ayuda a proteger hábitats y reservas de carbono.',
    },
    {
      number: '03',
      title: 'Reutiliza y comparte',
      text: 'Reutiliza macetas limpias, comparte esquejes y elige plantas nativas de tu zona para apoyar a polinizadores.',
    },
  ],
}

export const planetaCifras = {
  label: '05 / PLANETA EN CIFRAS',
  title: 'Datos verificables para mirar más lejos.',
  intro:
    'Cifras seleccionadas con su organismo, año cuando consta y enlace a la fuente original. No mezclamos estimaciones distintas.',
  tabs: [
    {
      id: 'turberas',
      label: 'Turberas',
      cards: [
        {
          id: 'superficie',
          valor: '3 %',
          titulo: 'Superficie terrestre',
          explicacion:
            'Las turberas ocupan cerca del 3 % de la superficie terrestre mundial.',
          organismo: 'FAO',
          anio: null,
          sourceId: 'F1',
        },
        {
          id: 'carbono-fao',
          valor: '~20 %',
          titulo: 'Carbono del suelo (estimación FAO)',
          explicacion:
            'Almacenan cerca del 20 % del carbono del suelo mundial según la estimación de la FAO.',
          organismo: 'FAO',
          anio: null,
          sourceId: 'F1',
          notaEstimacion: 'Estimación distinta a la del PNUMA (2024).',
        },
        {
          id: 'carbono-pnuma',
          valor: 'Hasta 1/3',
          titulo: 'Carbono del suelo (estimación PNUMA)',
          explicacion:
            'El atlas de turberas del PNUMA señala que pueden almacenar hasta un tercio del carbono del suelo mundial.',
          organismo: 'PNUMA',
          anio: '2024',
          sourceId: 'F2',
          notaEstimacion: 'Estimación distinta a la de la FAO.',
        },
        {
          id: 'emisiones',
          valor: '~5 %',
          titulo: 'Emisiones globales de GEI',
          explicacion:
            'Alrededor del 5 % de las emisiones mundiales de gases de efecto invernadero se atribuyen a turberas drenadas y degradadas.',
          organismo: 'FAO',
          anio: null,
          sourceId: 'F1',
        },
        {
          id: 'reduccion',
          valor: '800 Mt/año',
          titulo: 'Potencial de reducción anual',
          explicacion:
            'Proteger y restaurar las turberas podría reducir las emisiones en 800 millones de toneladas al año.',
          organismo: 'PNUMA',
          anio: '2021',
          sourceId: 'F3',
        },
      ],
      chartTitle: 'Comparación de porcentajes reportados sobre turberas',
      chartNote:
        'Las dos estimaciones de carbono del suelo provienen de organismos distintos y se muestran por separado.',
      chartItems: [
        {
          id: 'c-sup',
          etiqueta: 'Superficie terrestre',
          valor: 3,
          valorTexto: '3 %',
          fuente: 'FAO [F1]',
          referencia: 'Superficie terrestre mundial',
        },
        {
          id: 'c-emi',
          etiqueta: 'Emisiones GEI (drenadas)',
          valor: 5,
          valorTexto: '5 %',
          fuente: 'FAO [F1]',
          referencia: 'Emisiones mundiales de GEI',
        },
        {
          id: 'c-fao',
          etiqueta: 'Carbono del suelo (FAO)',
          valor: 20,
          valorTexto: '~20 %',
          fuente: 'FAO [F1]',
          referencia: 'Estimación FAO sobre carbono del suelo',
        },
        {
          id: 'c-pnuma',
          etiqueta: 'Carbono del suelo (PNUMA, 2024)',
          valor: 33.3,
          valorTexto: 'Hasta 1/3 (~33 %)',
          fuente: 'PNUMA, 2024 [F2]',
          referencia: 'Estimación PNUMA sobre carbono del suelo',
        },
      ],
    },
    {
      id: 'quito',
      label: 'Biodiversidad en Quito',
      cards: [
        {
          id: 'abejas',
          valor: '31',
          titulo: 'Morfoespecies de abejas',
          explicacion:
            'Identificadas en áreas verdes de Quito según estudio del Inabio.',
          organismo: 'Inabio (vía Primicias)',
          anio: null,
          sourceId: 'F4',
        },
        {
          id: 'plantas-bicentenario',
          valor: '+5.900',
          titulo: 'Plantas nativas en 1.750 m²',
          explicacion:
            'Más de 5.900 plantas nativas en 1.750 m² de Hábitats Ecológicos Urbanos del Parque Bicentenario.',
          organismo: 'Jardín Botánico de Quito (vía Vistazo)',
          anio: '2026',
          sourceId: 'F5',
        },
      ],
      tableCaption: 'Resumen de datos de biodiversidad urbana en Quito',
      tableRows: [
        {
          indicador: 'Morfoespecies de abejas en áreas verdes',
          valor: '31',
          ambito: 'Parques y espacios verdes de Quito',
          sourceId: 'F4',
        },
        {
          indicador: 'Plantas nativas establecidas',
          valor: 'Más de 5.900',
          ambito: 'Parque Bicentenario (HEU)',
          sourceId: 'F5',
        },
        {
          indicador: 'Superficie de Hábitats Ecológicos Urbanos',
          valor: '1.750 m²',
          ambito: 'Parque Bicentenario',
          sourceId: 'F5',
        },
      ],
    },
  ],
}

export const aprende = {
  label: '06 / APRENDE',
  title: 'Guía práctica en tres frentes.',
  intro:
    'Principios claros y resumidos para cuidar tus macetas con criterio y sin mitos.',
  tabs: [
    {
      id: 'riego',
      label: 'Riego',
      titulo: 'Escucha al sustrato, no al calendario',
      items: [
        {
          titulo: 'Decide según la humedad real',
          texto:
            'Comprueba la humedad real del sustrato antes de regar, en lugar de seguir un calendario fijo.',
          sourceId: 'F6',
        },
        {
          titulo: 'Evita el encharcamiento',
          texto:
            'El exceso de agua puede pudrir las raíces. Asegúrate de usar macetas con buen drenaje.',
          sourceId: 'F7',
        },
      ],
    },
    {
      id: 'compost',
      label: 'Compost',
      titulo: 'Nutre la tierra a partir de restos orgánicos',
      items: [
        {
          titulo: 'Qué es y para qué sirve',
          texto:
            'El compost se forma al descomponerse residuos orgánicos y sirve para nutrir el sustrato de las macetas.',
          sourceId: 'F8',
        },
        {
          titulo: 'Con qué se puede preparar',
          texto:
            'Puede prepararse con restos de cocina y vegetales, además de estiércol.',
          sourceId: 'F9',
        },
      ],
    },
    {
      id: 'plagas',
      label: 'Plagas',
      titulo: 'Observación constante antes que prisa',
      items: [
        {
          titulo: 'Detección temprana',
          texto:
            'Revisa las plantas de forma continua para identificar la presencia de plagas a tiempo.',
          sourceId: 'F10',
        },
        {
          titulo: 'Acciones sencillas en balcones',
          texto:
            'En balcones, a veces basta con retirar los insectos a mano o con un paño.',
          sourceId: 'F11',
        },
      ],
    },
  ],
}

export const biodiversidad = {
  label: '07 / BIODIVERSIDAD CERCA DE TI',
  title: 'Naturaleza urbana en Quito.',
  intro:
    'Un ejemplo local de restauración ecológica y convivencia con polinizadores urbanos.',
  tabs: [
    {
      id: 'proyecto',
      label: 'Proyecto',
      titulo: 'Hábitats Ecológicos Urbanos',
      texto:
        'Iniciativa liderada por el Jardín Botánico de Quito, con apoyo municipal y financiamiento del Fondo Ambiental.',
      sourceId: 'F5',
    },
    {
      id: 'especies',
      label: 'Especies registradas',
      titulo: 'Algunas especies mencionadas en la guía HEU',
      nota: 'La guía incluye especies nativas y ornamentales; aquí se listan sin etiquetar ninguna como nativa sin comprobación.',
      especies: [
        { nombreComun: 'Cholán', nombreCientifico: 'Tecoma stans' },
        { nombreComun: 'Arupo', nombreCientifico: 'Chionanthus pubescens' },
        { nombreComun: 'Ñachag', nombreCientifico: 'Bidens andicola' },
        { nombreComun: 'Salvia morada', nombreCientifico: 'Salvia pichinchensis' },
      ],
      sourceId: 'F12',
    },
    {
      id: 'polinizadores',
      label: 'Polinizadores',
      titulo: 'Plantas nativas y abejas urbanas',
      texto:
        'Las plantas nativas cumplen un papel importante para sostener a las abejas presentes en Quito.',
      sourceId: 'F4',
    },
  ],
}

export const mascotas = {
  label: '08 / PLANTAS Y MASCOTAS',
  title: 'Convive con cuidado.',
  intro:
    'Algunas plantas de interior frecuentes pueden resultar tóxicas para perros y gatos al ingerirse.',
  aviso: 'Ante una ingestión, contacta a tu veterinario.',
  tabs: [
    {
      id: 'monstera-mascota',
      label: 'Monstera',
      cientifico: 'Monstera deliciosa',
      toxicidad: 'Tóxica para perros y gatos',
      compuesto: 'Cristales de oxalato de calcio',
      sintomas:
        'Puede causar irritación de boca, babeo, vómitos y dificultad para tragar.',
      sourceId: 'F13',
    },
    {
      id: 'sansevieria-mascota',
      label: 'Sansevieria',
      cientifico: 'Dracaena trifasciata',
      toxicidad: 'Tóxica para perros y gatos',
      compuesto: 'Saponinas',
      sintomas: 'Puede causar náuseas, vómitos y diarrea.',
      sourceId: 'F14',
    },
  ],
}

export const miJardin = {
  label: 'MI JARDÍN',
  title: 'Tu espacio verde, en tu navegador.',
  intro:
    'Registra tus plantas y anota cada riego. Los datos se guardan solo en este dispositivo.',
  notaIntervalo:
    'El intervalo que elijas solo sirve para recordarte revisar el sustrato, nunca para ordenar regar.',
  emptyTitle: 'Aún no tienes plantas en tu jardín',
  emptyText:
    'Agrega tu primera planta para llevar un registro de su luz, ubicación y riegos.',
  emptyCta: 'Agregar mi primera planta',
}

export const fuentes = {
  label: '09 / FUENTES Y DERECHOS',
  title: 'Información con origen verificable.',
  intro:
    'Fecha de consulta: 29-12-2026. Resumimos ideas clave sin reproducir textos extensos, fotos, logos ni gráficos de las fuentes.',
}

export const footer = {
  tagline: 'Una vida más verde empieza contigo.',
  copyright:
    '© 2026 Anónimo. La información citada pertenece a sus respectivas fuentes.',
  credit: 'Un proyecto de autor anónimo',
  editorial: 'Autor y responsable editorial: Anónimo.',
  backToTop: 'Volver al inicio ↑',
}
