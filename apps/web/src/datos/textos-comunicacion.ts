/**
 * Textos del informe de comunicación de Antonella Ferrioli (diciembre de 2026), EN REVISIÓN.
 *
 * Reemplazan a los de Sanity al leerlos (ver ~/datos/cicea, ~/datos/cognicion-numerica y ~/datos/evaluacion-desarrollo).
 * Cuando el centro los apruebe se cargan en Sanity y se borra de acá lo que ya esté cargado.
 *
 * ⟦…⟧ marca un dato por confirmar: en desarrollo se ve resaltado y en el sitio publicado no sale (ver components/T.astro).
 * La oración tiene que quedar bien también sin esa parte.
 */
import type { GroupId } from "@cicea/design-tokens/groups";
import type { L } from "~/content/comun";

type Bi = { es: string; en: string };

/* ───────────── El centro ───────────── */

/** Eje "Extensión" (portada y Nosotros) */
export const extension: Bi = {
  es: "Las actividades del Centro cobran sentido cuando entran en diálogo con los distintos actores del sistema educativo. Además de participar en los proyectos de investigación, profesores y maestros tienen la posibilidad de continuar formándose, por ejemplo, a través de la Maestría en Ciencias Cognitivas.",
  en: "The Center's activities take on meaning when they enter into dialogue with the different actors in the education system. As well as taking part in research projects, teachers can continue their training, for example through the Master's in Cognitive Science.",
};

/** Introducción de la página Nosotros */
export const presentacionCentro: Bi[] = [
  {
    es: "Desde el año 2015, el Centro Interdisciplinario en Cognición para la Enseñanza y el Aprendizaje asume su lugar en el Espacio Interdisciplinario de la Universidad de la República, con el propósito de ampliar el campo de las ciencias cognitivas mediante un equipo de especialistas de diferentes áreas del conocimiento.",
    en: "Since 2015, the Interdisciplinary Center for Cognition in Teaching and Learning has been part of the Espacio Interdisciplinario of the Universidad de la República, with the aim of broadening the field of cognitive science through a team of specialists from different areas of knowledge.",
  },
  {
    es: "Su principal objetivo es apostar a que la interdisciplina y la interinstitucionalidad favorezcan la aplicación práctica de la investigación en la educación formal e informal. En este sentido, diferentes servicios de la Udelar e instituciones como la Administración Nacional de Educación Pública (ANEP) y Ceibal trabajan en estrecha colaboración.",
    en: "Its main goal is for work across disciplines and institutions to help put research into practice in formal and informal education. To that end, different Udelar schools and institutions such as the National Public Education Administration (ANEP) and Ceibal work in close collaboration.",
  },
];

/** Laboratorio de Lengua de Señas Uruguaya (Nosotros) */
export const laboratorioLsu: { titulo: Bi; parrafos: Bi[]; enlace: { texto: Bi; url: string } } = {
  titulo: { es: "Laboratorio de Lengua de Señas Uruguaya", en: "Uruguayan Sign Language Laboratory" },
  parrafos: [
    {
      es: "El edificio de CICEA cuenta con un laboratorio dedicado al registro de estimación de pose y captura de movimiento, para investigaciones vinculadas a la Lengua de Señas Uruguaya (LSU). Fue posible gracias al Núcleo Interdisciplinario en Multimodalidad (NIMU), una iniciativa de la Universidad de la República financiada por el Espacio Interdisciplinario para el período 2025-2027.",
      en: "The CICEA building houses a laboratory for pose estimation and motion capture, used in research on Uruguayan Sign Language (LSU). It was made possible by the Núcleo Interdisciplinario en Multimodalidad (NIMU), a Universidad de la República initiative funded by the Espacio Interdisciplinario for 2025-2027.",
    },
    {
      es: "En este contexto, la línea de investigación Mente, Acción y Lenguaje del Centro de Investigación Básica en Psicología (CIBPsi) desarrolla investigaciones psicolingüísticas orientadas a estudiar la estructura, el uso y el procesamiento cognitivo de la LSU. Entre las actividades se encuentra la grabación de señas para generar materiales lingüísticos y audiovisuales, así como la recopilación de datos para investigaciones académicas, entre ellas una tesis de maestría en desarrollo.",
      en: "There, the Mind, Action and Language research line of the Centro de Investigación Básica en Psicología (CIBPsi) carries out psycholinguistic research on the structure, use and cognitive processing of LSU. The work includes recording signs to produce linguistic and audiovisual materials, and collecting data for academic research, including a master's thesis in progress.",
    },
  ],
  enlace: { texto: { es: "Sitio de Mente, Acción y Lenguaje", en: "Mind, Action and Language website" }, url: "https://metaforatemporalls.wixsite.com/pagina" },
};

/** "Herramientas para el aula" en la portada. `href`: dónde está la información dentro de la línea */
export const herramientasPortada: { grupo: GroupId; nombre: string; texto: Bi; edad: Bi; href: Bi }[] = [
  {
    grupo: "desarrollo-lenguaje",
    nombre: "Lexiland",
    texto: { es: "Aplicación para la identificación temprana del riesgo lector", en: "App for the early identification of reading risk" },
    edad: { es: "Edad preescolar", en: "Preschool age" },
    href: { es: "/desarrollo-lenguaje/investigacion/#lexiland", en: "/en/language-development/research/#lexiland" },
  },
  {
    grupo: "evaluacion-desarrollo",
    nombre: "INDI",
    texto: { es: "Inventario de Desarrollo Infantil", en: "Child Development Inventory" },
    edad: { es: "De Nivel 3 a primer año", en: "From age 3 to first grade" },
    href: { es: "/evaluacion-desarrollo/sobre-indi/", en: "/en/developmental-assessment/about-indi/" },
  },
  {
    grupo: "cognicion-numerica",
    nombre: "PUMA",
    texto: { es: "Herramienta de evaluación de capacidades matemáticas", en: "Assessment tool for mathematical abilities" },
    edad: { es: "De 5 a 7 años", en: "Ages 5 to 7" },
    href: { es: "/cognicion-numerica/recursos/puma/", en: "/en/numerical-cognition/resources/puma/" },
  },
];

/* ───────────── Presentación de cada línea ───────────── */

/**
 * `resumen`: la presentación (hero de la línea, portada del centro e Investigación).
 * `descripcion`: el texto de "La línea". En Lenguaje, Tecnología y Evaluación es el que ya estaba en Sanity,
 * sin las oraciones que repetía de la presentación.
 */
export const lineas: Record<GroupId, { resumen: Bi; descripcion: L[]; sitioTitulo?: Bi }> = {
  "evaluacion-desarrollo": {
    sitioTitulo: { es: "Evaluación del desarrollo", en: "Developmental assessment" },
    resumen: {
      es: "Buscamos comprender las trayectorias escolares de las niñas y los niños, tanto a partir de sus capacidades individuales como de las condiciones del entorno que favorecen su adecuado desarrollo. Nos proponemos incidir en las prácticas educativas mediante métodos de evaluación confiables y válidos, que contribuyan a hacerlas más inclusivas y equitativas.",
      en: "We seek to understand children's school trajectories, based both on their individual abilities and on the conditions around them that support healthy development. We aim to shape educational practice through reliable and valid assessment methods that help make it more inclusive and equitable.",
    },
    descripcion: [
      { es: "Desarrollamos y validamos instrumentos y procesos evaluativos mediante métodos rigurosos y alineados con los avances científicos. Procuramos que los sistemas de evaluación en primera infancia sobre los que trabajamos puedan informar a las políticas públicas, contribuyendo a identificar fortalezas y oportunidades en el desarrollo infantil." },
      { es: "Impulsamos el diseño de acciones que trabajen sobre los entornos de desarrollo utilizando la información de las evaluaciones y colaboren en diseñar y orientar intervenciones tempranas y oportunas. Trabajamos desde una perspectiva interdisciplinaria, que articula conocimientos y herramientas provenientes de las ciencias del desarrollo, las ciencias cognitivas, la psicología evolutiva, la neurociencia, la evaluación educativa y la psicometría." },
    ],
  },
  "desarrollo-lenguaje": {
    resumen: {
      es: "Esta línea busca aprovechar la interdisciplina que caracteriza a las Ciencias Cognitivas para estudiar los procesos de aprendizaje de la lectura, con especial énfasis en la alfabetización inicial. Nuestra investigación se centra en comprender y potenciar las habilidades prelectoras, teniendo en cuenta la compleja interacción entre los factores sociales, educativos y neurobiológicos.",
      en: "This line draws on the interdisciplinary nature of cognitive science to study how children learn to read, with special emphasis on early literacy. Our research focuses on understanding and strengthening pre-reading skills, taking into account the complex interaction between social, educational and neurobiological factors.",
    },
    descripcion: [
      { es: "Esta línea parte del trabajo en colaboración con el Centro de Investigación Básica en Psicología de la Facultad de Psicología. Nuestro compromiso radica en contribuir al avance del conocimiento en el campo, explorando las complejidades del desarrollo del lenguaje y la lectura desde una perspectiva integral." },
    ],
  },
  "cognicion-numerica": {
    resumen: {
      es: "La investigación en cognición matemática del CICEA tiene como objetivo analizar las bases cognitivas presentes en el desarrollo de las competencias matemáticas durante las primeras etapas de la escolarización, específicamente entre los 5 y los 7 años.",
      en: "CICEA's research on mathematical cognition analyzes the cognitive foundations of the development of mathematical skills in the first years of school, specifically between the ages of 5 and 7.",
    },
    descripcion: [
      {
        es: "Partimos de la premisa de que la percepción constituye el primer nivel en el intercambio de información con el mundo, y permite desarrollar capacidades abstractas esenciales para el aprendizaje matemático.",
        en: "We start from the premise that perception is the first level in our exchange of information with the world, and that it makes it possible to develop abstract abilities that are essential for learning mathematics.",
      },
    ],
  },
  "tecnologia-educacion": {
    resumen: {
      es: "Nos proponemos contribuir al desarrollo de aplicaciones informáticas con fines educativos, cuyo diseño coloca al usuario en el centro y permite ofrecer soluciones fundamentadas tanto en la teoría como en la práctica. Abordamos temáticas esenciales como la interacción tangible, la robótica educativa y la enseñanza del pensamiento computacional.",
      en: "We aim to contribute to the development of educational software whose design puts the user at the center and offers solutions grounded in both theory and practice. We work on key topics such as tangible interaction, educational robotics and the teaching of computational thinking.",
    },
    descripcion: [
      { es: "Esta línea se enfoca en evaluar el impacto de las TIC en el aprendizaje y rendimiento académico, analizar actitudes y percepciones de docentes y estudiantes, examinar barreras en la implementación de las TIC, desarrollar mejores prácticas para su integración en el aula, investigar su influencia en la equidad e inclusión educativa, explorar su papel en la motivación y compromiso estudiantil, y analizar la relación entre las TIC y el desarrollo cognitivo." },
    ],
  },
};

/* ───────────── Proyectos de las líneas (por slug de Sanity) ───────────── */

/** `resumen` reemplaza al de Sanity; `ampliado` va antes de la descripción que ya tenía el proyecto */
export const proyectos: Record<string, { resumen: Bi; ampliado: Bi[] }> = {
  lexiland: {
    resumen: {
      es: "Lexiland es una herramienta digital creada en 2015, en el marco de una colaboración entre la Facultad de Psicología, CICEA y el Basque Center on Cognition, Brain and Language (BCBL), del País Vasco. A través de un videojuego, permite identificar tempranamente el riesgo de dificultades en el aprendizaje de la lectura en niños y niñas que se encuentran en las primeras etapas de escolarización.",
      en: "Lexiland is a digital tool created in 2015 through a collaboration between the School of Psychology, CICEA and the Basque Center on Cognition, Brain and Language (BCBL), in the Basque Country. Through a video game, it makes it possible to identify early the risk of difficulties in learning to read among children in their first years of school.",
    },
    ampliado: [
      {
        es: "La herramienta evalúa principalmente la conciencia fonológica, entendida como la capacidad de identificar y manipular las unidades sonoras del lenguaje; el reconocimiento de las letras; el conocimiento de sus correspondencias sonoras, y la memoria no verbal.",
        en: "The tool mainly assesses phonological awareness, understood as the ability to identify and manipulate the sound units of language; letter recognition; knowledge of letter sounds; and non-verbal memory.",
      },
      {
        es: "Uno de los aportes más significativos de Lexiland es su sistema de registro y procesamiento de respuestas, que permite generar informes individuales y aportar información complementaria a los docentes para orientar sus prácticas educativas.",
        en: "One of Lexiland's most significant contributions is its system for recording and processing answers, which makes it possible to generate individual reports and give teachers additional information to guide their practice.",
      },
    ],
  },
  ceta: {
    resumen: {
      es: "Desde 2015, CETA trabaja en el diseño de dispositivos y aplicaciones que integran la manipulación de objetos físicos con la tecnología digital para favorecer distintos procesos de enseñanza y aprendizaje.",
      en: "Since 2015, CETA has been designing devices and applications that combine the handling of physical objects with digital technology to support different teaching and learning processes.",
    },
    ampliado: [
      {
        es: "La interacción tangible permite una modalidad de interacción entre las personas y los sistemas informáticos en la que los objetos físicos funcionan como mediadores para acceder, manipular o modificar información digital.",
        en: "Tangible interaction is a way for people and computer systems to interact in which physical objects act as mediators to access, handle or change digital information.",
      },
      {
        es: "Entre los beneficios de CETA, se ha observado su potencial para el aprendizaje de la matemática y la alfabetización inicial, así como sus avances en términos de accesibilidad para niños con discapacidad visual.",
        en: "Among CETA's benefits are its potential for learning mathematics and early literacy, and its progress in accessibility for children with visual impairments.",
      },
      {
        es: "Para llevar adelante este proyecto se utilizó una metodología de diseño participativo, en la que docentes, estudiantes, investigadores y especialistas intervienen en diferentes etapas del proceso de creación, implementación y evaluación de las herramientas. Se trabajó en conjunto con la Facultad de Información y Comunicación y la Facultad de Arquitectura, Diseño y Urbanismo, y se contó con el apoyo de Ceibal, la Agencia Nacional de Investigación e Innovación (ANII) y la Comisión Sectorial de Investigación Científica (CSIC).",
        en: "The project used a participatory design methodology, in which teachers, students, researchers and specialists take part in different stages of creating, implementing and evaluating the tools. It was carried out jointly with the School of Information and Communication and the School of Architecture, Design and Urbanism, with support from Ceibal, the National Research and Innovation Agency (ANII) and the Sectoral Commission for Scientific Research (CSIC).",
      },
    ],
  },
};

/* ───────────── Evaluación del desarrollo: las herramientas de la línea ───────────── */

export interface HerramientaEd {
  id: "indi" | "fodi" | "inca-ei";
  sigla: string;
  nombre: Bi;
  parrafos: Bi[];
  /** Direcciones internas en español (rutaInterna las pasa al idioma) o externas */
  enlaces: { texto: Bi; url: string }[];
}
/** Dossier para familias y video del INDI: se usan en la portada de la línea y en Recursos → Para familias */
export const indiFamilias = {
  dossier: { texto: { es: "Dossier para familias (PDF)", en: "Brochure for families (PDF, in Spanish)" }, url: "https://indi.ei.udelar.edu.uy/wp-content/uploads/2025/04/Dossier_para_familias_INDI.pdf" },
  video: { texto: { es: "Video: INDI para familias", en: "Video: INDI for families (in Spanish)" }, url: "https://www.youtube.com/watch?v=qli7VhYWck8" },
};
export const herramientasEd: HerramientaEd[] = [
  {
    id: "indi",
    sigla: "INDI",
    nombre: { es: "Inventario de Desarrollo Infantil", en: "Child Development Inventory" },
    parrafos: [
      {
        es: "Evalúa la disposición para la escolarización de niños y niñas de los niveles 3, 4 y 5 de Educación Inicial y de Primer Año de Primaria. Desarrollado por CICEA y la Facultad de Psicología, facilita el intercambio entre los agentes del sistema educativo y la Udelar, y permite una observación sistemática de la disposición para el aprendizaje de los estudiantes en su vida cotidiana.",
        en: "It assesses school readiness in children aged 3, 4 and 5 in early education and in the first year of primary school. Developed by CICEA and the School of Psychology, it fosters exchange between the education system and Udelar, and allows systematic observation of students' readiness to learn in their everyday life.",
      },
      {
        es: "Parte de una concepción multidimensional de la disposición para la escolarización (DPE), con 50 a 55 ítems según el nivel, agrupados en cuatro áreas del desarrollo: cognitiva, motora, socioemocional y de aprendizaje. Sus resultados se utilizan para orientar la planificación didáctica, diseñar estrategias de intervención temprana, realizar un seguimiento de las trayectorias educativas y generar información relevante para la elaboración de políticas públicas.",
        en: "It is based on a multidimensional view of school readiness, with 50 to 55 items depending on the level, grouped into four areas of development: cognitive, motor, socio-emotional and learning. Its results are used to guide lesson planning, design early intervention strategies, follow educational trajectories and produce information for public policy.",
      },
    ],
    enlaces: [{ texto: { es: "Conocé el INDI", en: "About INDI" }, url: "/evaluacion-desarrollo/sobre-indi/" }, indiFamilias.dossier, indiFamilias.video],
  },
  {
    id: "fodi",
    sigla: "FODI",
    nombre: { es: "Fortalecimiento Oportuno del Desarrollo Infantil", en: "Timely Strengthening of Child Development" },
    parrafos: [
      {
        es: "Una intervención vía WhatsApp que promueve prácticas de estimulación del desarrollo cognitivo en el hogar, para familias de niños de Nivel 4. Envía tres mensajes semanales con información, juegos y actividades que no requieren recursos adicionales: durante 26 semanas en la versión de verano y 21 en la del año lectivo.",
        en: "A WhatsApp program that encourages families of four-year-olds to support cognitive development at home. It sends three messages a week with information, games and activities that need no extra resources: for 26 weeks in the summer version and 21 in the school-year version.",
      },
      {
        es: "Busca estimular la matemática, el lenguaje, el funcionamiento ejecutivo (regulación y atención) y el descentramiento, la capacidad de salir del «aquí y ahora».",
        en: "It aims to stimulate mathematics, language, executive functioning (regulation and attention) and decentering, the ability to step outside the “here and now”.",
      },
    ],
    enlaces: [{ texto: { es: "Conocé el programa", en: "About the program" }, url: "/evaluacion-desarrollo/investigacion/programa-fodi/" }],
  },
  {
    id: "inca-ei",
    sigla: "INCA-EI",
    nombre: { es: "Inventario de Caracterización de Ambientes para Educación Inicial", en: "Inventory of Early Education Environments" },
    parrafos: [
      {
        es: "Desarrollado en 2016, permite evaluar de forma sistemática la calidad de los ambientes educativos durante la primera infancia. Combina la observación no participante del ambiente con una entrevista semiestructurada al docente responsable del grupo.",
        en: "Developed in 2016, it makes it possible to assess systematically the quality of educational environments in early childhood. It combines non-participant observation of the environment with a semi-structured interview with the teacher in charge of the group.",
      },
      {
        es: "Responde a la necesidad del sistema educativo uruguayo de contar con un instrumento válido y confiable, diseñado a partir de las particularidades socioculturales del país. Se aplicó en más de 140 instituciones públicas de Educación Inicial.",
        en: "It answers the Uruguayan education system's need for a valid and reliable instrument designed around the country's own social and cultural features. It has been used in more than 140 public early education institutions.",
      },
    ],
    enlaces: [{ texto: { es: "Conocé el INCA-EI", en: "About INCA-EI" }, url: "/evaluacion-desarrollo/sobre-indi/calidad-de-ambientes/" }],
  },
];

/* ───────────── Cognición Numérica: fichas de las herramientas (/cognicion-numerica/recursos/<slug>/) ───────────── */

export interface Ficha {
  slug: string;
  /** Nombre corto, para tarjetas y enlaces */
  nombre: string;
  titulo: Bi;
  etiqueta: Bi;
  bajada: Bi;
  parrafos: Bi[];
  datos: { nombre: Bi; valor: Bi }[];
  enlaces: { texto: Bi; url: string }[];
  /** Rutas dentro de public/ */
  imagen: { src: string; alt: Bi; encuadre?: string };
}
const FOTOS = "/media/cicea/proyectos/";
export const fichas: Ficha[] = [
  {
    slug: "puma",
    nombre: "PUMA",
    titulo: { es: "PUMA, Prueba Uruguaya de Matemática", en: "PUMA, the Uruguayan Mathematics Test" },
    etiqueta: { es: "Evaluación", en: "Assessment" },
    bajada: {
      es: "Un instrumento digital⟦ y estandarizado⟧ que evalúa las competencias matemáticas tempranas de niños y niñas de entre 5 y 7 años.",
      en: "A digital⟦, standardized⟧ instrument that assesses the early mathematical skills of children aged 5 to 7.",
    },
    parrafos: [
      {
        es: "Fue desarrollada por investigadores de CICEA a partir de los aportes de las ciencias cognitivas al estudio de las habilidades numéricas y de los procesos perceptivos que intervienen en la adquisición de conocimientos matemáticos. La evaluación se presenta en formato de videojuego⟦ y tiene una duración aproximada de 12 minutos⟧.",
        en: "It was developed by CICEA researchers, building on what cognitive science has contributed to the study of numerical abilities and of the perceptual processes involved in acquiring mathematical knowledge. The assessment takes the form of a video game⟦ and lasts about 12 minutes⟧.",
      },
      {
        es: "A través de una narrativa protagonizada por Noa, Enzo y su maestra, los niños recorren diferentes lugares de Uruguay y resuelven desafíos matemáticos. De esta manera, se evalúan capacidades como el sistema numérico aproximado, la serie numérica progresiva, el conteo, el reconocimiento de patrones y el cálculo mental, entre otras.",
        en: "In a story led by Noa, Enzo and their teacher, children travel to different places in Uruguay and solve mathematical challenges. Along the way, the test assesses abilities such as the approximate number system, the number sequence, counting, pattern recognition and mental arithmetic, among others.",
      },
      {
        es: "Las investigaciones del grupo sostienen que las capacidades perceptivas que se desprenden del pensamiento matemático a temprana edad, como la capacidad de estimar cantidades y establecer relaciones entre magnitudes, constituyen una base relevante para el aprendizaje futuro de la matemática formal.",
        en: "The group's research holds that the perceptual abilities behind early mathematical thinking, such as estimating quantities and relating magnitudes, are an important basis for learning formal mathematics later on.",
      },
      {
        es: "PUMA ha sido aplicada en distintas escuelas del país, donde integrantes de CICEA han administrado la prueba mediante tablets proporcionadas por Ceibal, en el marco del proyecto Matemática Temprana, financiado por la Fundación ReachingU⟦ y encabezado por Marcela Mena Rey⟧.",
        en: "PUMA has been used in schools around the country, where CICEA members have administered the test on tablets provided by Ceibal, as part of the Matemática Temprana project, funded by Fundación ReachingU⟦ and led by Marcela Mena Rey⟧.",
      },
    ],
    datos: [
      { nombre: { es: "Edades", en: "Ages" }, valor: { es: "5 a 7 años", en: "5 to 7" } },
      { nombre: { es: "Aplicación", en: "Administration" }, valor: { es: "Individual o grupal", en: "Individual or in groups" } },
      { nombre: { es: "Dispositivos", en: "Devices" }, valor: { es: "Tablet, computadora o celular", en: "Tablet, computer or phone" } },
    ],
    enlaces: [
      { texto: { es: "Ir a PUMA", en: "Go to PUMA" }, url: "https://puma.cicea.uy/" },
      { texto: { es: "Manual de aplicación (PDF)", en: "Administration manual (PDF, in Spanish)" }, url: "https://redi.anii.org.uy/jspui/bitstream/20.500.12381/3206/1/Manual_PUMA.pdf" },
    ],
    imagen: { src: `${FOTOS}puma-aula.webp`, alt: { es: "Niños de túnica usando PUMA en tablets, con auriculares", en: "Schoolchildren using PUMA on tablets, wearing headphones" }, encuadre: "62% 50%" },
  },
  {
    slug: "matematicas-monstruosas",
    nombre: "Matemáticas Monstruosas",
    titulo: { es: "Matemáticas Monstruosas", en: "Matemáticas Monstruosas" },
    etiqueta: { es: "Juegos y libro", en: "Games and book" },
    bajada: {
      es: "Una suite de juegos y un libro de actividades para potenciar el aprendizaje de la matemática formal en niños y niñas de entre 7 y 10 años.",
      en: "A suite of games and an activity book to strengthen the learning of formal mathematics in children aged 7 to 10.",
    },
    parrafos: [
      {
        es: "Los juegos fueron diseñados por nuestro equipo y se pusieron a prueba en dos intervenciones escolares de un mes de duración, llevadas a cabo entre 2016 y 2017.",
        en: "Our team designed the games and tested them in two month-long school interventions, carried out in 2016 and 2017.",
      },
      {
        es: "Para su realización, se utilizaron tablets de Ceibal y se creó un libro de actividades diseñado en conjunto con un equipo de diez maestras, quienes, entre otras cosas, decidieron apostar por un proceso gradual de dificultad.",
        en: "The interventions used Ceibal tablets and an activity book designed together with a team of ten teachers who, among other things, chose to increase the difficulty gradually.",
      },
      {
        es: "Este trabajo interdisciplinario, que contempla las experiencias de los agentes del sistema educativo, busca contribuir a la construcción de prácticas de enseñanza específicas y basadas en evidencia. De esta manera, las herramientas e insumos destinados a los docentes cuentan con un sustento metodológico y han sido evaluados a partir de su experimentación en el aula.",
        en: "This interdisciplinary work, which takes into account the experience of those who work in the education system, seeks to help build specific, evidence-based teaching practices. The tools and materials for teachers therefore have a methodological basis and have been evaluated through use in the classroom.",
      },
    ],
    datos: [
      { nombre: { es: "Edades", en: "Ages" }, valor: { es: "7 a 10 años", en: "7 to 10" } },
      { nombre: { es: "Libro", en: "Book" }, valor: { es: "Actividades para 2.º y 3.º de escuela", en: "Activities for 2nd and 3rd grade" } },
      { nombre: { es: "App", en: "App" }, valor: { es: "Tres minijuegos para las tablets de Ceibal", en: "Three mini-games for Ceibal tablets" } },
    ],
    enlaces: [],
    imagen: { src: `${FOTOS}monstruosas-collage.webp`, alt: { es: "Tapa del libro Matemáticas Monstruosas y cuatro escenas de la app", en: "Cover of the Matemáticas Monstruosas book and four scenes from the app" }, encuadre: "0% 50%" },
  },
  {
    slug: "cajas-magicas",
    nombre: "Cajas Mágicas",
    titulo: { es: "Cajas Mágicas", en: "Cajas Mágicas (Magic Boxes)" },
    etiqueta: { es: "Juego sin pantallas", en: "Screen-free game" },
    bajada: {
      es: "Un dispositivo tecnológico de interacción tangible diseñado para fortalecer las competencias matemáticas tempranas mediante el juego.",
      en: "A tangible interaction device designed to strengthen early mathematical skills through play.",
    },
    parrafos: [
      {
        es: "Son un trabajo conjunto de CICEA y la Facultad de Ingeniería de la Universidad de la República. A diferencia de otras tecnologías educativas, proponen una experiencia de aprendizaje sin pantallas, en la que la tecnología funciona como mediadora de las interacciones entre los participantes.",
        en: "They are a joint project of CICEA and the School of Engineering of the Universidad de la República. Unlike other educational technologies, they offer a screen-free learning experience in which technology mediates the interactions between participants.",
      },
      {
        es: "Los niños y las niñas deben resolver los problemas planteados, intercambiar estrategias y comprobar sus respuestas mediante el dispositivo, que proporciona una respuesta inmediata. El juego favorece la participación activa y el intercambio entre pares, sin requerir la supervisión permanente del docente ni conexión a internet.",
        en: "Children solve the problems, share strategies and check their answers with the device, which responds immediately. The game encourages active participation and exchange between peers, with no need for constant teacher supervision or an internet connection.",
      },
      {
        es: "En 2025, investigadores vinculados al proyecto, entre ellos Nadir Díaz-Simón, Guillermo Trinidad, Daniela de León, Elizabeth Spelke y Alejandro Maiche, publicaron un artículo en la revista Cognitive Science. Entre otros hallazgos, encontraron que los juegos matemáticos mediados por tecnología obtuvieron mejores resultados de aprendizaje cuando se realizaron entre pares que cuando se desarrollaron de forma individual.",
        en: "In 2025, researchers linked to the project, including Nadir Díaz-Simón, Guillermo Trinidad, Daniela de León, Elizabeth Spelke and Alejandro Maiche, published an article in the journal Cognitive Science. Among other findings, technology-mediated math games led to better learning when played with peers than when played individually.",
      },
    ],
    datos: [
      { nombre: { es: "Cómo se juega", en: "How it is played" }, valor: { es: "Entre pares, con cartas y una caja electrónica", en: "With peers, using cards and an electronic box" } },
      { nombre: { es: "Necesita", en: "Needs" }, valor: { es: "Ni pantallas ni conexión a internet", en: "No screens and no internet connection" } },
      { nombre: { es: "Desarrollo", en: "Developed by" }, valor: { es: "CICEA y Facultad de Ingeniería, Udelar", en: "CICEA and the School of Engineering, Udelar" } },
    ],
    enlaces: [
      { texto: { es: "Leer el artículo (en inglés)", en: "Read the article" }, url: "https://doi.org/10.1111/cogs.70150" },
      { texto: { es: "Sitio de MagicBox", en: "MagicBox website" }, url: "https://magicbox.education/" },
    ],
    imagen: { src: `${FOTOS}cajas-magicas.webp`, alt: { es: "La caja electrónica y las cartas del juego", en: "The electronic box and the game's cards" }, encuadre: "50% 72%" },
  },
];
