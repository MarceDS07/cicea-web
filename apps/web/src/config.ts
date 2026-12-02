/**
 * Interruptores del sitio. Cambiar un valor y volver a compilar (`npm run build`).
 */
export const features = {
  /**
   * Header global de CICEA: logo de CICEA al centro, los cuatro grupos a los costados
   * y la burbuja que marca el grupo actual y se funde con el hero.
   *
   * Reactivado el 01/12/2026. Para desactivarlo: `false` (el código queda en packages/ui/src/CiceaHeader.astro).
   */
  ciceaHeader: true,

  /**
   * Dónde va la barra del grupo (nombre, secciones, idioma) en las portadas con hero completo:
   *   "top"    arriba del hero (queda fija desde el principio);
   *   "bottom" al pie del hero (sube y queda fija al hacer scroll).
   * En las secciones internas el hero está colapsado y la barra siempre va arriba.
   * Con el header de CICEA encendido, la burbuja se funde con la barra (mismo color del grupo).
   */
  groupBarPosition: "top" as "top" | "bottom",
} as const;
