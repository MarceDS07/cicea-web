/**
 * Migra a Sanity el contenido provisorio de apps/web/src/content, por módulo:
 *   cognicion-numerica   el grupo Cognición Numérica (scripts/migracion/cognicion-numerica.ts)
 *   cicea                el centro en general y las otras tres líneas (scripts/migracion/cicea.ts)
 *   integrantes          fotos, descripciones y CVUy del listado actual (scripts/migracion/integrantes.ts)
 *   indi                 el sitio del INDI (Evaluación del desarrollo), leído en vivo (scripts/migracion/indi.ts)
 *
 * Uso (desde la raíz, con sesión iniciada: `npx.cmd sanity login` en apps/studio):
 *   npm run migrar -w @cicea/studio                          los dos módulos
 *   npm run migrar -w @cicea/studio -- cognicion-numerica    solo uno
 *   npm run migrar:prueba -w @cicea/studio                   muestra qué haría, sin subir nada
 *
 * Se puede repetir: los documentos tienen ids fijos y se reemplazan (no se duplican), pero
 * PISA lo que se haya editado en el Studio para ese módulo.
 */
import { getCliClient } from "sanity/cli";
import type { Contexto } from "./migracion/comun";
import { enviar } from "./migracion/comun";
import { migrarCognicionNumerica } from "./migracion/cognicion-numerica";
import { migrarCicea } from "./migracion/cicea";
import { migrarIntegrantes } from "./migracion/integrantes";
import { migrarIndi } from "./migracion/indi";

// Cognición Numérica primero: CICEA consulta su equipo y sus publicaciones para no repetir.
// Integrantes al final: completa las fichas que crean los otros dos con el listado actual del centro.
const MODULOS: Record<string, (ctx: Contexto) => Promise<void>> = {
  "cognicion-numerica": migrarCognicionNumerica,
  cicea: migrarCicea,
  integrantes: migrarIntegrantes,
  // Después de cicea (necesita la línea) e integrantes (no toca el equipo actual que define ese listado)
  indi: migrarIndi,
};

async function main() {
  const args = process.argv.slice(2);
  const prueba = args.includes("--dry-run");
  const pedidos = args.filter((a) => !a.startsWith("--"));
  const desconocidos = pedidos.filter((m) => !(m in MODULOS));
  if (desconocidos.length) throw new Error(`Módulo desconocido: ${desconocidos.join(", ")}. Opciones: ${Object.keys(MODULOS).join(", ")}`);
  const client = getCliClient({ apiVersion: "2025-01-01" });

  for (const [nombre, migrar] of Object.entries(MODULOS)) {
    if (pedidos.length && !pedidos.includes(nombre)) continue;
    const ctx: Contexto = { client, prueba, docs: [] };
    await migrar(ctx);
    await enviar(ctx, nombre);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
