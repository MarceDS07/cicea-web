/**
 * Módulo de contenido de CICEA (el centro en general), importado del sitio actual
 * (www.cicea.ei.udelar.edu.uy) el 8 dic. 2026.
 * ORIGEN DE LA MIGRACIÓN A SANITY (`npm run migrar -w @cicea/studio -- cicea`): para cambiar contenido,
 * editar en el Studio. Las páginas del centro y de los otros grupos van a leer de Sanity (`~/datos/`).
 * Lo propio de cada grupo va en su carpeta (`../cognicion-numerica/`); acá quedan las líneas como las presenta
 * el centro y los integrantes tal como los lista el sitio de CICEA.
 * Imágenes en `public/media/cicea/`.
 */
export { centro, nosotros, contacto, redes, enlacesDeInteres, logoAnterior } from "./centro";
export { lineas, lineaById, type Linea, type ProyectoLinea } from "./lineas";
export { integrantes, integrantesDe, type Integrante } from "./integrantes";
export { publicacionesCicea, seccionesPublicacion, type PublicacionCicea, type SeccionPublicacion } from "./publicaciones";
export { cursos, maestria, type Curso } from "./formacion";
export { entradas, entradasDe, type Entrada, type TipoEntrada } from "./entradas";
