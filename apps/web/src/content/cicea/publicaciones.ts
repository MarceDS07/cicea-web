/**
 * Publicaciones de CICEA (todas las líneas).
 * Fuente: página Publicaciones del sitio actual (www.cicea.ei.udelar.edu.uy), importado el 8 dic. 2026.
 * Las citas se copian tal como figuran allí; el enlace se separa de la cita.
 * El sitio actual repetía "de León et al. (2021)" en Revistas: se carga una vez.
 * Varias entradas de "Revistas" son en realidad ponencias o capítulos (Bakala 2022, Trinidad Barnech 2023,
 * Vásquez-Echeverría 2022): se mantiene la sección del sitio actual hasta revisarlas.
 */

export type SeccionPublicacion = "capitulo" | "revista" | "libro";

export interface PublicacionCicea {
  seccion: SeccionPublicacion;
  anio: number;
  cita: string;
  enlace?: string;
}

export const seccionesPublicacion: { id: SeccionPublicacion; titulo: { es: string; en: string } }[] = [
  { id: "revista", titulo: { es: "Revistas", en: "Journal articles" } },
  { id: "capitulo", titulo: { es: "Capítulos de libros", en: "Book chapters" } },
  { id: "libro", titulo: { es: "Libros", en: "Books" } },
];

const SPRINGER_NONWEIRD = "In: Alves, M.V., Ekuni, R., Hermida, M.J., Valle-Lisboa, J. (eds) Cognitive Sciences and Education in Non-WEIRD Populations. Springer, Cham.";

const lista: PublicacionCicea[] = [
  // Capítulos de libros
  {
    seccion: "capitulo",
    anio: 2023,
    cita: "de León, D. & Maiche, A. (2023). Claves cognitivas para Enseñar Matemática en la Escuela. En V. Nin y Valle-Lisboa (Eds.), Aportes de las Ciencias Cognitivas a la Educación (pp. 255-287). ISBN 978-9974-0-1893-8.",
  },
  {
    seccion: "capitulo",
    anio: 2023,
    cita: "Maiche, A., González, F., Cervantes Constantino, F., Arrieta Laurent, A., Gómez-Sena, L., Vasquez-Echevarria, A. & Carboni-Roman, A. (2023). ¿Cómo percibimos el mundo? En Neurociencia Cognitiva (2.ª ed.). Editorial Panamericana. ISBN 9788491107088.",
  },
  {
    seccion: "capitulo",
    anio: 2022,
    cita: `Alves, M.V., Ekuni, R., Hermida, M.J., Valle-Lisboa, J. (2022). The Importance of Bringing the Latin American Perspective to Cognitive Sciences and Education. ${SPRINGER_NONWEIRD}`,
    enlace: "https://doi.org/10.1007/978-3-031-06908-6_1",
  },
  {
    seccion: "capitulo",
    anio: 2022,
    cita: `Delgado, H., Carboni, A. (2022). The Role of Local Violence on Children’s Affective Decision-Making. ${SPRINGER_NONWEIRD}`,
    enlace: "https://doi.org/10.1007/978-3-031-06908-6_7",
  },
  {
    seccion: "capitulo",
    anio: 2022,
    cita: `López-Guzmán, F., de León, D., Díaz-Simón, N., Maiche, A. (2022). Development of Mathematical Cognition: The Role of Technology in Low-SES Populations. ${SPRINGER_NONWEIRD}`,
    enlace: "https://doi.org/10.1007/978-3-031-06908-6_11",
  },
  {
    seccion: "capitulo",
    anio: 2022,
    cita: `Zugarramurdi, C., Assis, M.S., Valle-Lisboa, J. (2022). Technology on Our Side: Using Technology for Transferring Cognitive Science to Education. ${SPRINGER_NONWEIRD}`,
    enlace: "https://doi.org/10.1007/978-3-031-06908-6_17",
  },

  // Revistas · 2025
  {
    seccion: "revista",
    anio: 2025,
    cita: "Díaz-Simón, N., Trinidad, G., de León, D., Spelke, E. and Maiche, A. (2025). Digitally Supervised Play of Math Games Improves Math Learning More When the Games Are Played With Peers Than When Played Individually. Cognitive Science, 49: e70150.",
    enlace: "https://doi.org/10.1111/cogs.70150",
  },
  {
    seccion: "revista",
    anio: 2025,
    cita: "Colino, N., Maiche, A., & Antino, M. (2025). Which cognitive factors are necessary for the manifestation of mathematical talent? A necessary condition analysis approach. High Ability Studies, 36(2), 129–149.",
    enlace: "https://doi.org/10.1080/13598139.2025.2570654",
  },
  {
    seccion: "revista",
    anio: 2025,
    cita: "Tomás-Llerena, C., & Vásquez-Echeverría, A. (2025). Auto-proyección en la niñez temprana: un estudio sobre la congruencia entre la Memoria Episódica, el Pensamiento Futuro Episódico, la Teoría de la mente y la toma de perspectiva visual. Revista De Psicología, 43(2), 1125–1155.",
    enlace: "https://doi.org/10.18800/psico.202502.018",
  },
  {
    seccion: "revista",
    anio: 2025,
    cita: "Díaz, A. B., Tomas, C., Liz, M., & Vásquez-Echeverría, A. (2025). School readiness: a qualitative analysis of early childhood education and first-grade teachers´ beliefs in Uruguay. Early Years, 1–17.",
    enlace: "https://doi.org/10.1080/09575146.2025.2481478",
  },
  {
    seccion: "revista",
    anio: 2025,
    cita: "Loose, T. & Vasquez-Echeverría, A. (2025). Personality, self-regulation and academic success: differences and interactions across academic major. International Journal of Quantitative Research in Education, 6(1), 18-35.",
  },
  {
    seccion: "revista",
    anio: 2025,
    cita: "Marconi, C., León, D. d., Luzardo, M., & Maiche, A. (2025). An early numeracy digital brief assessment: parametric and non-parametric item response theory models. International Journal of Educational Methodology, 11(2), 245-266.",
    enlace: "https://doi.org/10.12973/ijem.11.2.245",
  },
  // 2024
  {
    seccion: "revista",
    anio: 2024,
    cita: "Baena-Morales, S., Vásquez-Echeverría, A., Gavilán-Martín, D., & González-Villora, S. (2024). Psychological approaches to sustainability: Implementing intervention model for sustainable development in physical education. Sustainable Development, 32(5), 5692–5704.",
    enlace: "https://doi.org/10.1002/sd.2986",
  },
  {
    seccion: "revista",
    anio: 2024,
    cita: "Vásquez-Echeverría, A., Gónzalez, M., Loose, T. et al. (2024). Developmental Losses of Preschool Children Three Years into the COVID-19 Pandemic. Prevention Science.",
    enlace: "https://doi.org/10.1007/s11121-024-01716-4",
  },
  // 2023
  {
    seccion: "revista",
    anio: 2023,
    cita: "Cabana, Á., Zugarramurdi, C., Valle-Lisboa, J. C., & De Deyne, S. (2023). The «Small World of Words» free association norms for Rioplatense Spanish. Behavior Research Methods, 1-18.",
    enlace: "https://link.springer.com/article/10.3758/s13428-023-02070-z",
  },
  {
    seccion: "revista",
    anio: 2023,
    cita: "Laurino, J., De Deyne, S., Cabana, A., Kaczer, L. (2023). The Pandemic in Words: Tracking Fast Semantic Changes via a Large-scale Word Association Task. Open Mind.",
    enlace: "https://doi.org/10.1162/opmi_a_00081",
  },
  {
    seccion: "revista",
    anio: 2023,
    cita: "Nin, V., Delgado, H., Goldin, A., Fernández-Slezak, D., Belloli, L., Carboni, A. (2023). A classroom-Embedded Video Game Intervention Improves Executive Functions in Kindergarteners. Journal of Cognitive Enhancement 7:19–38.",
    enlace: "https://doi.org/10.1007/s41465-023-00262-1",
  },
  {
    seccion: "revista",
    anio: 2023,
    cita: "Trinidad Barnech, G., Tejera, G., Valle-Lisboa, J., Núñez, P., Bachiller, P., & Bustos, P. (2023). Initial Results with a Simulation Capable Robotics Cognitive Architecture. In D. Tardioli, V. Matellán, G. Heredia, M. F. Silva, & L. Marques (Eds.), ROBOT2022: Fifth Iberian Robotics Conference (pp. 612–623). Springer.",
    enlace: "https://doi.org/10.1007/978-3-031-21062-4_50",
  },
  {
    seccion: "revista",
    anio: 2023,
    cita: "Liz-Otero, M., Vásquez-Echeverría, A., & Canet-Juric, L. (2023). El rol de la autorregulación como recurso operativo en la predicción del involucramiento escolar: transición preescolar-primaria. Revista Argentina de Ciencias del Comportamiento, 15(2), 35-49.",
    enlace: "https://www.redalyc.org/journal/3334/333478447009/333478447009.pdf",
  },
  {
    seccion: "revista",
    anio: 2023,
    cita: "Valle-Lisboa, J.C., Pomi, A. & Mizraji, E. (2023). Multiplicative processing in the modeling of cognitive activities in large neural networks. Biophysical Reviews, 15, 767–785.",
    enlace: "https://doi.org/10.1007/s12551-023-01074-5",
  },
  // 2022
  {
    seccion: "revista",
    anio: 2022,
    cita: "Alvarez-Nuñez, L., Vásquez-Echeverría, A., & Antino, M. (2022). Consideration of future consequences: evidence of weekly fluctuations and domain-specificity in association with health, academic, and work outcomes. Current Psychology, 1-11.",
    enlace: "https://doi.org/10.1007/s12144-022-03910-5",
  },
  {
    seccion: "revista",
    anio: 2022,
    cita: "Bakala, E., Gerosa, A., Hourcade, J. P., Pascale, M., Hergatacorzian, C., & Tejera, G. (2022, June). Design factors affecting the social use of programmable robots to learn computational thinking in kindergarten. In Interaction design and children (pp. 422-429).",
  },
  {
    seccion: "revista",
    anio: 2022,
    cita: "Bakala, E., Gerosa, A., Hourcade, J. P., Tejera, G., Peterman, K., & Trinidad, G. (2022). A Systematic Review of Technologies to Teach Control Structures in Preschool Education. Frontiers in Psychology, 13, 911057.",
  },
  {
    seccion: "revista",
    anio: 2022,
    cita: "Colino, N., & Maiche, A. (2022). Las altas habilidades en el dominio específico de la matemática: una revisión sistemática de los hallazgos empíricos en neurocognición. Cuadernos de Neuropsicología, 16(3), 38-54.",
    enlace: "https://doi.org/10.7714/CNPS/16.3.203",
  },
  {
    seccion: "revista",
    anio: 2022,
    cita: "Delgado, H., Aldecosea, C., Menéndez, Ñ., Rodríguez, R., Nin, V., Lipina, S., Carboni, A. (2022). Socioeconomic status differences in children’s affective decision-making: The role of awareness in the Children’s Gambling Task. Developmental Psychology.",
    enlace: "https://pubmed.ncbi.nlm.nih.gov/35446070/",
  },
  {
    seccion: "revista",
    anio: 2022,
    cita: "Diaz-Simón, N., Cervieri, I., & Maiche, A. (2022). Debates teóricos contemporáneos en Cognición Numérica. Revista Argentina de Ciencias del Comportamiento, 14(3), 15-31.",
    enlace: "https://doi.org/10.32348/1852.4206.v14.n3.30236",
  },
  {
    seccion: "revista",
    anio: 2022,
    cita: "Gerosa, A., Koleszar, V., Tejera, G., Gómez-Sena, L., & Carboni, A. (2022). Educational robotics intervention to foster computational thinking in preschoolers: effects of children’s task engagement. Frontiers in Psychology, 2734.",
  },
  {
    seccion: "revista",
    anio: 2022,
    cita: "González, M., Liz, M., Loose, T., Pérez, M., Rodríguez, J. I., Tomás-Llerena, C. & Vásquez-Echeverría, A. (2022). School Readiness losses during the COVID-19 outbreak. A comparison of two cohorts of young children. Child Development, 93(4), 910-924.",
    enlace: "https://doi.org/10.1111/cdev.13738",
  },
  {
    seccion: "revista",
    anio: 2022,
    cita: "Loose, T., Vasquez-Echeverría, A., & Álvarez-Núñez, L. (2022). Spanish version of need for cognition scale: Evidence of reliability, validity and factorial invariance of the very efficient short-form. Current Psychology, 1-12.",
    enlace: "https://link.springer.com/article/10.1007/s12144-022-02739-2",
  },
  {
    seccion: "revista",
    anio: 2022,
    cita: "Nin, V., Delgado, H., Muniz‐Terrera, G., & Carboni, A. (2022). Partial agreement between task and BRIEF‐P‐based EF measures depends on school socioeconomic status. Developmental Science, 25(5), e13241.",
  },
  {
    seccion: "revista",
    anio: 2022,
    cita: "Vásquez-Echeverría, A., Alvarez-Nuñez, L., Gonzalez, M., Loose, T., & Rudnitzky, F. (2022). Role of parenting practices, mother’s personality and depressive symptoms in early child development. Infant Behavior and Development.",
    enlace: "https://doi.org/10.1016/j.infbeh.2022.101701",
  },
  {
    seccion: "revista",
    anio: 2022,
    cita: "Vásquez-Echeverría, A. (2022). El desarrollo infantil en Uruguay. Una aproximación a los principales resultados y la utilidad social de dos grandes evaluaciones en primera infancia. En C. Rosemberg y A. Barreiro (Comps.), Interacción Social, Desarrollo y Aprendizaje (pp. 261-273). Buenos Aires: CIIPME-CONICET, FLACSO Virtual.",
  },
  {
    seccion: "revista",
    anio: 2022,
    cita: "Zugarramurdi, C., Fernández, L., Lallier, M., Carreiras, M., & Valle-Lisboa, J. C. (2022). Lexiland: A tablet-based universal screener for reading difficulties in the school context. Journal of Educational Computing Research, 60(7), 1688-1715.",
    enlace: "https://journals.sagepub.com/doi/full/10.1177/07356331221074300",
  },
  {
    seccion: "revista",
    anio: 2022,
    cita: "Zugarramurdi, C., Fernández, L., Lallier, M., Valle-Lisboa, J. C., & Carreiras, M. (2022). Mind the orthography: Revisiting the contribution of pre reading phonological awareness to reading acquisition. Developmental Psychology.",
    enlace: "https://psycnet.apa.org/record/2022-45365-001",
  },
  // 2021
  {
    seccion: "revista",
    anio: 2021,
    cita: "de León, D., Sánchez, I., Koleszar, V., Cervieri, I., & Maiche, A. (2021). Actividades numéricas en el hogar y desempeño matemático en niños preescolares. Revista Argentina De Ciencias Del Comportamiento, 13(3), 49–58.",
    enlace: "https://doi.org/10.32348/1852.4206.v13.n3.19928",
  },
  {
    seccion: "revista",
    anio: 2021,
    cita: "Alvarez-Nuñez, L., González, M., Rudnitzky, F., & Vásquez-Echeverría, A. (2021). Psychometric properties of the ASQ–3 in a nationally representative sample of Uruguay. Early Human Development.",
    enlace: "https://doi.org/10.1016/j.earlhumdev.2021.105367",
  },
  {
    seccion: "revista",
    anio: 2021,
    cita: "Carboni, A., Maiche, A., & Valle-Lisboa, J. C. (2021). Teaching the Science in Neuroscience to Protect From Neuromyths: From Courses to Fieldwork. Frontiers in Human Neuroscience, 15, 718399.",
    enlace: "https://doi.org/10.3389/fnhum.2021.718399",
  },
  {
    seccion: "revista",
    anio: 2021,
    cita: "Díaz-Simón, N., de León, D., Fitipalde, D., & Vásquez-Echeverría, A. (2021). Desarrollo y validación del Inventario de Caracterización de Ambientes para Educación Inicial. Psicologia: Teoria e Prática, 23(3), 1-25.",
    enlace: "http://pepsic.bvsalud.org/pdf/ptp/v23n3/es_v23n3a08.pdf",
  },
  {
    seccion: "revista",
    anio: 2021,
    cita: "Gerosa, A., Koleszar, V., Tejera, G., Gómez-Sena, L., & Carboni, A. (2021). Cognitive abilities and computational thinking at age 5: Evidence for associations to sequencing and symbolic number comparison. Computers and Education Open, 2, 100043.",
    enlace: "https://doi.org/10.1016/j.caeo.2021.100043",
  },
  {
    seccion: "revista",
    anio: 2021,
    cita: "Vásquez-Echeverría, A., Tomás, C., González, M., Rodríguez, J. I., Alvarez-Nuñez, L., Liz, M., Pérez, M., Rudnitzky, F., Berón, C., Gariboto, G. & Lopez Boo, F. (2021). Developmental disparities based on socioeconomic status and sex: an analysis of two large, population-based early childhood development assessments in Uruguay. Early Child Development and Care.",
    enlace: "https://doi.org/10.1080/03004430.2021.1946528",
  },

  // Libros
  {
    seccion: "libro",
    anio: 2023,
    cita: "Nin, V. & Valle-Lisboa, J. (2023). Aportes de las Ciencias Cognitivas a la Educación. CSIC-Udelar.",
  },
  {
    seccion: "libro",
    anio: 2022,
    cita: "Vásquez-Echeverría, A. (Ed.) (2022). El Inventario de Desarrollo Infantil y la evaluación sistemática del desarrollo en contextos educativos. Teoría, creación e implementación. Universidad de la República.",
  },
];

/** Por sección y de la más reciente a la más antigua */
export const publicacionesCicea: PublicacionCicea[] = [...lista].sort((a, b) => b.anio - a.anio);
