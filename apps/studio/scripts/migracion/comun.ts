/**
 * Utilidades compartidas por los módulos de migración (cicea.ts, cognicion-numerica.ts).
 */
import fs from "node:fs";
import path from "node:path";
import type { getCliClient } from "sanity/cli";

type SanityClient = ReturnType<typeof getCliClient>;

// `npm run migrar -w @cicea/studio` corre desde apps/studio
export const WEB = path.resolve(process.cwd(), "../web");
export const PUBLIC = path.join(WEB, "public");

export type Doc = Record<string, unknown> & { _id: string; _type: string };

export interface Contexto {
  client: SanityClient;
  prueba: boolean;
  docs: Doc[];
}

let n = 0;
export const k = () => `k${Date.now().toString(36)}${(n++).toString(36)}`;

export const sinAcentos = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "");
export const slugify = (s: string) =>
  sinAcentos(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);
/** Sin puntos: en Sanity un id con punto queda privado */
export const id = (tipo: string, s: string) => `${tipo}-${slugify(s)}`;
export const slug = (s: string) => ({ _type: "slug", current: s });

type Txt = { es: string; en?: string };
export const L = (x?: Txt) => (x ? { _type: "texto", ...x } : undefined);
export const LL = (x?: Txt) => (x ? { _type: "textoLargo", ...x } : undefined);
export const LLs = (xs?: Txt[]) => xs?.map((x) => ({ _key: k(), _type: "textoLargo", ...x }));
export const enlaces = (xs?: { texto: string; url: string }[]) => xs?.map((e) => ({ _key: k(), _type: "enlace", ...e }));

/** Quita campos vacíos (Sanity rechaza undefined en algunos casos) */
export const limpio = <T extends Record<string, unknown>>(o: T) =>
  Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && !(Array.isArray(v) && v.length === 0))) as T;

const assets = new Map<string, string | null>();
/** Sube una imagen de apps/web/public (ruta "/media/…") y devuelve el id del asset */
export async function subir(ctx: Contexto, rutaPublica: string): Promise<string | null> {
  if (assets.has(rutaPublica)) return assets.get(rutaPublica)!;
  const archivo = path.join(PUBLIC, rutaPublica);
  let ref: string | null = null;
  if (!fs.existsSync(archivo)) console.warn(`  ! falta la imagen ${rutaPublica}`);
  else if (ctx.prueba) ref = `image-prueba-${slugify(rutaPublica)}`;
  else ref = (await ctx.client.assets.upload("image", fs.createReadStream(archivo), { filename: path.basename(archivo) }))._id;
  assets.set(rutaPublica, ref);
  return ref;
}
export const imagen = async (ctx: Contexto, ruta?: string, tipo = "image") => {
  if (!ruta) return undefined;
  const ref = await subir(ctx, ruta);
  return ref ? { _type: tipo, asset: { _type: "reference", _ref: ref } } : undefined;
};

/** Agrega un documento a la tanda; quita los campos de sistema si viene de una lectura de Sanity */
export const agregar = (ctx: Contexto, d: Doc) => {
  const { _rev, _createdAt, _updatedAt, ...resto } = d;
  ctx.docs.push(limpio(resto as Doc));
};

/* ───────────── Personas: fichas compartidas entre módulos ───────────── */

export interface PersonaModulo {
  nombre: string;
  formacion?: string;
  foto?: string;
  /** Solo de los grupos que maneja el módulo */
  participaciones: { grupo: string; categoria: string; orden?: number }[];
  distinciones?: Txt[];
  notas?: string[];
}

interface PersonaSanity extends Doc {
  nombre: string;
  formacion?: string;
  foto?: unknown;
  participaciones?: { _key: string; grupo: string; categoria: string }[];
  notaInterna?: string;
  orden?: number;
}

export const clavePersona = (nombre: string) => sinAcentos(nombre).toLowerCase().trim();

/**
 * Actualiza las fichas de personas sin pisar lo de otros módulos:
 * - las participaciones de los `grupos` del módulo se reemplazan; las de otros grupos se conservan;
 * - quien ya no está en el módulo pierde solo sus participaciones en esos grupos;
 * - `fichaPropia`: el módulo es la fuente de formación y foto (si no, solo las completa si faltan);
 * - las notas internas se marcan con [módulo] y cada módulo reemplaza solo las suyas.
 */
export async function sincronizarPersonas(
  ctx: Contexto,
  modulo: string,
  grupos: string[],
  personas: PersonaModulo[],
  opciones: { fichaPropia: boolean },
) {
  const existentes = await ctx.client.fetch<PersonaSanity[]>(`*[_type == "persona" && !(_id in path("drafts.**"))]`);
  const porClave = new Map(existentes.map((p) => [clavePersona(p.nombre), p]));
  const tocadas = new Set<string>();
  let orden = existentes.reduce((m, p) => Math.max(m, p.orden ?? 0), 0) + 1;
  const marca = `[${modulo}]`;
  // Notas de la primera migración (dic. 2026), antes de separar por módulo: se descartan y se regeneran
  const notaVieja = /^(En el sitio anterior figuraba solo|Figura en Cognición Matemática|Formación en el sitio piloto)/;
  const notas = (previa: string | undefined, nuevas: string[] = []) =>
    [...(previa ?? "").split("\n").filter((l) => l.trim() && !l.startsWith(marca) && !notaVieja.test(l)), ...nuevas.map((x) => `${marca} ${x}`)].join("\n") ||
    undefined;
  const otrasParticipaciones = (p?: PersonaSanity) => (p?.participaciones ?? []).filter((x) => !grupos.includes(x.grupo));

  for (const p of personas) {
    const previa = porClave.get(clavePersona(p.nombre));
    const _id = previa?._id ?? id("persona", p.nombre);
    tocadas.add(_id);
    const extra = [...(p.notas ?? [])];
    if (previa?.formacion && p.formacion && previa.formacion !== p.formacion && !opciones.fichaPropia) {
      extra.push(`Formación según este módulo: "${p.formacion}". Se dejó "${previa.formacion}".`);
    }
    const foto = await imagen(ctx, p.foto);
    agregar(ctx, {
      ...(previa ?? {}),
      _id,
      _type: "persona",
      nombre: previa?.nombre ?? p.nombre,
      slug: slug(slugify(p.nombre)),
      formacion: opciones.fichaPropia ? p.formacion ?? previa?.formacion : previa?.formacion ?? p.formacion,
      foto: opciones.fichaPropia ? foto ?? previa?.foto : previa?.foto ?? foto,
      participaciones: [...otrasParticipaciones(previa), ...p.participaciones.map((x) => ({ _key: k(), _type: "participacion", ...x }))],
      distinciones: p.distinciones?.map((d) => ({ _key: k(), _type: "texto", ...d })) ?? (previa?.distinciones as unknown),
      orden: previa?.orden ?? orden++,
      notaInterna: notas(previa?.notaInterna, extra),
    });
  }
  // Quien dejó de estar en el módulo: se le quitan solo las participaciones en estos grupos
  for (const p of existentes) {
    if (tocadas.has(p._id) || !(p.participaciones ?? []).some((x) => grupos.includes(x.grupo))) continue;
    agregar(ctx, { ...p, participaciones: otrasParticipaciones(p), notaInterna: notas(p.notaInterna) });
    console.log(`  · ${p.nombre}: se quitó de ${grupos.join(", ")}`);
  }
}

/** Sube los documentos en tandas de 50 (o, en prueba, los guarda en un archivo) */
export async function enviar(ctx: Contexto, nombre: string) {
  const vistos = new Set<string>();
  for (const d of ctx.docs) {
    if (vistos.has(d._id)) throw new Error(`id repetido: ${d._id}`);
    vistos.add(d._id);
  }
  const cuenta: Record<string, number> = {};
  for (const d of ctx.docs) cuenta[d._type] = (cuenta[d._type] ?? 0) + 1;
  if (ctx.prueba) {
    const archivo = path.join(process.cwd(), `migracion-prueba-${nombre}.json`);
    fs.writeFileSync(archivo, JSON.stringify(ctx.docs, null, 1));
    console.log(`  prueba, no se subió nada:`, cuenta, `→ ${path.basename(archivo)}`);
    return;
  }
  for (let i = 0; i < ctx.docs.length; i += 50) {
    const tx = ctx.client.transaction();
    for (const d of ctx.docs.slice(i, i + 50)) tx.createOrReplace(d);
    await tx.commit({ visibility: "sync" });
  }
  console.log(`  subido:`, cuenta);
}
