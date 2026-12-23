/**
 * Página "Proyectos" del centro (/proyectos/): los proyectos destacados, contados para inversores y aliados.
 * Todas las cifras salen de contenido ya publicado, del sitio de cada proyecto o de los documentos del equipo: `fuente` dice cuál.
 * No agregar datos sin una fuente.
 */
import type { GroupId } from "@cicea/design-tokens/groups";
import { consultar, enCache } from "~/lib/sanity";

type Bi = { es: string; en: string };
const S = "https://cdn.sanity.io/images/55ojf9dw/production/";

export interface Destacado {
  id: string;
  /** Slug del proyecto en Sanity, para no repetirlo en la lista de los demás */
  slug: string;
  grupo: GroupId;
  sigla: string;
  nombre: Bi;
  etapa: Bi;
  titular: Bi;
  problema: Bi;
  solucion: Bi;
  /** Dato en grande. Si `cuenta` es true, el número sube desde 0 */
  dato: { prefijo?: string; n: number; sufijo?: Bi; cuenta: boolean; texto: Bi };
  /** De dónde sale el dato (no se muestra) */
  fuente: string;
  puntos: Bi[];
  apoyo: Bi;
  /** URL de Sanity, o ruta dentro de public/ si empieza con "/" */
  imagen?: string;
  /** Qué parte de la foto se ve al recortarla (object-position) */
  encuadre?: string;
  /** En lugar de una foto: tapa grande y escenas al costado */
  collage?: { tapa: string; escenas: string[] };
  /** Personaje recortado (fondo transparente) sobre la foto */
  mascota?: string;
  logo?: string;
  enlace: { texto: Bi; href: string | Bi };
}

export const destacados: Destacado[] = [
  {
    id: "indi",
    slug: "indi",
    grupo: "evaluacion-desarrollo",
    sigla: "INDI",
    nombre: { es: "Inventario de Desarrollo Infantil", en: "Child Development Inventory" },
    etapa: { es: "En uso en todo el país", en: "In use nationwide" },
    titular: { es: "Todo un país mira a tiempo cómo crecen sus niños", en: "A whole country checking in time on how its children grow" },
    problema: {
      es: "Una dificultad del desarrollo que se detecta antes de empezar la escuela se puede acompañar mejor. Para eso hay que mirar a todos los niños, no solo a algunos.",
      en: "A developmental difficulty spotted before school starts can be better supported. That means looking at every child, not just a few.",
    },
    solucion: {
      es: "Las maestras observan y registran el desarrollo en el aula, y el sistema devuelve reportes automáticos por niño, grupo y centro.",
      en: "Teachers observe and record development in the classroom, and the system returns automatic reports by child, group and school.",
    },
    dato: { n: 75313, cuenta: true, texto: { es: "niños de 4 y 5 años evaluados en un solo año (2019) en escuelas públicas", en: "children aged 4 and 5 assessed in a single year (2019) in public schools" } },
    fuente: "Novedad del 4/10/2019 (La Diaria) y páginas 'INDI en Primer año de Primaria' e 'Historia del INDI'",
    puntos: [
      { es: "Universal en 4 y 5 años de la educación inicial pública desde 2018", en: "Universal at ages 4 and 5 in public early education since 2018" },
      { es: "Ya llegó a primer año: más de 8.000 niños evaluados en 2024", en: "Now reaching first grade: more than 8,000 children assessed in 2024" },
      { es: "Con norma nacional e integrado a GURI, el sistema de la escuela pública", en: "National norms, and built into GURI, the public school platform" },
    ],
    apoyo: { es: "Con fondos de CSIC y ANII", en: "Funded by CSIC and ANII" },
    imagen: `${S}c4d383c9df5b443c8c6a91fd11156e6431bbcb73-1221x893.png`,
    logo: `${S}04ae14eafff6f0d57ea157cb65cea05dfe3870f8-650x160.png`,
    enlace: { texto: { es: "Conocer INDI", en: "Discover INDI" }, href: "/evaluacion-desarrollo/sobre-indi/" },
  },
  {
    id: "puma",
    slug: "puma",
    grupo: "cognicion-numerica",
    sigla: "PUMa",
    nombre: { es: "Prueba Uruguaya de Matemática", en: "Uruguayan Mathematics Test" },
    etapa: { es: "En uso en escuelas", en: "In use in schools" },
    titular: { es: "Una prueba de matemática que se juega", en: "A maths test that plays like a game" },
    problema: {
      es: "Para apoyar a tiempo en matemática hay que saber qué sabe cada niño, sin sumarle horas de evaluación a la maestra.",
      en: "Supporting children early in maths means knowing what each one knows, without adding hours of testing to the teacher's day.",
    },
    solucion: {
      es: "Los niños de 5 a 7 años recorren el país con Noa y Enzo y resuelven las tareas solos, en una tablet, computadora o celular.",
      en: "Children aged 5 to 7 travel the country with Noa and Enzo and solve the tasks on their own, on a tablet, computer or phone.",
    },
    dato: { n: 30, cuenta: true, texto: { es: "niños evaluados a la vez en menos de una hora, sin un técnico especializado", en: "children assessed at once in under an hour, with no specialist needed" } },
    fuente: "Manual de aplicación de PUMA (grupo de clase en menos de 60 minutos, 9 subpruebas, informes), CVuy de A. Maiche (hasta 30 niños) y presentación en REDI-ANII 20.500.12381/3211 (TEMA-3, N=187)",
    puntos: [
      { es: "Nueve tareas: conteo, cálculo, patrones y más", en: "Nine tasks: counting, calculation, patterns and more" },
      { es: "Informe de resultados por niño y por grupo", en: "Results report by child and by class" },
      { es: "Se correlaciona con TEMA-3, una prueba internacional", en: "Correlates with TEMA-3, an international test" },
    ],
    apoyo: { es: "Desarrollo financiado por ANII", en: "Development funded by ANII" },
    imagen: "/media/cicea/proyectos/puma-aula.webp",
    encuadre: "62% 50%",
    enlace: { texto: { es: "Ver PUMa funcionando", en: "See PUMa in action" }, href: "https://puma.cicea.uy/" },
  },
  {
    id: "lexiland",
    slug: "lexiland",
    grupo: "desarrollo-lenguaje",
    sigla: "Lexiland",
    nombre: { es: "Detección temprana del riesgo lector", en: "Early detection of reading risk" },
    etapa: { es: "Validado", en: "Validated" },
    titular: { es: "Anticipar la dificultad antes de que aparezca", en: "Seeing the difficulty before it shows" },
    problema: {
      es: "Si se espera a que un niño no aprenda a leer para ayudarlo, se pierde el mejor momento para prevenir.",
      en: "Waiting for a child to fail at reading before helping means missing the best time for prevention.",
    },
    solucion: {
      es: "Un videojuego para preescolares que evalúa las habilidades previas a la lectura e identifica el riesgo de forma lúdica y automatizada.",
      en: "A video game for preschoolers that assesses pre-reading skills and identifies risk in a playful, automated way.",
    },
    dato: { n: 2015, cuenta: false, texto: { es: "el año en que empezó la investigación que lo respalda", en: "the year the research behind it began" } },
    fuente: "Proyecto Lexiland en Sanity y lexiland.com.uy",
    puntos: [
      { es: "Batería digital validada como instrumento predictivo", en: "Digital battery validated as a predictive tool" },
      { es: "Pensado para aplicarse en la escuela, con tablets", en: "Designed for use in schools, on tablets" },
      { es: "Investigación propia sobre la lectura en español", en: "Our own research on reading in Spanish" },
    ],
    apoyo: { es: "En colaboración con el BCBL, País Vasco", en: "In collaboration with BCBL, Basque Country" },
    imagen: `${S}f06a29b290b0bedccc8f0325c16989a49bd8d77d-849x717.png`,
    logo: `${S}74d0679d312c55e08c83080ae7851ac6b20ecddb-313x97.png`,
    enlace: { texto: { es: "Visitar Lexiland", en: "Visit Lexiland" }, href: "https://lexiland.com.uy/" },
  },
  {
    id: "cajas-magicas",
    slug: "cajas-magicas",
    grupo: "cognicion-numerica",
    sigla: "Cajas Mágicas",
    nombre: { es: "MagicBox", en: "MagicBox" },
    etapa: { es: "Ya es un producto", en: "Already a product" },
    titular: { es: "Matemática en equipo y sin pantallas", en: "Maths as a team, with no screens" },
    problema: {
      es: "Las dificultades en matemática se construyen en los primeros años y pesan más en los niños de contextos vulnerables.",
      en: "Difficulties with maths build up in the early years and weigh more on children from vulnerable backgrounds.",
    },
    solucion: {
      es: "Cuatro niños juegan alrededor de una caja electrónica. Cada uno responde con una carta y la caja le contesta al equipo, que conversa y vuelve a intentar.",
      en: "Four children play around an electronic box. Each one answers with a card and the box replies to the team, who talk it over and try again.",
    },
    dato: { n: 212, cuenta: true, texto: { es: "niños de 5 y 6 años participaron del estudio que la puso a prueba en la escuela", en: "children aged 5 and 6 took part in the study that tested it in schools" } },
    fuente: "Informe final ANII FSED_2_2019_1_156716 (REDI 20.500.12381/3262), presentación 20.500.12381/3211 y magicbox.education",
    puntos: [
      { es: "Rindió más que el mismo juego en tablet, sobre todo en quienes más lo necesitan", en: "Outperformed the same game on a tablet, especially for those who need it most" },
      { es: "No necesita internet ni supervisión constante", en: "Needs no internet and no constant supervision" },
      { es: "De la investigación al producto: tiene su propio sitio", en: "From research to product: it has its own website" },
    ],
    apoyo: { es: "Investigación con fondos de ANII, junto a Harvard", en: "Research funded by ANII, with Harvard" },
    imagen: "/media/cicea/proyectos/cajas-magicas.webp",
    encuadre: "50% 80%",
    enlace: { texto: { es: "Ver MagicBox", en: "See MagicBox" }, href: "https://magicbox.education/" },
  },
  {
    id: "fodi",
    slug: "estimulacion-del-desarrollo-infantil-en-contexto-familiar-mediante-notificacione",
    grupo: "evaluacion-desarrollo",
    sigla: "FODI",
    nombre: { es: "Fortalecimiento Oportuno del Desarrollo Infantil", en: "Timely Strengthening of Child Development" },
    etapa: { es: "Efectividad evaluada", en: "Effectiveness tested" },
    titular: { es: "Apoyo a la crianza que llega por WhatsApp", en: "Parenting support that arrives on WhatsApp" },
    problema: {
      es: "Las brechas en el desarrollo se relacionan con diferencias en el ambiente familiar, y llegar a cada hogar suele ser caro.",
      en: "Developmental gaps are linked to differences in the home environment, and reaching every home is usually expensive.",
    },
    solucion: {
      es: "Tres mensajes por semana con juegos y actividades para hacer en casa, personalizados y sin materiales extra.",
      en: "Three messages a week with games and activities to do at home, personalized and with no extra materials.",
    },
    dato: { n: 1272, cuenta: true, texto: { es: "familias de 95 centros educativos y todos los departamentos, en la edición 2024", en: "families from 95 schools and every department of Uruguay, in the 2024 edition" } },
    fuente: "Página 'Programa FODI' y Dossier informativo FODI (efecto en verano ≈ 0,25 DE frente a 0,10 de promedio; bajas 1,4 %)",
    puntos: [
      { es: "Dos ensayos aleatorizados, con mejoras en el desarrollo cognitivo", en: "Two randomized trials, with gains in cognitive development" },
      { es: "En verano, más del doble del efecto promedio de los programas digitales", en: "Over the summer, more than twice the average effect of digital programs" },
      { es: "Solo el 1,4 % de las familias se dio de baja en 2024", en: "Only 1.4% of families dropped out in 2024" },
    ],
    apoyo: { es: "Financiado por Fundación ReachingU", en: "Funded by Fundación ReachingU" },
    imagen: `${S}a1540ba637a1975a0ecdd3973ad04bfc504529bd-1777x1185.jpg`,
    mascota: "/media/cicea/proyectos/mindi.webp",
    logo: `${S}95601260ef63c8c67f18c9c1af5297be8fd2ab57-951x984.png`,
    enlace: { texto: { es: "Ver los resultados", en: "See the results" }, href: "/evaluacion-desarrollo/proyectos/programa-fodi/" },
  },
  {
    id: "matematicas-monstruosas",
    slug: "matematica-con-la-tablet",
    grupo: "cognicion-numerica",
    sigla: "Matemáticas Monstruosas",
    nombre: { es: "Libro y app", en: "Book and app" },
    etapa: { es: "Desarrollado", en: "Developed" },
    titular: { es: "Los monstruos que enseñan a estimar", en: "The monsters that teach estimation" },
    problema: {
      es: "Antes de calcular, los niños necesitan intuir cuánto hay, cuánto dura y cuánto mide. Esa base suele darse por sabida.",
      en: "Before they calculate, children need a feel for how many, how long and how big. That foundation is often taken for granted.",
    },
    solucion: {
      es: "Un libro de actividades y una app donde los monstruos invitan a comparar cantidades, tiempos y tamaños.",
      en: "An activity book and an app where monsters invite children to compare quantities, times and sizes.",
    },
    dato: { n: 3, cuenta: false, texto: { es: "minijuegos para las tablets de Plan Ceibal, más un libro para 2.º y 3.º de escuela", en: "mini-games for Plan Ceibal tablets, plus a book for 2nd and 3rd grade" } },
    fuente: "Proyecto 'Favoreciendo el aprendizaje de la matemática con la tablet', proyecto 'Jugando a estimar' y recursos de Matemáticas Monstruosas en Sanity",
    puntos: [
      { es: "Trabaja tiempo, espacio y cantidad, la base de la matemática formal", en: "Works on time, space and quantity, the basis of formal maths" },
      { es: "En papel y en pantalla, para la escuela y la casa", en: "On paper and on screen, for school and home" },
      { es: "El grupo ya había logrado mejoras con juegos de estimación en 800 niños", en: "The group had already achieved gains with estimation games in 800 children" },
    ],
    apoyo: { es: "Con fondos de ANII, junto a Justin Halberda", en: "Funded by ANII, with Justin Halberda" },
    collage: {
      tapa: "/media/cicea/proyectos/monstruosas-libro.webp",
      escenas: [1, 2, 3, 4].map((n) => `/media/cicea/proyectos/monstruosas-app-${n}.webp`),
    },
    enlace: { texto: { es: "Conocer el libro y la app", en: "About the book and app" }, href: { es: "/cognicion-numerica/recursos/matematicas-monstruosas/", en: "/en/numerical-cognition/resources/matematicas-monstruosas/" } },
  },
  {
    id: "ceta",
    slug: "ceta",
    grupo: "tecnologia-educacion",
    sigla: "CETA",
    nombre: { es: "Ceibal Tangible", en: "Ceibal Tangible" },
    etapa: { es: "Probado en el aula", en: "Tested in classrooms" },
    titular: { es: "La tablet que se juega con las manos", en: "The tablet you play with your hands" },
    problema: {
      es: "Los más chicos aprenden manipulando objetos, y una pantalla sola deja esa parte afuera.",
      en: "Young children learn by handling objects, and a screen alone leaves that out.",
    },
    solucion: {
      es: "Un dispositivo que hace que la tablet reconozca piezas reales con visión por computadora: el niño arma en la mesa y el juego responde.",
      en: "A device that lets the tablet recognize real pieces through computer vision: the child builds on the table and the game responds.",
    },
    dato: { n: 3, cuenta: false, texto: { es: "juegos desarrollados: matemática, lectoescritura y pensamiento computacional", en: "games developed: maths, literacy and computational thinking" } },
    fuente: "Recursos de Tecnología y educación en Sanity y ceta.edu.uy",
    puntos: [
      { es: "Usa las tablets de Plan Ceibal", en: "Uses Plan Ceibal tablets" },
      { es: "La maestra puede configurar los juegos", en: "Teachers can configure the games" },
      { es: "Prototipo accesible para niños con discapacidad visual", en: "Accessible prototype for children with visual impairments" },
    ],
    apoyo: { es: "Con fondos de ANII y Fundación Ceibal", en: "Funded by ANII and Fundación Ceibal" },
    imagen: `${S}d98f61b4377ec7832003d3c647e57585cf71080d-533x400.jpg`,
    logo: `${S}4c6454e590035bd681bd84ce1e0756b15198368e-161x89.png`,
    enlace: { texto: { es: "Ver CETA en video", en: "Watch CETA on video" }, href: "https://www.youtube.com/watch?v=8NgsHj9nBww" },
  },
];

interface Resto {
  proyectos: { slug: string; grupo: GroupId; titulo: { es: string; en?: string } }[];
  instituciones: { nombre: string; logo: string }[];
}
/** Los demás proyectos del centro y los logos de las instituciones que financian o usan los destacados */
export const restoProyectos = enCache(() =>
  consultar<Resto>(
    `{
      "proyectos": *[_type == "proyecto" && !(slug.current in $slugs)] | order(orden asc, titulo.es asc){"slug": slug.current, grupo, titulo},
      "instituciones": *[_type == "institucion" && defined(logo) && nombre in $nombres]{nombre, "logo": logo.asset->url}
    }`,
    {
      slugs: destacados.map((d) => d.slug),
      nombres: [
        "Agencia Nacional de Investigación e Innovación",
        "Administración Nacional de Educación Pública",
        "Comisión Sectorial de Investigación Científica",
        "Fundación ReachingU",
      ],
    },
  ),
);
