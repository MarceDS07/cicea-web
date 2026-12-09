/**
 * Integrantes actuales de CICEA, según el documento "Lista integrantes de CICEA" (4 jun. 2025), con las fotos
 * de las carpetas de Drive de cada línea (copiadas en `public/media/cicea/equipo/`). Importado el 9 dic. 2026.
 * ORIGEN DE LA MIGRACIÓN (`npm run migrar -w @cicea/studio -- integrantes`): completa las fichas de persona que ya
 * están en Sanity con foto, formación, cargo, descripción y CVUy. Para cambiar algo, editar en el Studio.
 *
 * `nombre` es como figura en Sanity (se busca sin tildes ni mayúsculas); el documento a veces lo escribe distinto.
 * `formacion` es el título corto que va debajo del nombre; `descripcion`, el texto del documento.
 */
import type { GroupId } from "@cicea/design-tokens/groups";

export interface IntegranteActual {
  nombre: string;
  grupo: GroupId;
  foto?: string;
  formacion?: string;
  cargo?: string;
  descripcion?: string;
  cvuy?: string;
  /** Dirección del centro o investigador/a principal de una línea: va en la portada */
  destacada?: boolean;
}

const F = (archivo: string) => `/media/cicea/equipo/${archivo}`;
const CV = "https://export.cvuy.uy/cv/?";

export const equipoActual: IntegranteActual[] = [
  /* ── Evaluación del desarrollo ── */
  {
    nombre: "Alejandro Vásquez",
    grupo: "evaluacion-desarrollo",
    foto: F("alejandro-vasquez.jpg"),
    formacion: "Doctor en Psicología",
    cargo: "Co-Director del Centro e investigador principal de la línea Evaluación del desarrollo.",
    descripcion:
      "Doctor en Psicología por la Universidad de Porto, Portugal. Magíster en Psicología por la Universidad del País Vasco y licenciado en Psicología por la Universidad de la República (Udelar), Uruguay.",
    cvuy: "https://exportcvuy.anii.org.uy/cvsni/?urlId=5d82ced47321e77723dc451b209c237e2475993ba984525ea0553bc1c37d6262b0ce4207ea6fa68af1fed13f9259973b3c823168ed36e70fe787d3e5a7546003&convocatoria=21&formato=html",
    destacada: true,
  },
  {
    nombre: "Maite Liz",
    grupo: "evaluacion-desarrollo",
    foto: F("maite-liz.jpg"),
    formacion: "Magíster en Psicología y Educación",
    cargo: "Integrante de la línea Evaluación del desarrollo.",
    descripcion:
      "Magíster en Psicología y Educación, licenciada en Psicología y doctoranda en Psicología por la Universidad de la República (Udelar), Uruguay.",
    cvuy: `${CV}3d066876c75e9b024f00b1c9e2aa75e71d9957eeaa8456b25a1d7e4bac01eefb9e614b2e80e6defb7b67e288251d5726f17868ea93fe5f29ccb584f8687fdaec`,
  },
  {
    nombre: "Clementina Tomás",
    grupo: "evaluacion-desarrollo",
    foto: F("clementina-tomas.webp"),
    formacion: "Magíster en Investigación aplicada a la Educación",
    cargo: "Integrante de la línea Evaluación del desarrollo.",
    descripcion:
      "Magíster en Investigación aplicada a la Educación por la Universidad de Valladolid, España. Licenciada en Psicología y en Ciencias de la Comunicación por la Universidad de la República (Udelar), Uruguay. Doctoranda en la Universidad del País Vasco (UPV/EHU).",
    cvuy: "https://export.cvuy.uy/cvsni/?urlId=f318de27253375d4d22d8a9150d3b48fb17ea51c44eb5d0c3aa6c82653e2ffdb36c3bf16da52f346e169d2bb812d4ab45772ce4247609d9c8eaafc1e5993f3ba&convocatoria=21&formato=html",
  },
  {
    nombre: "Ana Belén Díaz",
    grupo: "evaluacion-desarrollo",
    foto: F("ana-belen-diaz.jpg"),
    formacion: "Licenciada en Psicología",
    cargo: "Integrante de la línea Evaluación del desarrollo.",
    descripcion:
      "Licenciada en Psicología por la Universidad de la República (Udelar), Uruguay. Actualmente es estudiante de la Maestría en Ciencias Cognitivas (Udelar).",
    cvuy: `${CV}4fca017815ebfdb074f0c4f917a5574d`,
  },
  {
    nombre: "Santiago González",
    grupo: "evaluacion-desarrollo",
    foto: F("santiago-gonzalez.jpg"),
    formacion: "Licenciado en Psicología",
    cargo: "Integrante de la línea Evaluación del desarrollo.",
    descripcion:
      "Licenciado en Psicología por la Universidad de la República (Udelar), Uruguay. Actualmente es estudiante de la Maestría en Ciencias Cognitivas (Udelar).",
  },
  {
    nombre: "Giuliana Tórtora",
    grupo: "evaluacion-desarrollo",
    foto: F("giuliana-tortora.jpg"),
    formacion: "Licenciada en Psicología",
    cargo: "Integrante de la línea Evaluación del desarrollo.",
    descripcion:
      "Licenciada en Psicología por la Universidad de la República (Udelar), Uruguay. Actualmente es estudiante de la Maestría en Ciencias Cognitivas (Udelar).",
    cvuy: `${CV}9aa60607ff27b54cb497e63b023bb398`,
  },
  {
    nombre: "Ana Inés Mandl",
    grupo: "evaluacion-desarrollo",
    foto: F("ana-ines-mandl.jpg"),
    formacion: "Magíster en Psicología y Educación",
    cargo: "Integrante de la línea Evaluación del desarrollo.",
    descripcion:
      "Magíster en Psicología y Educación y licenciada en Psicología por la Universidad de la República (Udelar), Uruguay. Maestra de Educación Común y Educación Inicial por el Consejo de Formación en Educación, Uruguay. Especialización en Dificultades del Aprendizaje por el Instituto Universitario CEDIIAP - Facultad de Psicopedagogía, Uruguay. Diplomatura en Evaluación Neuropsicológica Infantil por la Fundación de Neuropsicología Clínica, Argentina.",
    cvuy: `${CV}89d5266e1c4c7d0d798bc968be5766c6126d55803dadfcf66c5455444b3f90786ba3411f6e9dabe3eb23e4063951189a0a40e1b25c0b8ee0cbc43b6dfbf5dd07`,
  },
  {
    nombre: "Meliza González",
    grupo: "evaluacion-desarrollo",
    foto: F("meliza-gonzalez.jpg"),
    formacion: "Magíster en Ingeniería Matemática",
    cargo: "Integrante de la línea Evaluación del desarrollo.",
    descripcion: "Magíster en Ingeniería Matemática y licenciada en Estadística por la Universidad de la República (Udelar).",
    cvuy: `${CV}30a9ba585b6e140a1879deefb336249809f7f8b3d1bc2bcb88f977cfc69b398d68481eb9fd3c543ae292fcd66e2520d7c2d74ff9ad525a6bf9ee69525cead90b`,
  },
  {
    nombre: "Mónica Serppe",
    grupo: "evaluacion-desarrollo",
    foto: F("monica-serppe.png"),
    cargo: "Integrante de la línea Evaluación del desarrollo.",
  },

  /* ── Desarrollo del lenguaje ── */
  {
    nombre: "Juan Carlos Valle Lisboa",
    grupo: "desarrollo-lenguaje",
    foto: F("juan-carlos-valle-lisboa.jpg"),
    formacion: "Doctor en Ciencias Biológicas",
    cargo: "Co-Director del Centro e investigador principal de la línea Desarrollo del lenguaje.",
    descripcion:
      "Doctor en Ciencias Biológicas en el Programa de Desarrollo de las Ciencias Básicas (PEDECIBA), magíster en Biofísica (PEDECIBA) y licenciado en Bioquímica por la Universidad de la República (Udelar). Es docente e investigador con dedicación exclusiva en la Facultad de Ciencias.",
    cvuy: `${CV}16c308be85e6233118ec90f57bc3745a04746397c47ec39e3ab62681c29a932ac81554402eb51778bfa2a1d087426848472b03d8944816cdea9a5715f0f6422f`,
    destacada: true,
  },
  {
    nombre: "Martín Dutra",
    grupo: "desarrollo-lenguaje",
    foto: F("martin-dutra.jpg"),
    formacion: "Ingeniero en Sistemas",
    cargo: "Integrante de la línea Desarrollo del lenguaje.",
    descripcion: "Ingeniero en Sistemas y maestrando en Ciencias Cognitivas por la Universidad de la República (Udelar), Uruguay.",
    cvuy: `${CV}b5a8de00fd557bf767e5a617c6151f4d`,
  },
  {
    nombre: "Daniel Zangrando",
    grupo: "desarrollo-lenguaje",
    cargo: "Integrante de la línea Desarrollo del lenguaje.",
  },
  {
    nombre: "Camila Zugarramurdi",
    grupo: "desarrollo-lenguaje",
    foto: F("camila-zugarramurdi.jpg"),
    formacion: "Doctora en Lingüística y Neurociencias Cognitivas",
    cargo: "Integrante de la línea Desarrollo del lenguaje.",
    descripcion:
      "Doctora en Lingüística/Neurociencias Cognitivas por la Universidad del País Vasco y el Basque Center on Cognition, Brain and Language (BCBL), España, magíster en Ciencias Biológicas/Neurociencias por el Programa de Desarrollo de las Ciencias Básicas (PEDECIBA) y licenciada en Biología Humana por la Universidad de la República (Udelar), Uruguay.",
    cvuy: `${CV}57f437e35114e7fb8c2d8f9450ec279337cf243a57e54213494e7969548dd0c1e62da17bb72f49f556f83f89f4498ce6e7bc8f62286f3706936223e8259ea1fb`,
  },
  {
    nombre: "María Clara Ferreira",
    grupo: "desarrollo-lenguaje",
    foto: F("maria-clara-ferreira.jpg"),
    formacion: "Licenciada en Psicopedagogía",
    cargo: "Integrante de la línea Desarrollo del lenguaje.",
    descripcion:
      "Licenciada en Psicopedagogía (CEDIIAP) y Contadora Pública por la Universidad de la República (Udelar), Uruguay. Actualmente se encuentra realizando la Maestría en Ciencias Cognitivas de la Udelar.",
    cvuy: `${CV}0f45290722e08806e0be852e38978af9`,
  },
  {
    nombre: "Álvaro Cabana",
    grupo: "desarrollo-lenguaje",
    foto: F("alvaro-cabana.jpg"),
    formacion: "Doctor en Ciencias Biológicas",
    cargo: "Integrante de la línea Desarrollo del lenguaje.",
    descripcion:
      "Doctor, magíster y licenciado en Ciencias Biológicas por la Universidad de la República, Programa de Desarrollo de las Ciencias Básicas (Udelar-PEDECIBA), Uruguay.",
    cvuy: `${CV}11e29885da4ee5ddc3758100ea93e2449442f9198cff35022db8fdec6f141b5aa9d0e49150b8e2006c9113928e21922005143ea5a236d79716c0c2123f5e956b`,
  },
  {
    nombre: "Ana Clara Galiana",
    grupo: "desarrollo-lenguaje",
    foto: F("ana-clara-galiana.webp"),
    formacion: "Maestra de Educación Primaria",
    cargo: "Integrante de la línea Desarrollo del lenguaje.",
    descripcion: "Maestra de Educación Primaria. Actualmente se encuentra realizando la Maestría en Ciencias Cognitivas de la Udelar.",
  },

  /* ── Cognición Numérica (en el documento, "Cognición Matemática") ── */
  {
    nombre: "Alejandro Maiche",
    grupo: "cognicion-numerica",
    foto: F("alejandro-maiche.jpg"),
    formacion: "Doctor en Psicología",
    cargo: "Investigador principal de la línea Cognición Numérica.",
    descripcion:
      "Doctor en Psicología por la Universidad Autónoma de Barcelona (España) y licenciado en Psicología por la Universidad de la República (Udelar), Uruguay.",
    cvuy: `${CV}d27b4ba8efb586e7abcd4eacfa87e0a20a8d598cf49f3674cbeeec6fe34c8fe5679364450fa16808e362ee721f992ee7951a37fdfe44ab32745fee35f07eac69`,
    destacada: true,
  },
  {
    nombre: "Natalia Colino",
    grupo: "cognicion-numerica",
    foto: F("natalia-colino.jpg"),
    formacion: "Doctora en Psicología",
    cargo: "Integrante de la línea Cognición Numérica.",
    descripcion:
      "Doctora en Psicología por la Universidad de la República (Udelar), Uruguay. Profesora de Matemática por el Instituto de Profesores Artigas y Magíster en Educación por la Universidad Católica del Uruguay (UCU), Uruguay.",
    cvuy: `${CV}73ddf2d93199ff7b4ac0306be71004e81e92792e3e77247da0b3d8ff27eb87890408b3cc9f4d96d61ca05b83aa2d27f728b46dd7e1938fce87813ffd22b26978`,
  },
  {
    nombre: "Pablo Araújo",
    grupo: "cognicion-numerica",
    foto: F("pablo-araujo.jpg"),
    formacion: "Licenciado en Psicología",
    cargo: "Integrante de la línea Cognición Numérica.",
    descripcion:
      "Licenciado en Psicología, Universidad de la República (Udelar), Uruguay. Estudiante de la Maestría en Ciencias Cognitivas, Udelar, Uruguay.",
    cvuy: `${CV}c9520bfd89f2aa8320c08fab574bee14`,
  },
  {
    nombre: "Paola García",
    grupo: "cognicion-numerica",
    foto: F("paola-garcia.jpg"),
    formacion: "Magíster en Educación",
    cargo: "Integrante de la línea Cognición Numérica.",
    descripcion: "Maestra de Educación Primaria (IFD). Magíster en Educación con énfasis en dificultades del aprendizaje (UCU).",
    cvuy: `${CV}54722f0d63036a76363fa320750d1a3a`,
  },
  {
    nombre: "Marcela Mena",
    grupo: "cognicion-numerica",
    foto: F("marcela-mena.png"),
    formacion: "Magíster en Ciencias Cognitivas",
    cargo: "Integrante de la línea Cognición Numérica.",
    descripcion: "Antropóloga y Magíster en Ciencias Cognitivas por la Universidad de la República (Udelar), Uruguay.",
  },
  {
    nombre: "Jezebel Mercadal",
    grupo: "cognicion-numerica",
    foto: F("jezebel-mercadal.jpg"),
    formacion: "Licenciada en Psicología",
    cargo: "Integrante de la línea Cognición Numérica.",
    descripcion:
      "Licenciada en Psicología, Universidad de la República (Udelar), Uruguay. Estudiante de la Maestría en Ciencias Cognitivas, Udelar, Uruguay.",
    cvuy: `${CV}029c6cf96a556dc369df30f6343fea56`,
  },
  {
    nombre: "Estela Chauvie",
    grupo: "cognicion-numerica",
    foto: F("estela-chauvie.jpg"),
    formacion: "Docente de Educación Primaria",
    cargo: "Integrante de la línea Cognición Numérica.",
    descripcion: "Docente de Educación Primaria y maestranda en Ciencias Cognitivas por la Universidad de la República (Udelar), Uruguay.",
  },

  /* ── Tecnología y educación ── */
  {
    nombre: "Fernando González Perilli",
    grupo: "tecnologia-educacion",
    foto: F("fernando-gonzalez-perilli.jpg"),
    formacion: "Doctor en Percepción, Comunicación y Tiempo",
    cargo: "Investigador principal de la línea Tecnología y educación.",
    descripcion:
      "Doctor en Percepción, Comunicación y Tiempo por la Universidad Autónoma de Barcelona (UAB), España. Licenciado en Ciencias de la Comunicación por la Universidad de la República (Udelar), Uruguay.",
    cvuy: `${CV}e9016a326813444027ff689f7c18ed3b96700c44e4c822e90b48eecc1d89130bb5db530481471961fb10d3ed376198ba46adbbdfb1f7831b2964fb0adb037132`,
    destacada: true,
  },
  {
    nombre: "Federico Abraham",
    grupo: "tecnologia-educacion",
    foto: F("federico-abraham.jpg"),
    formacion: "Licenciado en Lingüística",
    cargo: "Integrante de la línea Tecnología y educación.",
    descripcion: "Licenciado en Lingüística y maestrando en Ciencias Cognitivas por la Universidad de la República (Udelar).",
    cvuy: `${CV}8665d9433007b8b9625946d586c8f504`,
  },
  {
    nombre: "Priscila Sánchez",
    grupo: "tecnologia-educacion",
    formacion: "Magíster en Ciencias Cognitivas",
    cargo: "Integrante de la línea Tecnología y educación.",
    descripcion: "Licenciada en Psicología y magíster en Ciencias Cognitivas por la Universidad de la República (Udelar), Uruguay.",
    cvuy: `${CV}f66a8deb96374d07dde1f4ae41a2d62b`,
  },
  {
    nombre: "Romina Abeldaño",
    grupo: "tecnologia-educacion",
    foto: F("romina-abeldano.png"),
    formacion: "Licenciada en Diseño Industrial",
    cargo: "Integrante de la línea Tecnología y educación.",
    descripcion: "Licenciada en Diseño Industrial.",
    cvuy: `${CV}47feb09f193e9f99721b2ac72e670b92`,
  },
  // En la carpeta de fotos de la línea, pero no en el texto del documento: se conservan en el equipo
  { nombre: "Emilia Casaravilla", grupo: "tecnologia-educacion", foto: F("emilia-casaravilla.jpg") },
  { nombre: "María Pascale", grupo: "tecnologia-educacion", foto: F("maria-pascale.jpg") },
];

/**
 * Personas que estaban en el sitio de CICEA pero no figuran en el listado actual (ni en el texto ni en las fotos):
 * pasan a Alumni en su línea.
 */
export const yaNoEstan: { nombre: string; grupo: GroupId }[] = [
  { nombre: "María Agustina Sánchez", grupo: "evaluacion-desarrollo" },
  { nombre: "Matilda Ciganda", grupo: "evaluacion-desarrollo" },
  { nombre: "Marcos Jiménez", grupo: "tecnologia-educacion" },
];
