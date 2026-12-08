/**
 * Publicaciones del grupo. Fuente: "CV Publicaciones Alejandro APA final" (Google Docs, dic. 2026).
 * Criterio de carga (piloto): solo cognición numérica y educación matemática, de 2014 en adelante,
 * publicadas o en prensa. Quedan fuera los trabajos enviados o en preparación y los de otras áreas
 * (percepción visual, etiquetado de alimentos, salud mental, etc.).
 * Se copian tal como figuran en el CV (autores, títulos y revistas).
 */

export type TipoPublicacion = "articulo" | "capitulo" | "ponencia" | "libro" | "divulgacion" | "registro";

export interface Publicacion {
  autores: string;
  anio: number;
  titulo: string;
  tipo: TipoPublicacion;
  /** Revista, libro o portal. Puede faltar si el CV no lo indica. */
  medio?: string;
  doi?: string;
  /** Enlace cuando no hay DOI */
  enlace?: string;
  enPrensa?: boolean;
}

export const publicaciones: Publicacion[] = [
  // 2026
  {
    autores: "Díaz-Simón, N., Bugden, S., Chen, O., Khanum, S., Brett, B., de Weerth, C., Estévez-Pérez, N., Cipora, K., Symonds, J., Gill, R., Bin Sarfraz, W., Nosworthy, N., González Hernández, K., Maiche, A., Farran, E., Archibald, L., Shing, Y. L., Gilmore, C., Gilligan-Lee, K., … Ansari, D.",
    anio: 2026,
    titulo: "Understanding cross-national similarities and differences in foundational numeracy skills: Meta-analytical evidence from the Numeracy Screener",
    tipo: "articulo",
    medio: "Journal of Educational Psychology",
    doi: "10.1037/edu0001086",
    enPrensa: true,
  },
  {
    autores: "Morell-Ruiz, M., Abraham-Ceruti, F., Haake, M., Gulz, A. & Maiche, A.",
    anio: 2026,
    titulo: "Judgment Patterns in Children’s Non-Symbolic Probabilistic Choices: A Hierarchical Drift-Diffusion Modeling Study",
    tipo: "articulo",
    doi: "10.1080/15248372.2026.2755621",
  },
  {
    autores: "Pérez, C. & Maiche, A.",
    anio: 2026,
    titulo: "Creatividad matemática temprana: Una revisión sistemática desde la neurocognición",
    tipo: "articulo",
    medio: "Salud Militar, 45(1), e401",
    doi: "10.35954/SM2026.45.1.4.e401",
  },
  // 2025
  {
    autores: "Díaz-Simón, N., Trinidad, G., de León, D., Spelke, E. & Maiche, A.",
    anio: 2025,
    titulo: "Digitally Supervised Play of Math Games Improves Math Learning More When the Games Are Played With Peers Than When Played Individually",
    tipo: "articulo",
    medio: "Cognitive Science, 49, e70150",
    doi: "10.1111/cogs.70150",
  },
  {
    autores: "Marconi, C., León, D., Luzardo, M. & Maiche, A.",
    anio: 2025,
    titulo: "An early numeracy digital brief assessment: parametric and non-parametric item response theory models",
    tipo: "articulo",
    medio: "International Journal of Educational Methodology, 11(2), 245–266",
    doi: "10.12973/ijem.11.2.245",
  },
  {
    autores: "Colino, N., Maiche, A. & Antino, M.",
    anio: 2025,
    titulo: "Which cognitive factors are necessary for the manifestation of mathematical talent? A necessary condition analysis approach",
    tipo: "articulo",
    medio: "High Ability Studies, 36(2), 129–149",
    doi: "10.1080/13598139.2025.2570654",
  },
  // 2023
  {
    autores: "de León, D. & Maiche, A.",
    anio: 2023,
    titulo: "Claves cognitivas para enseñar matemática en la escuela",
    tipo: "capitulo",
    medio: "En V. Nin & J. C. Valle-Lisboa (Eds.), Aportes de las Ciencias Cognitivas a la Educación. ISBN 978-9974-0-1893-8",
  },
  // 2022
  {
    autores: "López-Guzman, F., De León, D., Díaz-Simón, N. & Maiche, A.",
    anio: 2022,
    titulo: "Development of mathematical cognition: the role of technology in low SES populations",
    tipo: "capitulo",
    medio: "En M. A. Alves, R. Ekuni, M. Hermida & J. Valle Lisboa (Eds.), Cognitive Sciences and Education in Non-WEIRD Populations: A Latin American Perspective. Springer Nature",
    doi: "10.1007/978-3-031-06908-6",
  },
  {
    autores: "Díaz-Simón, N., Cervieri, I. & Maiche, A.",
    anio: 2022,
    titulo: "Debates teóricos contemporáneos en Cognición Numérica",
    tipo: "articulo",
    medio: "Revista Argentina de Ciencias del Comportamiento, 14(3), 15–31",
    doi: "10.32348/1852.4206.v14.n3.30236",
  },
  {
    autores: "Colino, N. & Maiche, A.",
    anio: 2022,
    titulo: "Las altas habilidades en el dominio específico de la matemática: una revisión sistemática de los hallazgos empíricos en neurocognición",
    tipo: "articulo",
    medio: "Cuadernos de Neuropsicología, 16(3), 38–54",
    doi: "10.7714/CNPS/16.3.203",
  },
  // 2021
  {
    autores: "de León, D., Sánchez, I., Koleszar, V., Cervieri, I. & Maiche, A.",
    anio: 2021,
    titulo: "Actividades numéricas en el hogar y desempeño matemático en niños preescolares",
    tipo: "articulo",
    medio: "Revista Argentina de Ciencias del Comportamiento, 13(3), 49–58",
    doi: "10.32348/1852.4206.v13.n3.19928",
  },
  {
    autores: "Carboni, A., Maiche, A. & Valle-Lisboa, J. C.",
    anio: 2021,
    titulo: "Teaching the Science in Neuroscience to Protect From Neuromyths: From Courses to Fieldwork",
    tipo: "articulo",
    medio: "Frontiers in Human Neuroscience, 15, 718399",
    doi: "10.3389/fnhum.2021.718399",
  },
  // 2020
  {
    autores: "Koleszar, V., de León, D., Díaz-Simón, N., Fitipalde, D., Cervieri, I. & Maiche, A.",
    anio: 2020,
    titulo: "Numerical Cognition in Uruguay: from clinics and laboratories to the classroom (Cognición numérica en Uruguay: de la clínica y los laboratorios al aula)",
    tipo: "articulo",
    medio: "Studies in Psychology, 41 (Special Issue), 1–25",
    doi: "10.1080/02109395.2020.1749000",
  },
  {
    autores: "Maiche, A.",
    anio: 2020,
    titulo: "Is there really a better age to start school?",
    tipo: "divulgacion",
    medio: "IBE Science of Learning Portal, IBE-UNESCO",
    enlace: "https://solportal.ibe-unesco.org/articles/is-there-really-a-better-age-to-start-school",
  },
  {
    autores: "Maiche, A.",
    anio: 2020,
    titulo: "Math, SES, and democracy: Why are they so related?",
    tipo: "divulgacion",
    medio: "IBE Science of Learning Portal, IBE-UNESCO",
    enlace: "https://solportal.ibe-unesco.org/articles/math-ses-and-democracy-why-are-they-so-related/",
  },
  // 2019
  {
    autores: "Maiche, A.",
    anio: 2019,
    titulo: "Math stimulation from birth",
    tipo: "divulgacion",
    medio: "IBE Science of Learning Portal, IBE-UNESCO",
    enlace: "https://solportal.ibe-unesco.org/articles/math-stimulation-from-birth/",
  },
  {
    autores: "Langfus, J., Maiche, A., De León, D., Fitipalde, D., Mailhos, Á. & Halberda, J.",
    anio: 2019,
    titulo: "The Effects of SES, Grade-Repeating, and IQ in a Game-Based Approximate Math Intervention",
    tipo: "capitulo",
    medio: "En D. C. Geary, D. B. Berch & K. M. Koepke (Eds.), Cognitive Foundations for Improving Mathematical Learning, 37–67",
    doi: "10.1016/b978-0-12-815952-1.00002-5",
  },
  // 2017
  {
    autores: "Valle Lisboa, J., Mailhos, A., Eisenger, R., Halberda, J., González, M., Luzardo, M. & Maiche, A.",
    anio: 2017,
    titulo: "Estimulación cognitiva a escala poblacional utilizando tablets: del sistema numérico aproximado (ANS) a la matemática simbólica",
    tipo: "capitulo",
    medio: "En S. J. Lipina, M. Sigman & D. Fernández Slezak (Eds.), Pensar las TIC desde la ciencia cognitiva y la neurociencia, 147–172. Gedisa",
    enlace: "http://www.gedisa.com/gacetillas/232001.pdf",
  },
  {
    autores: "Valle Lisboa, J., Cabana, A., Eisenger, R., Mailhos, A., Luzardo, M., Halberda, J. & Maiche, A.",
    anio: 2017,
    titulo: "Cognitive abilities that mediate the effect of SES on elementary symbolic mathematics learning in the Uruguayan tablet based intervention",
    tipo: "articulo",
    medio: "Prospects. Comparative Journal of Curriculum, Learning, and Assessment, 47(1), 1–15",
    enlace: "https://eric.ed.gov/?id=EJ1143729",
  },
  // 2016
  {
    autores: "Odick, D., Valle Lisboa, J., Eisinger, R., Gonzalez, M., Maiche, A. & Halberda, J.",
    anio: 2016,
    titulo: "Approximate number and approximate time discrimination each correlate with school math abilities in young children",
    tipo: "articulo",
    medio: "Acta Psychologica, 163, 17–26",
    enlace: "http://www.sciencedirect.com/science/article/pii/S0001691815300718",
  },
  {
    autores: "González, M., Kittredge, A., Sánchez, I., Fleischer, B., Spelke, E. & Maiche, A.",
    anio: 2016,
    titulo: "Jogos com cartoes podem melhorar habilidades matemáticas (Card games: a way to improve math skills through stimulating ANS)",
    tipo: "divulgacion",
    medio: "Neuroeducacao, 34–36",
  },
  // 2014
  {
    autores: "Javadi, A. H., Winkler, I. & Maiche, A.",
    anio: 2014,
    titulo: "Half and Half is Less than One-eighth and Seven-eighths: Asymmetry Affects Judgment of Numerosity",
    tipo: "articulo",
    medio: "Procedia – Social and Behavioral Sciences, 275–277",
    doi: "10.1016/j.sbspro.2014.02.408",
  },
];

/** Registros de instrumentos y patentes (mismo CV, sección "Registros y patentes") */
export const registros: Publicacion[] = [
  {
    autores: "Maiche, A., Ferreira, A. & Trinidad, G.",
    anio: 2023,
    titulo: "Hybrid game for stimulation of mathematical cognition",
    tipo: "registro",
    medio: "U.S. Patent provisional application No. 63/615,627. U.S. Patent and Trademark Office",
  },
  {
    autores: "Maiche, A., Gonzales, M., Puyol, L., Lopez, F. & de Leon, D.",
    anio: 2020,
    titulo: "Prueba Uruguaya de Matemática: PUMa",
    tipo: "registro",
    medio: "Registro Ley N° 9.739 – Libro 41 / 835",
  },
  {
    autores: "Fitipalde, D., Maiche, A. & Valle-Lisboa, J. C.",
    anio: 2020,
    titulo: "Evaluación de conceptos temporales y espaciales: ECTE",
    tipo: "registro",
    medio: "Registro Ley N° 9.739 – Libro 39 / 495",
  },
];
