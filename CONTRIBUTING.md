# Contribuir

## Cambios a `@tuya-ui/components`

Cualquier PR que modifique `packages/components` (la fuente de `@tuya-ui/components`) debe incluir un changeset:

```bash
pnpm changeset
```

Esto abre un prompt interactivo: elegí `@tuya-ui/components`, el tipo de bump semántico que corresponde al cambio, y una descripción orientada al consumidor. Esa descripción es la que termina en el changelog publicado, así que redactala pensando en quien actualiza la librería, no en quien revisa el PR.

Reglas de versionado (ver `openspec/specs/component-library-publishing/spec.md`):

- **`patch`**: corrección que no cambia ninguna prop pública.
- **`minor`**: componente o prop nueva, sin romper lo existente.
- **`major`**: cambio que rompe la API pública de un componente existente (prop renombrada o quitada, comportamiento incompatible). Un `major` requiere además una guía de migración en la descripción del changeset.

Un PR que solo toca `apps/docs`, tooling, o documentación no necesita changeset.

## Release

El pipeline de release corre el build y la verificación estándar del proyecto antes de publicar `@tuya-ui/components`; ver `openspec/changes/adopt-published-component-library/design.md` para el detalle del proceso.
