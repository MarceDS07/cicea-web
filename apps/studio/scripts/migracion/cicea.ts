/**
 * Módulo CICEA: el centro en general, desde apps/web/src/content/cicea (importado del sitio actual de CICEA).
 * Es dueño de: la configuración, las cuatro líneas (cómo las presenta el centro), los proyectos y equipos de
 * Evaluación del desarrollo, Desarrollo del lenguaje y Tecnología y educación, las publicaciones generales y
 * las entradas del blog, actividades y cursos.
 * No toca lo de Cognición Numérica: eso lo maneja su propio módulo (correrlo antes, para detectar repetidos).
 */
import fs from "node:fs";
import path from "node:path";
import { centro, nosotros, contacto, redes, enlacesDeInteres } from "../../../web/src/content/cicea/centro";
import { lineas } from "../../../web/src/content/cicea/lineas";
import { integrantes } from "../../../web/src/content/cicea/integrantes";
import { publicacionesCicea } from "../../../web/src/content/cicea/publicaciones";
import { cursos, maestria } from "../../../web/src/content/cicea/formacion";
import { markdownAPortableText, leerFrontmatter } from "../markdown";
import { agregar, clavePersona, enlaces, id, imagen, k, L, LL, LLs, slug, slugify, sincronizarPersonas, subir, WEB, type Contexto } from "./comun";
import { GRUPO as CN } from "./cognicion-numerica";

const ENTRADAS = path.join(WEB, "src/content/cicea/entradas");
/** Grupos cuyo equipo y proyectos maneja este módulo */
const GRUPOS = ["evaluacion-desarrollo", "desarrollo-lenguaje", "tecnologia-educacion"];

export async function migrarCicea(ctx: Contexto) {
  console.log("CICEA…");

  agregar(ctx, {
    _id: "configuracion",
    _type: "configuracion",
    nombre: L(centro.nombre),
    bienvenida: LL(centro.bienvenida),
    lineasIntro: LL(centro.lineasIntro),
    objetivo: LL(nosotros.objetivo),
    cienciasCognitivas: LL(nosotros.cienciasCognitivas),
    ejes: nosotros.ejes.map((e) => ({ _key: k(), _type: "eje", titulo: L(e.titulo), texto: LL(e.texto) })),
    direccion: contacto.direccion,
    telefono: contacto.telefono,
    email: contacto.email,
    redes: redes.map((r) => ({ _key: k(), _type: "enlace", texto: r.nombre, url: r.url })),
    enlacesDeInteres: await Promise.all(
      enlacesDeInteres.map(async (e) => ({ _key: k(), _type: "enlaceConLogo", texto: e.nombre, url: e.url, logo: await imagen(ctx, e.logo) })),
    ),
    maestriaNombre: L(maestria.nombre),
    maestriaDescripcion: LLs(maestria.descripcion),
    maestriaSitio: maestria.sitioWeb,
    maestriaEmail: maestria.email,
    maestriaLogo: await imagen(ctx, maestria.logo),
  });

  // Las cuatro líneas como las presenta el centro (también Cognición Numérica: es el texto del sitio de CICEA)
  for (const l of lineas) {
    agregar(ctx, {
      _id: `linea-${l.id}`,
      _type: "linea",
      grupo: l.id,
      resumen: LL(l.resumen),
      investigacion: LL(l.investigacion),
      descripcion: LLs(l.descripcion),
      proyectosEnCurso: LL(l.proyectosEnCurso),
      imagen: await imagen(ctx, l.imagen, "imagenConTexto"),
      sitioWeb: l.sitioWeb,
    });
    if (l.id === CN) continue;
    for (const [orden, p] of l.proyectos.entries()) {
      const s = slugify(p.sigla ?? p.titulo.es);
      agregar(ctx, {
        _id: id("proyecto", s),
        _type: "proyecto",
        titulo: L(p.titulo),
        slug: slug(s),
        grupo: l.id,
        orden,
        sigla: p.sigla,
        resumen: LL(p.descripcion[0]),
        descripcion: LLs(p.descripcion.slice(1)),
        enlaces: enlaces(p.enlaces),
        logo: await imagen(ctx, p.logo),
        imagen: await imagen(ctx, p.imagen, "imagenConTexto"),
      });
    }
  }

  // Personas: el sitio de CICEA es la fuente de la ficha (formación, foto) y de los equipos de sus tres líneas.
  // Para Cognición Numérica manda el equipo del grupo: acá solo se avisa si alguien figuraba ahí y no está.
  const enCN = new Set(
    (await ctx.client.fetch<string[]>(`*[_type == "persona" && $g in participaciones[].grupo].nombre`, { g: CN })).map(clavePersona),
  );
  await sincronizarPersonas(
    ctx,
    "cicea",
    GRUPOS,
    integrantes.map((p, orden) => ({
      nombre: p.nombre,
      formacion: p.formacion,
      foto: p.foto,
      participaciones: p.lineas.filter((g) => g !== CN).map((g) => ({ grupo: g, categoria: p.director ? "coordinacion" : "investigacion", orden })),
      notas: [
        ...(p.soloEnInvestigacion ? ["En el sitio de CICEA figuraba solo en la página Investigación, no entre los integrantes de su línea: confirmar si sigue en el equipo."] : []),
        ...(p.lineas.includes(CN) && !enCN.has(clavePersona(p.nombre)) ? ["El sitio de CICEA la/lo listaba en Cognición matemática, pero no está en el equipo de Cognición Numérica."] : []),
      ],
    })),
    { fichaPropia: true },
  );

  // Publicaciones generales; las que ya cargó Cognición Numérica (mismo DOI) no se repiten
  const doisCN = new Set(
    (await ctx.client.fetch<string[]>(`*[_type == "publicacion" && $g in grupos && defined(doi)].doi`, { g: CN })).map((d) => d.toLowerCase()),
  );
  let repetidas = 0;
  for (const [orden, p] of publicacionesCicea.entries()) {
    const doi = p.enlace?.match(/doi\.org\/(.+)$/i)?.[1]?.toLowerCase() ?? p.cita.match(/\b(10\.\d{4,}\/\S+?)\.?$/)?.[1]?.toLowerCase();
    if (doi && doisCN.has(doi)) { repetidas++; continue; }
    agregar(ctx, {
      _id: id("publicacion", `${p.anio}-${p.cita.slice(0, 70)}`),
      _type: "publicacion",
      tipo: { revista: "articulo", capitulo: "capitulo", libro: "libro" }[p.seccion],
      anio: p.anio,
      orden,
      cita: p.cita,
      ...(doi ? { doi } : { enlace: p.enlace }),
    });
  }
  console.log(`  (${repetidas} publicaciones ya estaban en Cognición Numérica)`);

  // Entradas: blog, actividades y cursos
  const porCurso = new Map(cursos.map((c) => [c.entrada, c]));
  for (const archivo of fs.readdirSync(ENTRADAS).filter((f) => f.endsWith(".md"))) {
    const s = archivo.replace(/\.md$/, "");
    const { datos, cuerpo } = leerFrontmatter(fs.readFileSync(path.join(ENTRADAS, archivo), "utf8"));
    const curso = porCurso.get(s);
    agregar(ctx, {
      _id: id("entrada", s),
      _type: "entrada",
      titulo: datos.titulo,
      slug: slug(s),
      tipo: datos.tipo,
      fecha: datos.fecha,
      portada: await imagen(ctx, datos.portada, "imagenConTexto"),
      cuerpo: await markdownAPortableText(cuerpo, (ruta) => subir(ctx, ruta)),
      fuente: datos.fuente,
      curso: curso && { inicio: curso.inicio, finalizado: curso.finalizado, destinatarios: curso.destinatarios?.es, modalidad: curso.modalidad?.es },
    });
  }
}
