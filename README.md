# Sitio web de CICEA · piloto Cognición Numérica

Sitio estático hecho con [Astro](https://astro.build), TypeScript y Tailwind CSS, con el diseño basado en el
Manual de Identidad Visual de CICEA. Es el piloto para migrar el sitio de CICEA desde WordPress: empieza por el
grupo Cognición Numérica y está armado para sumar los otros tres grupos.

## Estructura

```
apps/web/              el sitio (páginas, vistas, contenido)
  src/config.ts        interruptores: header de CICEA y posición de la barra del grupo
  src/content/         contenido provisorio (publicaciones, difusión, proyectos…) hasta conectar Sanity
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
```

## Publicación

Cada cambio que se sube a la rama `main` se compila y se publica solo en GitHub Pages
(`.github/workflows/deploy.yml`). La dirección y la ruta base las define GitHub Pages; con un dominio propio,
el sitio queda en la raíz sin cambiar nada del código.
