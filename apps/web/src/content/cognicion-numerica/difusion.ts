/**
 * Difusión del grupo: prensa, charlas y videos.
 * Fuentes: "CV Notas de Prensa y conferencias Alejandro Maiche" (Google Docs, dic. 2026) y
 * boletines del CIBPsi (mayo 2024 – noviembre 2026; ver nota en cada ítem).
 * Criterio de carga (piloto): notas y charlas sobre cognición numérica, aprendizaje de la matemática,
 * tecnología en el aula y neurociencia aplicada a la educación. Quedan fuera las notas sobre cargos
 * institucionales (Subsecretaría de Educación, INEEd) y la de percepción (La Gaceta de Tucumán, 2012).
 *
 * Fechas: cuando el documento y el enlace no coinciden, se usa la fecha del enlace (ver notas en cada caso).
 */

export interface Difusion {
  titulo: string;
  medio: string;
  fecha: string; // ISO (año-mes o año-mes-día)
  precision: "dia" | "mes" | "anio";
  tipo: "prensa" | "charla" | "video" | "distincion";
  enlace?: string;
  personas?: string;
}

const AM = "Alejandro Maiche";

const items: Difusion[] = [
  // Prensa y medios
  {
    titulo: "Entrevista sobre la prueba PUMA",
    medio: "Subrayado",
    fecha: "2025-01",
    precision: "mes",
    tipo: "video",
    // Enlace a un archivo de Google Drive: verificar que esté compartido públicamente
    enlace: "https://drive.google.com/open?id=1vqyu9DLSGf8PFYaUIRjPWIhaDeZseyPx&usp=drive_fs",
    personas: AM,
  },
  {
    titulo: "Entrevista en el programa Aprendices",
    medio: "La Red",
    fecha: "2024-07",
    precision: "mes",
    tipo: "video",
    enlace: "https://www.youtube.com/watch?v=XaPDX672FCo",
    personas: AM,
  },
  {
    titulo: "Matemáticas tempranas para forjar sociedades más justas",
    medio: "Fundación ProFuturo",
    fecha: "2024-02-02",
    precision: "dia",
    tipo: "prensa",
    enlace: "https://profuturo.education/observatorio/conversaciones/matematicas-tempranas-para-forjar-sociedades-mas-justas/",
    personas: AM,
  },
  {
    titulo: "Niños y tecnología",
    medio: "En la Mira",
    fecha: "2023-06-21",
    precision: "dia",
    tipo: "video",
    enlace: "https://www.youtube.com/watch?v=Ld_lrij_jvQ&t=66s",
    personas: `${AM} y Roberto Balaguer`,
  },
  {
    titulo: "Acompañamientos personalizados, romper brechas de género y diagnósticos más tempranos son claves para mejorar aprendizajes en matemática",
    medio: "la diaria",
    fecha: "2022-10-22",
    precision: "dia",
    tipo: "prensa",
    enlace: "https://ladiaria.com.uy/educacion/articulo/2022/10/acompanamientos-personalizados-romper-brechas-de-genero-y-diagnosticos-mas-tempranos-son-claves-para-mejorar-aprendizajes-en-matematica/",
    personas: AM,
  },
  {
    titulo: "Del ábaco a la tablet: cómo es el vínculo entre la matemática y la tecnología",
    medio: "Infobae",
    fecha: "2022-03-30",
    precision: "dia",
    tipo: "prensa",
    enlace: "https://www.infobae.com/educacion/2022/03/30/alejandro-maiche-en-las-jornadas-de-ticmas-en-montevideo-como-incorporar-la-tecnologia-en-el-aula/",
    personas: AM,
  },
  {
    // El documento la fecha 23/07/2020, pero el enlace es de noviembre de 2021
    titulo: "Congreso SUCCC: cómo los cerebros aprenden",
    medio: "la diaria",
    fecha: "2021-11",
    precision: "mes",
    tipo: "prensa",
    enlace: "https://ladiaria.com.uy/educacion/articulo/2021/11/se-realizara-un-congreso-academico-para-intercambiar-sobre-como-los-cerebros-aprenden/",
    personas: AM,
  },
  {
    titulo: "Aportes de la neurociencia en épocas de pandemia",
    medio: "Fundación Telefónica",
    fecha: "2020-09",
    precision: "mes",
    tipo: "video",
    enlace: "https://www.fundaciontelefonica.com.ar/cultura-digital/conferencias/aportes-de-la-neurociencia-en-epocas-de-pandemia/",
    personas: `${AM} y Facundo Manes`,
  },
  {
    titulo: "Las tecnologías influyen en los procesos de aprendizaje durante la infancia",
    medio: "Carmelo Portal",
    fecha: "2019-09-17",
    precision: "dia",
    tipo: "prensa",
    enlace: "https://www.carmeloportal.com/48603-las-tecnologias-influyen-en-los-procesos-de-aprendizaje-durante-la-infancia",
    personas: AM,
  },
  {
    titulo: "La educación actual y la necesidad de romper con las estructuras clásicas de la escuela",
    medio: "Monte Carlo TV",
    fecha: "2019-03-11",
    precision: "dia",
    tipo: "video",
    enlace: "https://www.youtube.com/watch?v=okieyWivLZQ",
    personas: AM,
  },
  {
    titulo: "Hay que romper el modelo clásico de escuela",
    medio: "El País",
    fecha: "2019-03-05",
    precision: "dia",
    tipo: "prensa",
    enlace: "https://psico.edu.uy/presencias-en-medios/hay-que-romper-el-modelo-clasico-de-escuela",
    personas: AM,
  },
  {
    titulo: "La relación entre la música y el aprendizaje de la matemática",
    medio: "El País",
    fecha: "2016-03-09",
    precision: "dia",
    tipo: "prensa",
    enlace: "http://www.elpais.com.uy/vida-actual/sensibilidad-musica-mejora-rendimiento-matematica.html",
    personas: `${AM} y Bruno Fleischer`,
  },
  {
    titulo: "Centro de estimulación cognitiva",
    medio: "El Observador",
    fecha: "2016-01-04",
    precision: "dia",
    tipo: "prensa",
    enlace: "http://www.elobservador.com.uy/evaluan-centro-estimulacion-cognitiva-ninos-mas-pobres-n714604",
    personas: AM,
  },
  {
    titulo: "Todos tenemos la capacidad para poder entender los números",
    medio: "El Espectador",
    fecha: "2014-08-11",
    precision: "dia",
    tipo: "prensa",
    enlace: "http://historico.espectador.com/cultura/297659/alejandro-maiche-todos-tenemos-la-capacidad-para-poder-entender-los-numeros",
    personas: AM,
  },
  {
    titulo: "Antes del año que viene",
    medio: "Entrevista de Luis Leopold",
    fecha: "2013-08",
    precision: "mes",
    tipo: "video",
    enlace: "https://www.youtube.com/watch?v=Hro79pBI4SY",
    personas: AM,
  },
  {
    titulo: "Educación, neurociencias y psicología cognitiva",
    medio: "Entrevista",
    fecha: "2013-03",
    precision: "mes",
    tipo: "video",
    enlace: "https://www.youtube.com/watch?v=ZSclfvTht0w",
    personas: `${AM} y otros`,
  },

  // Distinciones
  {
    // Fuente: Boletín CIBPsi n.º V (noviembre de 2026). Primer investigador del Sur Global en recibirlo
    // desde su creación (2014), por integrar las ciencias cognitivas y la educación en América Latina.
    // El boletín no da fecha exacta ni enlace.
    titulo: "IMBES Translation Award 2026",
    medio: "International Mind, Brain, and Education Society (IMBES)",
    fecha: "2026",
    precision: "anio",
    tipo: "distincion",
    personas: AM,
  },

  // Charlas sin video
  {
    // Fuente: Boletín CIBPsi n.º I (mayo de 2024). Simposio del 18 al 20 de junio de 2024 en la
    // Paris School of Economics y el Collège de France. Presenta las "cajas mágicas": el trabajo publicado
    // en Cognitive Science (2025) y el proyecto "Aprendiendo matemática a través de la interacción con
    // pares y máquinas inteligentes".
    titulo: "Learning Math through interactions with peers and with intelligent machines",
    medio: "Learning Together for Children's Learning Convening (París)",
    fecha: "2024-06",
    precision: "mes",
    tipo: "charla",
    personas: AM,
  },

  // Conferencias y charlas filmadas
  {
    titulo: "Una charla incómoda pero necesaria",
    medio: "Universidad Torcuato Di Tella (Argentina)",
    fecha: "2022-10-19",
    precision: "dia",
    tipo: "charla",
    enlace: "https://www.youtube.com/watch?v=cCGdjzVmhvQ",
    personas: AM,
  },
  {
    titulo: "Tiempo y números",
    medio: "CICEA",
    fecha: "2017-03-17",
    precision: "dia",
    tipo: "charla",
    enlace: "https://www.youtube.com/watch?v=-PPlEzY8_wQ",
    personas: AM,
  },
  {
    titulo: "Tablets at school: improving math",
    medio: "Academia Brasileira de Ciências",
    fecha: "2015-07",
    precision: "mes",
    tipo: "charla",
    enlace: "https://www.youtube.com/watch?v=R5gE3sXbhE8",
    personas: AM,
  },
  {
    titulo: "International Symposium on Science for Education",
    medio: "Simposio internacional",
    fecha: "2015-07",
    precision: "mes",
    tipo: "charla",
    enlace: "https://www.youtube.com/watch?v=0EMy5w-foIE",
    personas: AM,
  },
  {
    // El sitio anterior decía 6 de agosto de 2014; el documento nuevo dice 06/10/2014
    titulo: "Uno, dos y… test",
    medio: "TEDxMontevideo",
    fecha: "2014-10-06",
    precision: "dia",
    tipo: "charla",
    enlace: "https://www.canalm.tv/Canal-M/-uc249019",
    personas: AM,
  },
];

/** De la más reciente a la más antigua */
export const difusion: Difusion[] = [...items].sort((a, b) => b.fecha.localeCompare(a.fecha));
