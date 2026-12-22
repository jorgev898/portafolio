// Contenido del cómic: la historia de origen, un capítulo por página.
//
// Las viñetas `type` ocupan el sitio de las fotos hasta que haya imágenes.

/**
 * Qué muestra una viñeta:
 * - photo: una foto o captura real (más adelante pasa por el shader de cómic).
 * - scene: una escena 3D con Spiderman haciendo de doble de acción.
 * - type: solo texto grande (un año, una palabra, una onomatopeya).
 * - code: un fragmento real de código o un mensaje de commit.
 */
export type PanelKind = 'photo' | 'scene' | 'type' | 'code'

export type Panel = {
  kind: PanelKind
  /** photo / type / code: el contenido. scene: qué hace Spiderman en la escena. */
  content: string
  /** Solo photo: ruta dentro de public/, p. ej. '/historia/cap1.jpg'. Vacío mientras no haya imagen. */
  src?: string
}

export type Chapter = {
  id: string
  /** Año o periodo, p. ej. '2019' o '2019–2021'. */
  year: string
  title: string
  /** Cartela de narración, en primera persona. Una o dos frases. */
  narration: string
  /** Bocadillo: algo que dijiste o pensaste en ese momento. */
  bubble: string
  sfx: string
  /** La viñeta grande de la página. */
  main: Panel
  /** Las dos viñetas pequeñas de abajo. */
  small: [Panel, Panel]
}

export const COMIC = {
  title: 'Jorge Vergel',
  issue: 'Nº 1 · Origen',
  tagline: 'Desarrollador full-stack: de un proyecto del colegio a apps que se usan a diario.',
}

export const CHAPTERS: Chapter[] = [
  {
    id: 'origen',
    year: 'El colegio',
    title: 'El origen',
    narration:
      'Quería hacer un proyecto para la materia de emprendimiento. Siempre me había interesado la tecnología, así que empecé a indagar más.',
    bubble: '¡Quiero saber cómo se hace esto!',
    sfx: '¡THWIP!',
    main: { kind: 'type', content: 'Curiosidad' },
    small: [
      { kind: 'type', content: 'Una tarea' },
      { kind: 'type', content: 'Una idea' },
    ],
  },
  {
    id: 'primer-proyecto',
    year: 'El colegio',
    title: 'Primer proyecto',
    narration: 'Así nació mi primera página web: un sitio para promocionar productos lácteos.',
    bubble: '¡Mi primera página web!',
    sfx: '¡DEPLOY!',
    main: { kind: 'type', content: 'Lácteos' },
    small: [
      { kind: 'scene', content: 'Spiderman frente al portátil a las 3 de la mañana' },
      { kind: 'type', content: 'Página nº 1' },
    ],
  },
  {
    id: 'el-reto',
    year: '2026',
    title: 'El reto',
    narration:
      'Una app de cartera con una base de datos enorme. Mi reto: que la información de cada usuario cargara en menos tiempo.',
    bubble: '¡Ahora sí carga rápido!',
    sfx: '¡KRAK!',
    main: { kind: 'scene', content: 'Spiderman colgado boca abajo de un «Cargando…»' },
    small: [
      { kind: 'type', content: '+ Datos' },
      { kind: 'type', content: '− Espera' },
    ],
  },
  {
    id: 'hoy',
    year: '2026',
    title: 'Hoy',
    narration:
      'Termino Ingeniería de Sistemas y desarrollo un sistema de compras con Laravel y Vue. Con un compañero creé PairSync, que tiene un tutor de IA.',
    bubble: 'Siempre aprendiendo algo nuevo.',
    sfx: '¡BAM!',
    main: { kind: 'type', content: 'Full-stack' },
    small: [
      { kind: 'type', content: 'Laravel · Vue · React' },
      { kind: 'type', content: 'PairSync' },
    ],
  },
]

/** Contacto: va en la última página, la de «¿Continuará…?». */
export const CONTACT = {
  invite: '¿Tienes un proyecto o una vacante? Escríbeme y hacemos el próximo capítulo.',
  links: [
    { label: 'Correo', href: 'jorgeisaacvergelgarcia@gmail.com' },
    { label: 'GitHub', href: 'github.com/jorgev898' },
    { label: 'LinkedIn', href: '/in/jorge-isaac-vergel-garcía-590247346' },
  ],
}
