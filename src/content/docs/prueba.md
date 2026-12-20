---
title: 'Documento de prueba'
description: 'Ejemplo de cómo se ve un documento Markdown con la plantilla Astro + UnoCSS.'
date: 2026-12-20
author: 'Erik Tory'
---

## Introducción

Esta plantilla toma un archivo Markdown, lo renderiza con Astro y aplica estilos tipográficos mediante `prose` de UnoCSS. Puedes editar este archivo para probar títulos, párrafos, listas, enlaces, código y tablas. Para navegar entre documentos, usa el [índice](/docs/).

### Qué incluye

- Títulos de distintos niveles.
- Párrafos con énfasis y código en línea (`npm run build`).
- Listas con viñetas y numeradas.
- Bloques de código y citas.
- Tablas y enlaces internos.

## Ejemplo de código

```astro
---
import DocLayout from '../../components/docs/DocLayout.astro';
---

<DocLayout title="Mi documento">
  <Content />
</DocLayout>
```

> Los estilos de `prose` se aplican a los elementos del contenido, no al contenedor exterior.

## Tabla de ejemplo

| Concepto  | Valor                       |
| --------- | --------------------------- |
| Colección | `docs`                      |
| Layout    | `DocLayout.astro`           |
| Estilos   | UnoCSS + `presetTypography` |

## Siguientes pasos

1. Agrega un archivo `.md` en `src/content/docs/`.
2. Incluye `title` en el frontmatter.
3. Visita `/docs/` para ver el índice y la página generada.
