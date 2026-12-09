/**
 * Módulo INTEGRANTES: completa las fichas de persona con el listado actual de CICEA
 * (apps/web/src/content/cicea/equipo.ts): foto, formación, cargo, descripción, CVUy y si va en la portada.
 * Corre después de `cognicion-numerica` y `cicea` (que crean las fichas) y conserva el resto de cada ficha.
 *
 * Equipos: en las tres líneas que maneja el módulo CICEA, quien está en el listado queda en el equipo y quien ya no
 * está pasa a Alumni. El equipo de Cognición Numérica lo decide su propio módulo: acá solo se anota si no coincide.
 */
import { equipoActual, yaNoEstan } from "../../../web/src/content/cicea/equipo";
import { agregar, clavePersona, id, imagen, k, L, LL, slug, slugify, type Contexto, type Doc } from "./comun";
import { GRUPO as CN } from "./cognicion-numerica";

interface Participacion { _key: string; _type?: string; grupo: string; categoria: string; orden?: number }
interface PersonaSanity extends Doc {
  nombre: string;
  participaciones?: Participacion[];
  notaInterna?: string;
}

const MARCA = "[integrantes]";

export async function migrarIntegrantes(ctx: Contexto) {
  console.log("Integrantes…");
  const existentes = await ctx.client.fetch<PersonaSanity[]>(`*[_type == "persona" && !(_id in path("drafts.**"))]`);
  const porClave = new Map(existentes.map((p) => [clavePersona(p.nombre), p]));
  const enListado = new Set<string>();
  const cambios = new Map<string, PersonaSanity>();
  const ficha = (p: PersonaSanity) => cambios.get(p._id) ?? p;

  const notas = (previa: string | undefined, nuevas: string[]) =>
    [...(previa ?? "").split("\n").filter((l) => l.trim() && !l.startsWith(MARCA)), ...nuevas.map((x) => `${MARCA} ${x}`)].join("\n") || undefined;

  for (const x of equipoActual) {
    const previa = porClave.get(clavePersona(x.nombre));
    if (!previa) console.log(`  + ${x.nombre}: no estaba en Sanity, se crea`);
    const base: PersonaSanity = previa
      ? ficha(previa)
      : { _id: id("persona", x.nombre), _type: "persona", nombre: x.nombre, slug: slug(slugify(x.nombre)), participaciones: [] };
    enListado.add(base._id);

    const participaciones = [...(base.participaciones ?? [])];
    const avisos: string[] = [];
    const enGrupo = participaciones.find((p) => p.grupo === x.grupo);
    if (x.grupo === CN) {
      if (!enGrupo) avisos.push("El listado de CICEA la/lo ubica en Cognición Numérica, pero no está en el equipo del grupo.");
    } else if (!enGrupo) {
      participaciones.push({ _key: k(), _type: "participacion", grupo: x.grupo, categoria: "investigacion" });
    } else if (enGrupo.categoria === "alumni" || enGrupo.categoria === "externo") {
      enGrupo.categoria = "investigacion";
    }

    const foto = await imagen(ctx, x.foto);
    cambios.set(base._id, {
      ...base,
      foto: foto ?? base.foto,
      formacion: x.formacion ?? base.formacion,
      cargo: L(x.cargo ? { es: x.cargo } : undefined) ?? base.cargo,
      descripcion: LL(x.descripcion ? { es: x.descripcion } : undefined) ?? base.descripcion,
      cvuy: x.cvuy ?? base.cvuy,
      destacada: Boolean(x.destacada),
      participaciones,
      notaInterna: notas(base.notaInterna, avisos),
    });
  }

  // Quien ya no figura en el listado pasa a Alumni en esa línea (sigue en el sitio, en otra sección)
  for (const x of yaNoEstan) {
    const previa = porClave.get(clavePersona(x.nombre));
    if (!previa) continue;
    const base = ficha(previa);
    const participaciones = (base.participaciones ?? []).map((p) => (p.grupo === x.grupo ? { ...p, categoria: "alumni" } : p));
    cambios.set(base._id, { ...base, participaciones, destacada: false });
    console.log(`  · ${x.nombre}: pasa a Alumni en ${x.grupo}`);
  }

  // Quien no está en el listado no va en la portada
  for (const p of existentes) {
    if (!enListado.has(p._id) && !cambios.has(p._id) && p.destacada) cambios.set(p._id, { ...p, destacada: false });
  }

  for (const p of cambios.values()) agregar(ctx, p);
  console.log(`  ${cambios.size} fichas actualizadas`);
}
