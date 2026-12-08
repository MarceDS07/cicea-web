# Sitio web de CICEA · piloto Cognición Numérica

Sitio estático hecho con [Astro](https://astro.build), TypeScript y Tailwind CSS, con el diseño basado en el
Manual de Identidad Visual de CICEA. Es el piloto para migrar el sitio de CICEA desde WordPress: empieza por el
grupo Cognición Numérica y está armado para sumar los otros tres grupos.

## Estructura

```
apps/web/              el sitio (páginas, vistas, contenido)
  src/config.ts        interruptores: header de CICEA y posición de la barra del grupo
  src/content/         contenido provisorio (publicaciones, difusión, proyectos…) hasta conectar Sanity
  src/content/cicea/   contenido importado del sitio actual de CICEA (dic. 2026)
apps/studio/           Sanity Studio: el panel para cargar y editar el contenido
  schemaTypes/         modelo de contenido (entradas, personas, proyectos, publicaciones…)
  scripts/migrar.ts    sube a Sanity todo el contenido provisorio de apps/web/src/content
packages/design-tokens colores, tipografías y espaciados compartidos por todos los grupos
packages/ui            componentes compartidos (header de CICEA, tarjetas, puntos, divisores)
```

## Comandos (desde esta carpeta)

```bash
npm install        # la primera vez
npm run dev        # servidor de desarrollo: los cambios se ven al guardar (también en la red local)
npm run build      # genera el sitio estático en apps/web/dist
npm run preview    # sirve la versión compilada
npm run check      # revisa los tipos de TypeScript
npm run studio     # Sanity Studio en http://localhost:3333
```

## Sanity

1. Copiar `apps/studio/.env.example` como `apps/studio/.env` y poner el ID del proyecto (sanity.io/manage).
2. Iniciar sesión una vez: `npx sanity login` (desde `apps/studio`).
3. Migrar el contenido: `npm run migrar:prueba -w @cicea/studio` muestra qué se va a subir sin subir nada;
   `npm run migrar -w @cicea/studio` lo sube. Se puede repetir sin duplicar, pero pisa lo editado en el Studio.

El Studio está publicado en **https://cicea.sanity.studio** (pide iniciar sesión). Para darle acceso a alguien:
sanity.io/manage → proyecto → Members → Invite, eligiendo su rol. Después de cambiar el Studio (esquemas,
estructura), volver a publicarlo con `npx sanity deploy` desde `apps/studio`.

## Publicación

Cada cambio que se sube a la rama `main` se compila y se publica solo en GitHub Pages
(`.github/workflows/deploy.yml`). La dirección y la ruta base las define GitHub Pages; con un dominio propio,
el sitio queda en la raíz sin cambiar nada del código.

### Publicar al editar en Sanity

El sitio toma el contenido de Sanity al compilarse, así que un cambio publicado en el Studio aparece en la web
cuando el sitio se vuelve a compilar. Un webhook de Sanity lo hace solo: al publicar, avisa a GitHub
(`repository_dispatch` de tipo `publicar`) y el workflow compila y publica (tarda 1–2 minutos).

1. **Token de GitHub** (github.com → Settings → Developer settings → Personal access tokens →
   Fine-grained tokens → Generate new token): acceso solo al repositorio `cicea-web`, permiso
   **Contents: Read and write**. Anotar la fecha de vencimiento: al vencer, el webhook deja de funcionar y hay
   que generar otro y cambiarlo en el webhook.
2. **Webhook** (sanity.io/manage → proyecto → API → Webhooks → Create webhook):
   - URL: `https://api.github.com/repos/MarceDS07/cicea-web/dispatches`
   - Dataset: `production` · Trigger on: Create, Update, Delete · Filter: vacío
   - Projection: `{"event_type": "publicar"}`
   - HTTP method: `POST` · API version: la más reciente
   - HTTP headers: `Authorization` = `Bearer <token>` y `Accept` = `application/vnd.github+json`
   - Drafts y versions: desactivados (solo lo publicado dispara la compilación)
3. Probar: publicar un cambio en el Studio y ver la ejecución en GitHub → Actions.
