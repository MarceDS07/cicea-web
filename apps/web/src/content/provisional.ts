/**
 * CONTENIDO PROVISORIO, copiado tal cual del sitio actual (cognicionnumerica.cicea.uy).
 * Se reemplaza por las consultas a Sanity en la fase de desarrollo del CMS.
 * Las formas de los tipos siguen el modelo de contenido del brief.
 * Publicaciones y difusión ya están actualizadas (dic. 2026) y viven en sus propios archivos.
 * `en` vacío = no traducido: la página en inglés lo indica, sin mezclar idiomas en silencio.
 */

type L = { es: string; en?: string };

export interface Proyecto {
  slug: string;
  inicio: number;
  titulo: L;
  /** Opcional: el CV de proyectos no trae descripciones y no se inventan */
  resumen?: L;
  financiador?: string;
  /** Período, p. ej. "Febrero 2025 – Febrero 2026" */
  periodo?: L;
  /** Investigadores principales */
  responsables?: string[];
  /** Proyecto marco al que pertenece, p. ej. "Proyecto Tutor Matemático Virtual" */
  marco?: L;
  /** Etapa actual, p. ej. "Propuesta de investigación" */
  estado?: L;
  pregunta?: L;
  poblacion?: L;
  /** Cómo se hace: una línea por etapa */
  etapas?: L[];
  equipo?: string[];
}

export interface Recurso {
  titulo: L;
  publico: ("docentes" | "familias" | "investigadores")[];
  tipo: "app" | "libro" | "plataforma";
  descripcion: L;
}

export interface Persona {
  nombre: string;
  formacion?: string;
  /** Premios y distinciones (también aparecen en Difusión) */
  distinciones?: L[];
  /** Grupo en la página de Equipo (ver `categoriasEquipo` para el orden y los títulos) */
  categoria: CategoriaEquipo;
}

export type CategoriaEquipo = "coordinacion" | "investigacion" | "externo" | "alumni";

/**
 * Títulos y orden de los grupos de Equipo, al estilo de los laboratorios de referencia
 * (Carleton Math Lab, MCLL, MEMAT). Un grupo sin integrantes no se muestra.
 * "Equipo de investigación" agrupa a quienes todavía no tienen un rol confirmado
 * (investigador, estudiante de posgrado, asistente); se pueden separar cuando se confirmen.
 */
export const categoriasEquipo: { id: CategoriaEquipo; titulo: L }[] = [
  { id: "coordinacion", titulo: { es: "Coordinación", en: "Coordination" } },
  { id: "investigacion", titulo: { es: "Equipo de investigación", en: "Research team" } },
  { id: "externo", titulo: { es: "Colaboradores externos", en: "External collaborators" } },
  { id: "alumni", titulo: { es: "Alumni", en: "Alumni" } },
];

const listaProyectos: Proyecto[] = [
  {
    // Fuente: "Propuesta 2: Tutoría y Brecha de Género" y su presentación (dic. 2026)
    slug: "tutoria-y-brecha-de-genero",
    inicio: 2026,
    titulo: { es: "Tutoría y brecha de género" },
    marco: { es: "Proyecto Tutor Matemático Virtual" },
    estado: { es: "Propuesta de investigación", en: "Research proposal" },
    resumen: {
      es: "Investiga si los tutores matemáticos basados en grandes modelos de lenguaje (inteligencia artificial) tratan distinto a niñas y niños según el género atribuido al estudiante. El experimento se hace primero con estudiantes simulados; después, si resulta pertinente y se aprueba, se evaluará el aprendizaje de estudiantes de 3.º de primaria antes y después de interactuar con un tutor validado.",
    },
    pregunta: {
      es: "¿Qué características debe tener un tutor virtual para favorecer el aprendizaje matemático de niñas y niños, independientemente de su género?",
    },
    poblacion: { es: "Estudiantes de 3.º de primaria" },
    etapas: [
      { es: "Identificar los sesgos del modelo: un tutor con un prompt neutral conversa con un estudiante de guion fijo; el mismo guion se repite con pares de nombres (Juan/María, John/Mary, Yusuf/Maryam) y un juez ciego al género evalúa cada turno." },
      { es: "Definir dos tutores: los perfiles observados con nombres de niños y de niñas se traducen en dos prompts (P1 y P2) y se valida que los reproduzcan." },
      { es: "Evaluar el aprendizaje: estudiantes de 3.º de primaria hacen una prueba (SEA o Aristas), interactúan con P1 o P2 y repiten una prueba equivalente; se compara el progreso de niñas y niños con cada tutor." },
    ],
    equipo: ["Juliana Latorre", "Ignacio Remersaro", "Guillermo Trinidad", "Alejandro Maiche"],
  },
  {
    // Fuente: correo de Nadir Díaz, "Proyecto Cogn Matemática | Charlas Numéricas" (4 dic. 2026).
    // El correo no trae año de inicio, período, financiador ni resto del equipo: inicio 2026 es provisorio, a confirmar.
    slug: "charlas-numericas",
    inicio: 2026,
    titulo: { es: "Charlas Numéricas" },
    resumen: {
      es: "Las Charlas Numéricas son una práctica educativa cuyo objetivo es desarrollar un repertorio variado de estrategias para resolver problemas aritméticos. A través de un estudio de intervención, evaluamos el impacto de tres meses de Charlas Matemáticas en el desarrollo de competencias matemáticas en niños y niñas de 3.º, 4.º y 5.º grado de Educación Primaria.",
    },
    poblacion: { es: "Niñas y niños de 3.º, 4.º y 5.º grado de Educación Primaria" },
    equipo: ["Nadir Díaz"],
  },
  {
    slug: "aprendiendo-matematica-pares-maquinas",
    inicio: 2020,
    titulo: { es: "Aprendiendo matemática a través de la interacción con pares y máquinas inteligentes" },
    resumen: { es: "Proyecto financiado por la ANII en el que se diseñó una segunda versión de la Prueba Uruguaya de Matemática (PUMA)." },
    financiador: "ANII · Fondo Sectorial de Educación, Inclusión Digital (2019)",
    periodo: { es: "Julio 2020 – Diciembre 2022", en: "July 2020 – December 2022" },
    responsables: ["Alejandro Maiche", "Elizabeth Spelke"],
  },
  {
    slug: "intervenciones-en-el-aula",
    inicio: 2015,
    titulo: { es: "Intervenciones en el aula para favorecer el aprendizaje de la matemática" },
    resumen: { es: "Pequeñas intervenciones para comprender los efectos de distintos programas de estimulación y mejorar las condiciones de niños y adolescentes para aprender matemática." },
  },
  {
    slug: "juegos-de-estimacion-con-cartas",
    inicio: 2014,
    titulo: { es: "Juegos de estimación mediante cartas: favoreciendo el aprendizaje de la matemática" },
    resumen: { es: "Un programa de estimulación del Sistema Numérico Aproximado (sesiones de 20 minutos durante 15 días) llevado a cabo por las propias maestras. Los resultados preliminares muestran una mejora importante de las competencias matemáticas." },
  },
  {
    slug: "jugando-a-estimar",
    inicio: 2013,
    titulo: { es: "Jugando a estimar: preparando el aprendizaje de la matemática" },
    resumen: { es: "Programa de entrenamiento con juegos en tablets para mejorar la precisión del Sistema Numérico Aproximado en 800 niños de 6 años. La mejora en precisión se acompañó de mejoras en el desempeño matemático." },
    financiador: "Plan Ceibal",
    periodo: { es: "Agosto 2013 – Marzo 2014", en: "August 2013 – March 2014" },
    responsables: ["Alejandro Maiche"],
  },
  // Fuente de los siguientes: "CV Proyectos de Alejandro Maiche" (Google Docs, dic. 2026). Sin montos.
  {
    slug: "matematica-temprana-aproximacion",
    inicio: 2025,
    titulo: { es: "Matemática temprana: el poder de la aproximación en el inicio de la escolarización" },
    financiador: "Fundación ReachingU",
    periodo: { es: "Febrero 2025 – Febrero 2026", en: "February 2025 – February 2026" },
    responsables: ["Alejandro Maiche"],
  },
  {
    slug: "prueba-nacional-evaluacion-temprana",
    inicio: 2023,
    titulo: { es: "Prueba nacional y estandarizada para la evaluación temprana de competencias lingüísticas y matemáticas: una clave para el acompañamiento de trayectorias educativas" },
    financiador: "ANII · Fondo Sectorial de Educación, Inclusión Digital (2022)",
    periodo: { es: "Julio 2023 – Diciembre 2024", en: "July 2023 – December 2024" },
    responsables: ["Camila Zugarramurdi", "Alejandro Maiche"],
  },
  {
    slug: "matematica-con-la-tablet",
    inicio: 2015,
    titulo: { es: "Favoreciendo el aprendizaje de la matemática con la tablet: juguemos con el tiempo, el espacio y las cantidades" },
    // Descripción tomada de la página de Recursos del sitio actual (es el proyecto de Matemáticas Monstruosas)
    resumen: { es: "Se desarrollaron materiales que estimulan la estimación de cantidades y la comparación de magnitudes de tiempo, espacio y cantidad, que sirven de base para la matemática formal: el libro y la app Matemáticas Monstruosas." },
    financiador: "ANII · Fondo Sectorial de Educación, Inclusión Digital (2015)",
    periodo: { es: "18 meses", en: "18 months" },
    responsables: ["Alejandro Maiche", "Justin Halberda"],
  },
  {
    slug: "cognicion-numerica-espacio-tiempo",
    inicio: 2015,
    titulo: { es: "Cognición numérica: de la percepción del espacio y del tiempo a la matemática" },
    financiador: "Comisión Sectorial de Investigación Científica (CSIC, Udelar)",
    periodo: { es: "Marzo 2015 – Marzo 2017", en: "March 2015 – March 2017" },
    responsables: ["Alejandro Maiche", "Alejandro Vasquez"],
  },
];

/** De más reciente a más antiguo */
export const proyectos: Proyecto[] = [...listaProyectos].sort((a, b) => b.inicio - a.inicio);


export const recursos: Recurso[] = [
  {
    titulo: { es: "PUMA · Prueba Uruguaya de Matemática", en: "PUMA · Uruguayan Mathematics Test" },
    publico: ["docentes", "investigadores"],
    tipo: "plataforma",
    descripcion: {
      es: "Plataforma que evalúa las competencias matemáticas tempranas en niñas y niños de 5 a 7 años. Se aplica de forma grupal o individual, autoadministrada en tablets, computadoras o celulares.",
    },
  },
  {
    titulo: { es: "Matemáticas Monstruosas (libro)", en: "Matemáticas Monstruosas (book)" },
    publico: ["docentes", "familias"],
    tipo: "libro",
    descripcion: { es: "Actividades pensadas para niños de 2.º y 3.º año de escuela, para trabajar la estimación de cantidades y las magnitudes de tiempo, espacio y cantidad." },
  },
  {
    titulo: { es: "Matemáticas Monstruosas (app)", en: "Matemáticas Monstruosas (app)" },
    publico: ["docentes", "familias"],
    tipo: "app",
    descripcion: { es: "Tres mini-juegos diseñados para las tablets del Plan Ceibal (Android)." },
  },
  {
    titulo: { es: "Pro Futuro: lecturas sobre la cognición matemática temprana" },
    publico: ["docentes", "investigadores"],
    tipo: "libro",
    descripcion: { es: "Libro de lecturas sobre cognición matemática temprana." },
  },
];

export const equipo: Persona[] = [
  {
    nombre: "Alejandro Maiche",
    formacion: "Dr. en Psicología",
    // Fuente: Boletín CIBPsi n.º V (noviembre de 2026)
    distinciones: [{ es: "IMBES Translation Award 2026", en: "2026 IMBES Translation Award" }],
    categoria: "coordinacion",
  },
  { nombre: "Marcela Mena", formacion: "Antropóloga, Mag. en Ciencias Cognitivas", categoria: "investigacion" },
  { nombre: "Paola García", formacion: "Maestra, Mag. en Educación", categoria: "investigacion" },
  { nombre: "Lucia Puyol", categoria: "investigacion" },
  { nombre: "Estela Chauvie", categoria: "investigacion" },
  { nombre: "Natalia Colino", categoria: "investigacion" },
  { nombre: "Nadir Díaz", formacion: "Psicólogo, Mag. en Ciencias Cognitivas", categoria: "investigacion" },
  { nombre: "Pablo Araujo", categoria: "investigacion" },
  // Confirmado por Marcelo (7 dic. 2026). Corresponsable del proyecto CSIC 2015–2017
  { nombre: "Alejandro Vasquez", categoria: "investigacion" },
  { nombre: "Justin Halberda", categoria: "externo" },
  { nombre: "Elizabeth Spelke", categoria: "externo" },
  // Agregado a pedido de Marcelo (7 dic. 2026)
  { nombre: "Daniel Ansari", categoria: "externo" },
  // Pasó a alumni a pedido de Marcelo (7 dic. 2026)
  { nombre: "Dinorah De León", formacion: "Mag. en Ciencias Cognitivas", categoria: "alumni" },
];

export const instituciones: { nombre: string; rol: L }[] = [
  {
    nombre: "ANII",
    rol: { es: "Financió el desarrollo de PUMA y de Matemáticas Monstruosas.", en: "Funded the development of PUMA and Matemáticas Monstruosas." },
  },
  {
    nombre: "Plan Ceibal",
    rol: { es: "Las apps del grupo están pensadas para las tablets de Ceibal.", en: "The group's apps are designed for Ceibal tablets." },
  },
  {
    nombre: "Universidad de la República",
    rol: { es: "El grupo es parte de CICEA, centro de la Udelar.", en: "The group is part of CICEA, a Udelar center." },
  },
];

export interface Post {
  slug: string;
  fecha: string; // ISO
  titulo: L;
  extracto: L;
}

/** Posts del blog actual (último de 2020: se actualizan después de la presentación) */
export const posts: Post[] = [
  {
    slug: "prueba-uruguaya-de-matematica-puma",
    fecha: "2020-11-18",
    titulo: { es: "Prueba Uruguaya de Matemática (PUMA)", en: "Uruguayan Mathematics Test (PUMA)" },
    extracto: {
      es: "Una segunda versión de PUMA: niños de 5 y 6 años resuelven 9 tareas en tablets, guiados por audio, en un recorrido por el país junto a Noa, Enzo y la maestra.",
    },
  },
  {
    slug: "monstruosas",
    fecha: "2017-02-21",
    titulo: { es: "Matemáticas Monstruosas" },
    extracto: {
      es: "Un libro de actividades y una app de tres mini-juegos para trabajar estimación y magnitudes de tiempo, espacio y cantidad.",
    },
  },
  {
    slug: "laschool-2016",
    fecha: "2016-01-22",
    titulo: { es: "LASchool 2016" },
    extracto: { es: "Alejandro Maiche participa en la LASchool 2016 en Buenos Aires, Argentina." },
  },
];

export function formatFecha(iso: string, lang: "es" | "en", precision: "dia" | "mes" | "anio" = "dia") {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(y, (m ?? 1) - 1, d ?? 1));
  return new Intl.DateTimeFormat(lang === "es" ? "es-UY" : "en-US", {
    timeZone: "UTC",
    year: "numeric",
    ...(precision !== "anio" ? { month: "long" } : {}),
    ...(precision === "dia" ? { day: "numeric" } : {}),
  }).format(date);
}

export { publicaciones, registros, type Publicacion, type TipoPublicacion } from "./publicaciones";
export { difusion, type Difusion } from "./difusion";
