/**
 * Módulo COGNICIÓN NUMÉRICA: todo lo del grupo, desde apps/web/src/content/cognicion-numerica.
 * Es dueño de: proyectos, publicaciones, difusión, recursos, instituciones y entradas con grupo
 * cognicion-numerica, y de quién integra el equipo del grupo (participaciones en ese grupo).
 */
import * as cn from "../../../web/src/content/cognicion-numerica";
import { agregar, enlaces, id, L, LL, LLs, slug, sincronizarPersonas, type Contexto } from "./comun";

export const GRUPO = "cognicion-numerica";

export async function migrarCognicionNumerica(ctx: Contexto) {
  console.log("Cognición Numérica…");

  await sincronizarPersonas(
    ctx,
    GRUPO,
    [GRUPO],
    cn.equipo.map((p, orden) => ({ nombre: p.nombre, formacion: p.formacion, distinciones: p.distinciones, participaciones: [{ grupo: GRUPO, categoria: p.categoria, orden }] })),
    { fichaPropia: false },
  );

  // `orden` = posición en las listas actuales, para desempatar (mismo año) igual que hoy
  for (const [orden, p] of cn.proyectos.entries()) {
    agregar(ctx, {
      _id: id("proyecto", p.slug),
      orden,
      _type: "proyecto",
      titulo: L(p.titulo),
      slug: slug(p.slug),
      grupo: GRUPO,
      inicio: p.inicio,
      resumen: LL(p.resumen),
      financiador: p.financiador,
      periodo: L(p.periodo),
      responsables: p.responsables,
      equipo: p.equipo,
      marco: L(p.marco),
      estado: L(p.estado),
      pregunta: LL(p.pregunta),
      poblacion: L(p.poblacion),
      etapas: LLs(p.etapas),
    });
  }
  for (const p of cn.proyectosPorConfirmar) {
    agregar(ctx, {
      _id: id("proyecto", p.slug),
      _type: "proyecto",
      titulo: L(p.titulo),
      slug: slug(p.slug),
      grupo: GRUPO,
      sigla: p.sigla,
      resumen: LL(p.resumen),
      enlaces: enlaces(p.enlaces),
    });
  }

  for (const [orden, p] of [...cn.publicaciones, ...cn.registros].entries()) {
    agregar(ctx, {
      orden,
      _id: id("publicacion", `${p.anio}-${p.titulo}`),
      _type: "publicacion",
      tipo: p.tipo,
      anio: p.anio,
      grupos: [GRUPO],
      autores: p.autores,
      titulo: p.titulo,
      medio: p.medio,
      doi: p.doi,
      enlace: p.enlace,
      enPrensa: p.enPrensa,
    });
  }

  for (const [orden, d] of cn.difusion.entries()) {
    const { precision: _p, ...resto } = d;
    agregar(ctx, { _id: id("difusion", `${d.fecha}-${d.titulo}`), _type: "difusion", ...resto, grupos: [GRUPO], orden });
  }
  for (const [orden, r] of cn.recursos.entries()) {
    agregar(ctx, { _id: id("recurso", r.titulo.es), _type: "recurso", titulo: L(r.titulo), grupo: GRUPO, tipo: r.tipo, publico: r.publico, descripcion: LL(r.descripcion), orden });
  }
  for (const [orden, i] of cn.instituciones.entries()) {
    agregar(ctx, { _id: id("institucion", i.nombre), _type: "institucion", nombre: i.nombre, grupo: GRUPO, rol: LL(i.rol), orden });
  }
  for (const p of cn.posts) {
    agregar(ctx, {
      _id: id("entrada", `cn-${p.slug}`),
      _type: "entrada",
      titulo: p.titulo.es,
      tituloEn: p.titulo.en,
      slug: slug(p.slug),
      tipo: "blog",
      fecha: p.fecha,
      grupos: [GRUPO],
      resumen: p.extracto.es,
      resumenEn: p.extracto.en,
    });
  }
}
