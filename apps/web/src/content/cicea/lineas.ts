/**
 * Las cuatro líneas de investigación de CICEA (los grupos del sitio).
 * Fuente: sitio actual (www.cicea.ei.udelar.edu.uy), páginas Inicio, Investigación y la página de cada línea
 * (importado el 8 dic. 2026). En el sitio actual la línea de Cognición Numérica se llama "Cognición matemática".
 * Los textos se copian tal cual, salvo erratas evidentes ("profunidad", "laalfabetización").
 */
import type { GroupId } from "@cicea/design-tokens/groups";

import type { L } from "../comun";

export interface ProyectoLinea {
  titulo: L;
  /** Nombre corto o marca, p. ej. "Lexiland" */
  sigla?: string;
  descripcion: L[];
  enlaces?: { texto: string; url: string }[];
  logo?: string;
  imagen?: string;
}

export interface Linea {
  id: GroupId;
  /** Nombre en el sitio actual */
  nombreAnterior: string;
  /** Texto corto de la portada */
  resumen: L;
  /** Texto de la página Investigación */
  investigacion: L;
  /** Texto de presentación de la página de la línea */
  descripcion: L[];
  /** Proyectos en curso según la página Investigación */
  proyectosEnCurso: L;
  proyectos: ProyectoLinea[];
  /** Imagen de la tarjeta en la portada del sitio actual */
  imagen: string;
  sitioWeb?: string;
}

export const lineas: Linea[] = [
  {
    id: "evaluacion-desarrollo",
    nombreAnterior: "Evaluación del desarrollo",
    resumen: {
      es: "Nos especializamos en la evaluación del desarrollo infantil, bajo un enfoque cognitivo y multidimensional, con el objetivo de informar a las políticas públicas, y colaborar en el diseño y orientación de intervenciones tempranas y oportunas.",
    },
    investigacion: {
      es: "Nos dedicamos a la evaluación del desarrollo infantil a través de diversas áreas, aplicando rigurosos métodos y programas de intervención destinados a potenciar las habilidades cognitivas y socioemocionales de los niños permitiendo, de esta forma, optimizar su proceso de aprendizaje. Esta línea se caracteriza por su enfoque profundamente interdisciplinario, integrando las ciencias del desarrollo, ciencias cognitivas y evaluación educativa/psicológica.",
    },
    descripcion: [
      {
        es: "Nos especializamos en la evaluación del desarrollo infantil, con foco en aspectos cognitivos y multidimensionales. Desarrollamos y validamos instrumentos y procesos evaluativos mediante métodos rigurosos y alineados con los avances científicos. Procuramos que los sistemas de evaluación en primera infancia sobre los que trabajamos puedan informar a las políticas públicas, contribuyendo a identificar fortalezas y oportunidades en el desarrollo infantil. Impulsamos el diseño de acciones que trabajen sobre los entornos de desarrollo utilizando la información de las evaluaciones y colaboren en diseñar y orientar intervenciones tempranas y oportunas. Trabajamos desde una perspectiva interdisciplinaria, que articula conocimientos y herramientas provenientes de las ciencias del desarrollo, las ciencias cognitivas, la psicología evolutiva, la neurociencia, la evaluación educativa y la psicometría.",
      },
    ],
    proyectosEnCurso: { es: "Los proyectos de esta línea son: INDI (Inventario de desarrollo infantil) e INCA." },
    proyectos: [
      {
        titulo: { es: "Inventario de Desarrollo Infantil" },
        sigla: "INDI",
        logo: "/media/cicea/logos/indi.png",
        descripcion: [
          { es: "El Inventario de Desarrollo Infantil (INDI) es un instrumento nacional desarrollado para evaluar las habilidades y actitudes clave que sustentan una transición favorable a la escuela primaria (i.e., disposición para la escolarización: DPE) en los Niveles 3, 4 y 5 de Educación Inicial y Primero de Primaria." },
          { es: "Con base en evidencias recientes de las ciencias cognitivas y del desarrollo, explora dimensiones del desarrollo cognitivo, motor, socioemocional y actitudes hacia el aprendizaje, a partir de la observación sistemática realizada por las docentes —actores fundamentales por su cercanía cotidiana y conocimiento pedagógico del grupo." },
          { es: "El INDI no solo aporta información valiosa sobre el estado actual del desarrollo infantil, sino que también orienta la planificación de estrategias pedagógicas y apoyos tempranos, fortaleciendo así las condiciones para una escolarización más inclusiva y equitativa. Un ejemplo de ello es el Programa Fortalecimiento Oportuno del Desarrollo Infantil (FODI), una intervención vía WhatsApp para promover prácticas de crianza y el desarrollo cognitivo en el hogar." },
        ],
        enlaces: [
          { texto: "Sitio web de INDI", url: "https://indi.ei.udelar.edu.uy/" },
          { texto: "Programa FODI", url: "https://indi.ei.udelar.edu.uy/programa-fodi/" },
        ],
      },
      {
        titulo: { es: "Inventario de Caracterización de Ambientes para Educación Inicial" },
        sigla: "INCA-EI",
        imagen: "/media/cicea/lineas/evaluacion-desarrollo-inca.png",
        descripcion: [
          { es: "Dentro de la línea de Evaluación del Desarrollo, impulsamos herramientas que permiten comprender cómo los entornos influyen en las trayectorias de desarrollo temprano. El Inventario de Caracterización de Ambientes para Educación Inicial (INCA-EI) es un instrumento uruguayo, validado en más de 140 instituciones públicas de educación inicial, que evalúa de forma sistemática las dimensiones estructurales y procesuales del ambiente escolar —desde las condiciones físicas hasta la calidad de los vínculos docente-niño—, aportando insumos clave para la mejora continua y la toma de decisiones informadas. Su desarrollo responde al enfoque integral de la DPE, que reconoce el rol central de los ambientes educativos, familiares y comunitarios." },
          { es: "También desarrollamos investigación en torno a la evaluación de la calidad de ambiente educativo y el desarrollo infantil, utilizando otras herramientas." },
        ],
        enlaces: [{ texto: "INCA-EI", url: "https://indi.ei.udelar.edu.uy/calidad-de-ambientes/" }],
      },
    ],
    imagen: "/media/cicea/lineas/evaluacion-desarrollo.png",
    sitioWeb: "https://indi.ei.udelar.edu.uy/",
  },
  {
    id: "desarrollo-lenguaje",
    nombreAnterior: "Desarrollo del lenguaje",
    resumen: {
      es: "Buscamos estudiar la aplicación de las Ciencias Cognitivas en el proceso de aprendizaje de la lectura, con especial énfasis en la alfabetización inicial. Nuestra investigación se centra en comprender y potenciar las habilidades prelectoras, reconociendo la compleja interacción entre factores sociales, educativos y neurobiológicos.",
    },
    investigacion: {
      es: "Esta línea parte del trabajo en colaboración con el Centro de Investigación Básica en Psicología de la Facultad de Psicología, donde nos interesa estudiar la aplicación de las Ciencias Cognitivas en el proceso de aprendizaje de la lectura, con especial énfasis en la alfabetización inicial. Nuestra investigación se centra en comprender y potenciar las habilidades prelectoras, reconociendo la compleja interacción entre factores sociales, educativos y neurobiológicos. Nuestro compromiso radica en contribuir al avance del conocimiento en el campo, explorando las complejidades del desarrollo del lenguaje y la lectura desde una perspectiva integral.",
    },
    descripcion: [
      {
        es: "Esta línea parte del trabajo en colaboración con el Centro de Investigación Básica en Psicología de la Facultad de Psicología, donde nos interesa estudiar la aplicación de las Ciencias Cognitivas en el proceso de aprendizaje de la lectura, con especial énfasis en la alfabetización inicial. Nuestra investigación se centra en comprender y potenciar las habilidades prelectoras, reconociendo la compleja interacción entre factores sociales, educativos y neurobiológicos. Nuestro compromiso radica en contribuir al avance del conocimiento en el campo, explorando las complejidades del desarrollo del lenguaje y la lectura desde una perspectiva integral.",
      },
    ],
    proyectosEnCurso: {
      es: "Los proyectos que se llevan a cabo son “Evaluación de las habilidades prelectoras y predicción de dificultades de la lectura” con principal foco en la herramienta Lexiland, “Herramientas para el apoyo a la alfabetización inicial” y “Utilización de herramientas de Programación de Lenguaje Natural (PLN) y asociación para la evaluación cognitiva”.",
    },
    proyectos: [
      {
        titulo: { es: "Evaluación de las habilidades prelectoras y predicción de dificultades de la lectura" },
        sigla: "Lexiland",
        logo: "/media/cicea/logos/lexiland.png",
        descripcion: [
          { es: "Enfocado en anticipar y fortalecer las habilidades prelectoras, este proyecto, iniciado en 2015, se sumerge en la intersección entre factores sociales, educativos y neurobiológicos. Desarrollamos Lexiland, una innovadora batería de evaluación digitalizada, validada como un instrumento predictivo eficaz. Esta herramienta es un videojuego diseñado para niños en edad preescolar que identifica el riesgo lector de manera única." },
          { es: "En nuestras evaluaciones, descubrimos que el conocimiento de sonidos de letras y grafemas predice de manera más efectiva las habilidades lectoras futuras en comparación con otras métricas, como la conciencia fonológica, destacadas en la literatura. Creemos que esta diferencia se atribuye a la transparencia de la ortografía y a métodos específicos de enseñanza." },
        ],
        enlaces: [{ texto: "Lexiland", url: "https://lexiland.com.uy/" }],
      },
      {
        titulo: { es: "Herramientas para el apoyo a la alfabetización inicial" },
        sigla: "Anacahuita",
        descripcion: [
          { es: "Este proyecto utiliza los fundamentos de las Ciencias Cognitivas para diseñar estrategias pedagógicas que respalden los procesos de aprendizaje de la lectura y la escritura. Surgiendo de la adaptación del juego francés Kalulu, el proyecto inicial no mostró beneficios sostenibles después de una breve intervención más allá de la asistencia a clases." },
          { es: "Integrado en la Maestría en Ciencias Cognitivas de Soledad Assis, bajo la dirección de Juan Valle Lisboa y Camila Zugarramurdi, este proyecto se expande con nuevas iniciativas, como Anacahuita, que se centran en una propuesta didáctica para la enseñanza de la alfabetización inicial. Además de la aplicación, Assis elabora una propuesta didáctica en colaboración con maestras, incorporando juegos como parte integral de la planificación de las clases." },
        ],
      },
      {
        titulo: { es: "Utilización de herramientas de Programación de Lenguaje Natural (PLN) y asociación para la evaluación cognitiva" },
        descripcion: [
          { es: "Este estudio se fundamenta en la recopilación de datos de Asociación, llevado a cabo mediante el proyecto Small World of Words, dirigido por Álvaro Cabana en colaboración con Simon De Deyne de la Universidad de Melbourne. Este proyecto recolecta datos de asociación de palabras a gran escala a través de su sitio web." },
          { es: "En investigaciones recientes, hemos demostrado que la base de asociaciones se presenta como un representante más efectivo de la semántica léxica en comparación con otras estructuras diseñadas por especialistas, al menos en relación con la ejecución de otras tareas. Nuestra meta principal es utilizar esta base para generar evaluaciones cognitivas." },
        ],
        enlaces: [{ texto: "Small World of Words", url: "https://smallworldofwords.org/uy" }],
      },
    ],
    imagen: "/media/cicea/lineas/desarrollo-lenguaje.png",
  },
  {
    id: "cognicion-numerica",
    nombreAnterior: "Cognición matemática",
    resumen: {
      es: "Nos sumergimos en el análisis y evaluación de las bases cognitivas que subyacen al desarrollo de competencias matemáticas en las primeras etapas de la escolarización. Partimos de la premisa de que la percepción constituye el primer nivel en el intercambio de información con el mundo, permitiendo desarrollar capacidades abstractas esenciales para el aprendizaje matemático.",
    },
    investigacion: {
      es: "Nos sumergimos en el análisis y evaluación de las bases cognitivas que subyacen al desarrollo de competencias matemáticas en las primeras etapas de la escolarización, específicamente durante el rango de 5 a 7 años. Nuestro enfoque se orienta hacia la comprensión de la cognición matemática en esta fase crucial del aprendizaje, partiendo de la premisa de que la percepción constituye el primer nivel en el intercambio de información con el mundo, permitiendo desarrollar capacidades abstractas esenciales para el aprendizaje matemático.",
    },
    descripcion: [
      {
        es: "Nos sumergimos en el análisis y evaluación de las bases cognitivas que subyacen al desarrollo de competencias matemáticas en las primeras etapas de la escolarización, específicamente durante el rango de 5 a 7 años. Nuestro enfoque se orienta hacia la comprensión de la cognición matemática en esta fase crucial del aprendizaje, partiendo de la premisa de que la percepción constituye el primer nivel en el intercambio de información con el mundo, permitiendo desarrollar capacidades abstractas esenciales para el aprendizaje matemático.",
      },
    ],
    proyectosEnCurso: {
      es: "Los proyectos de esta línea de investigación son: las “Cajas mágicas”, la “Prueba Uruguaya de Matemática”, “Matemática Temprana” y “Charlas Numéricas”.",
    },
    // Los proyectos de Cognición Numérica son del módulo del grupo: los dos que mostraba el sitio de CICEA
    // (Cajas mágicas y PUMa) están en `cognicion-numerica/index.ts` → `proyectosPorConfirmar`.
    proyectos: [],
    imagen: "/media/cicea/lineas/cognicion-numerica.jpg",
    // El sitio nuevo reemplaza a este; se guarda como referencia
    sitioWeb: "https://cognicionnumerica.cicea.uy/",
  },
  {
    id: "tecnologia-educacion",
    nombreAnterior: "Tecnología y educación",
    resumen: {
      es: "Nos proponemos aportar al desarrollo de aplicaciones informáticas con finalidad educativa, teniendo al usuario como centro del proceso de diseño, garantizando soluciones teóricamente fundamentadas y adaptadas a sus necesidades. Además, abordamos temáticas esenciales como la interacción tangible, la robótica educativa y la enseñanza del pensamiento computacional.",
    },
    investigacion: {
      es: "Nos proponemos aportar al desarrollo de aplicaciones informáticas con finalidad educativa, teniendo al usuario como centro del proceso de diseño, garantizando soluciones teóricamente fundamentadas y adaptadas a sus necesidades. Además, abordamos temáticas esenciales como la interacción tangible, la robótica educativa y la enseñanza del pensamiento computacional. Esta línea se enfoca en evaluar el impacto de las TIC en el aprendizaje y rendimiento académico, analizar actitudes y percepciones de docentes y estudiantes, examinar barreras en la implementación de las TIC, desarrollar mejores prácticas para su integración en el aula, investigar su influencia en la equidad e inclusión educativa, explorar su papel en la motivación y compromiso estudiantil, y analizar la relación entre las TIC y el desarrollo cognitivo.",
    },
    descripcion: [
      {
        es: "Nos proponemos aportar al desarrollo de aplicaciones informáticas con finalidad educativa, teniendo al usuario como centro del proceso de diseño, garantizando soluciones teóricamente fundamentadas y adaptadas a sus necesidades. Además, abordamos temáticas esenciales como la interacción tangible, la robótica educativa y la enseñanza del pensamiento computacional.",
      },
    ],
    proyectosEnCurso: {
      es: "Los proyectos centrales llevados a cabo en esta línea son: «Educación Tangible – CETA (CEibal TAngible)», «Programando Robots jugando con el entorno», «MateFun: programación funcional y matemáticas en adolescentes».",
    },
    proyectos: [
      {
        titulo: { es: "Educación Tangible – CETA (Ceibal Tangible)" },
        sigla: "CETA",
        logo: "/media/cicea/logos/ceta.png",
        descripcion: [
          { es: "A través de la implementación de tablets del Plan Ceibal, CETA aspira a establecer una sinergia entre el ámbito digital y objetos físicos reales mediante sistemas de visión por computadora. Esta iniciativa anticipa un amplio espectro de oportunidades educativas, brindando una experiencia de aprendizaje tangible y enriquecedora." },
          { es: "CETA es un proyecto que nace en el 2015 gracias a un grupo de investigadores de la Universidad de la República, algunos de ellos vinculados a través del CICEA. La idea que los nucleaba era la de desarrollar un dispositivo de interacción tangible para tablets de Plan Ceibal, inspirado en desarrollos previos generados entre el Instituto de Computación de la Facultad de Ingeniería y el Centro de Investigación Básica en Psicología y en aplicaciones comerciales existentes." },
          { es: "A partir de 2016 se obtiene financiación en el marco del Fondo Sectorial de Educación: Inclusión Digital de la Agencia Nacional de Investigación e Innovación y la Fundación Centro Ceibal. A partir de ese momento se consolida un equipo de trabajo con investigadores de las Facultades de Arquitectura, Diseño y Urbanismo, Información y Comunicación, Ingeniería y Psicología, junto con investigadores de la Universidad Pompeu Fabra de Barcelona (Grupo GTI)." },
          { es: "Entre 2016 y 2017 el equipo desarrolló el dispositivo que fue bautizado CETA (Ceibal Tangible) y el videojuego BrUNO. La realización de este videojuego requirió un gran esfuerzo interdisciplinario que necesitó de elaboración teórica acerca de bases cognitivas de las matemáticas, teoría de videojuegos, diseño y producción de piezas, programación informática y la creación de una narrativa con su arte gráfico." },
        ],
        enlaces: [{ texto: "CETA", url: "https://www.ceta.edu.uy/" }],
      },
      {
        titulo: { es: "Programando Robots jugando con el entorno" },
        descripcion: [
          { es: "Este proyecto está dirigido a los más pequeños con el fin de enriquecer su aprendizaje mediante el juego y la exploración. Diseñamos plataformas robóticas que capacitan a los niños para programar interactuando directamente con su entorno. Esta práctica inmersiva no solo estimula la interacción física, sino que también cultiva la comprensión del pensamiento computacional y el desarrollo de habilidades cognitivas esenciales." },
          { es: "Los niños pequeños absorben conocimientos de manera más efectiva mediante la interacción con objetos físicos y experimentando. En este contexto, para aprender programación, necesitan materiales manipulables que reflejen el enfoque tradicional del aprendizaje infantil, utilizando objetos tangibles en lugar de elementos en pantalla. Nuestra propuesta consiste en desarrollar una plataforma robótica donde la programación se realice a través de la manipulación del entorno." },
          { es: "Buscamos fomentar la colaboración con maestros y educadores, permitiéndoles familiarizarse con la herramienta y las tareas propuestas. Los alentamos a contribuir activamente integrando la robótica educativa en sus enfoques pedagógicos y experiencias. Simultáneamente, trabajamos en explorar y evaluar el impacto de la intervención lúdica con el robot en las habilidades cognitivas de los niños, centrándonos en la noción de pensamiento computacional. Este proyecto ha sido financiado por el Fondo Sectorial de Educación – Inclusión Digital 2017." },
        ],
      },
      {
        titulo: { es: "MateFun: programación funcional y matemáticas en adolescentes" },
        sigla: "MateFun",
        descripcion: [
          { es: "Este proyecto se propone fusionar disciplinas como las TICs, Ingeniería, Comunicaciones, Psicología, Docencia y Pedagogía para brindar un enfoque interdisciplinario en la enseñanza de las matemáticas y la programación funcional. Somos conscientes de la relevancia de estas habilidades en el mundo contemporáneo y aspiramos a hacerlas accesibles y atractivas para los estudiantes adolescentes." },
          { es: "A partir de la Tesis de Maestría en Ciencias Cognitivas de Enrique Vazquez, “Relación entre el aprendizaje de la programación funcional y el desarrollo de habilidades matemáticas”, este proyecto busca generar evidencia científica sobre la relación entre aprender programación funcional y el desarrollo de habilidades matemáticas, específicamente en el concepto de función, en estudiantes de ciclo básico de secundaria. Se pretende evaluar la adquisición de competencias de programación funcional mediante el uso de MateFun, un lenguaje diseñado por investigadores del CICEA para apoyar el aprendizaje matemático en secundaria." },
        ],
      },
    ],
    imagen: "/media/cicea/lineas/tecnologia-educacion.jpg",
  },
];

export function lineaById(id: GroupId): Linea {
  return lineas.find((l) => l.id === id)!;
}
