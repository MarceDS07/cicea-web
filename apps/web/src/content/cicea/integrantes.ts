/**
 * Integrantes de CICEA por línea.
 * Fuente: sitio actual (www.cicea.ei.udelar.edu.uy), páginas Integrantes, Desarrollo, Lenguaje, Matemática,
 * Tecnología e Investigación (importado el 8 dic. 2026).
 *
 * Para revisar:
 * - Las fotos se asignaron por el orden en que aparecen en cada página del sitio actual.
 * - "Mónica Serppe" figura como "Monica Serpe" en la página Investigación.
 * - Las personas marcadas `soloEnInvestigacion` aparecen en la lista de la página Investigación pero no en
 *   la página de integrantes de su línea: confirmar si siguen en el equipo.
 */
import type { GroupId } from "@cicea/design-tokens/groups";

export interface Integrante {
  nombre: string;
  formacion?: string;
  lineas: GroupId[];
  /** Director/a de la línea */
  director?: boolean;
  foto?: string;
  soloEnInvestigacion?: boolean;
}

const F = (slug: string, ext = "jpg") => `/media/cicea/personas/${slug}.${ext}`;

export const integrantes: Integrante[] = [
  // Directores de línea (página Integrantes)
  { nombre: "Alejandro Vásquez", formacion: "Doctor en Psicología", lineas: ["evaluacion-desarrollo"], director: true, foto: F("alejandro-vasquez", "png") },
  { nombre: "Juan Carlos Valle Lisboa", formacion: "Doctor en Ciencias Biológicas", lineas: ["desarrollo-lenguaje"], director: true, foto: F("juan-carlos-valle-lisboa") },
  { nombre: "Alejandro Maiche", formacion: "Doctor en Percepción, Comunicación y Tiempo", lineas: ["cognicion-numerica"], director: true, foto: F("alejandro-maiche") },
  { nombre: "Fernando González Perilli", formacion: "Doctor en Percepción, Comunicación y Tiempo", lineas: ["tecnologia-educacion"], director: true, foto: F("fernando-gonzalez-perilli") },

  // Evaluación del desarrollo
  { nombre: "Mónica Serppe", formacion: "Doctora en Psicología", lineas: ["evaluacion-desarrollo"], foto: F("monica-serppe", "png") },
  { nombre: "Maite Liz", formacion: "Doctora en Psicología", lineas: ["evaluacion-desarrollo"], foto: F("maite-liz", "png") },
  { nombre: "Meliza González", formacion: "Magíster en Psicología", lineas: ["evaluacion-desarrollo"], foto: F("meliza-gonzalez", "png") },
  { nombre: "Ana Belén Díaz", formacion: "Maestranda en Ciencias Cognitivas", lineas: ["evaluacion-desarrollo"], foto: F("ana-belen-diaz", "png") },
  { nombre: "Giuliana Tórtora", formacion: "Magíster en Ciencias Cognitivas", lineas: ["evaluacion-desarrollo"], foto: F("giuliana-tortora", "jpeg") },
  { nombre: "María Agustina Sánchez", formacion: "Magíster en Neuropsicología", lineas: ["evaluacion-desarrollo"], foto: F("maria-agustina-sanchez", "jpeg") },
  { nombre: "Clementina Tomás", lineas: ["evaluacion-desarrollo"], soloEnInvestigacion: true },
  { nombre: "Santiago González", lineas: ["evaluacion-desarrollo"], soloEnInvestigacion: true },
  { nombre: "Matilda Ciganda", lineas: ["evaluacion-desarrollo"], soloEnInvestigacion: true },
  { nombre: "Ana Inés Mandl", lineas: ["evaluacion-desarrollo"], soloEnInvestigacion: true },

  // Desarrollo del lenguaje
  { nombre: "Martín Dutra", formacion: "Magíster en Ciencias Cognitivas", lineas: ["desarrollo-lenguaje"], foto: F("martin-dutra") },
  { nombre: "Daniel Zangrando", lineas: ["desarrollo-lenguaje"] },
  { nombre: "Camila Zugarramurdi", formacion: "Doctora en Lingüística", lineas: ["desarrollo-lenguaje"], foto: F("camila-zugarramurdi") },
  { nombre: "Álvaro Cabana", formacion: "Doctor en Ciencias Biológicas", lineas: ["desarrollo-lenguaje"], foto: F("alvaro-cabana", "png") },
  { nombre: "Ana Clara Galiana", formacion: "Maestranda en Ciencias Cognitivas", lineas: ["desarrollo-lenguaje"], foto: F("ana-clara-galiana") },
  { nombre: "Jezebel Mercadal", formacion: "Maestranda en Ciencias Cognitivas", lineas: ["desarrollo-lenguaje", "cognicion-numerica"], foto: F("jezebel-mercadal") },
  { nombre: "María Clara Ferreira", lineas: ["desarrollo-lenguaje"], soloEnInvestigacion: true },

  // Cognición numérica (en el sitio actual, "Cognición matemática")
  { nombre: "Natalia Colino", formacion: "Doctora en Psicología", lineas: ["cognicion-numerica"], foto: F("natalia-colino") },
  { nombre: "Pablo Araújo", formacion: "Maestrando en Ciencias Cognitivas", lineas: ["cognicion-numerica"], foto: F("pablo-araujo") },
  { nombre: "Paola García", formacion: "Magíster en Educación", lineas: ["cognicion-numerica"], foto: F("paola-garcia") },
  { nombre: "Marcela Mena", formacion: "Doctoranda en Ciencias Biológicas", lineas: ["cognicion-numerica"], foto: F("marcela-mena", "png") },
  { nombre: "Estela Chauvie", formacion: "Magíster en Ciencias Cognitivas", lineas: ["cognicion-numerica"], foto: F("estela-chauvie") },

  // Tecnología y educación (la página del sitio actual no tiene fotos)
  { nombre: "Federico Abraham", formacion: "Maestrando en Ciencias Cognitivas", lineas: ["tecnologia-educacion"] },
  { nombre: "Priscila Sánchez", formacion: "Magíster en Ciencias Cognitivas", lineas: ["tecnologia-educacion"] },
  { nombre: "Romina Abeldaño", formacion: "Licenciada en Diseño Industrial", lineas: ["tecnologia-educacion"] },
  { nombre: "María Pascale", formacion: "Magíster en Ingeniería del Diseño", lineas: ["tecnologia-educacion"] },
  { nombre: "Marcos Jiménez", lineas: ["tecnologia-educacion"] },
  { nombre: "Emilia Casaravilla", formacion: "Licenciada en Diseño Industrial", lineas: ["tecnologia-educacion"] },
];

export function integrantesDe(linea: GroupId): Integrante[] {
  return integrantes.filter((p) => p.lineas.includes(linea));
}
