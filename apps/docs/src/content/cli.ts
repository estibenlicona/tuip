import type { DocPage } from "./page";

/**
 * Mirrors `packages/cli/src/index.ts` and its command modules. The CLI defines
 * no global flags today, so this page has no flags table — adding one that
 * describes flags the binary does not accept would be worse than its absence.
 */
export const cliPage: DocPage = {
  title: "CLI tuip",
  lede: "Tres comandos. El CLI copia el código fuente del componente dentro de tu proyecto y resuelve sus dependencias internas; no instala una dependencia ni deja un enlace a este repositorio. Los ejemplos asumen `tuip` instalado globalmente; sin instalar, cada uno funciona igual con `npx tuip <comando>`.",
  sections: [
    {
      id: "init",
      label: "tuip init",
      blocks: [
        {
          kind: "prose",
          text: "Prepara el proyecto: escribe la hoja de tokens, crea la configuración de Tailwind si falta, y deja tuip.json con las rutas que usarán los demás comandos. No es interactivo.",
        },
        {
          kind: "code",
          label: "terminal",
          code: `$ tuip init

Created src/styles/tuip-tokens.css
Created tailwind.config.js

tuip initialized. Import the tokens stylesheet in your app entry point:
  import "./styles/tuip-tokens.css";`,
        },
        {
          kind: "prose",
          text: "Si ya existe tuip.json, el comando avisa y sale sin escribir nada. Si ya existe una configuración de Tailwind, no la modifica: imprime el bloque a fusionar y continúa.",
        },
      ],
    },
    {
      id: "list",
      label: "tuip list",
      blocks: [
        {
          kind: "prose",
          text: "Lista los componentes del catálogo con su categoría y su descripción. Las entradas internas de utilidad no aparecen: se instalan solas cuando algún componente las necesita.",
        },
        {
          kind: "code",
          label: "terminal",
          code: `$ tuip list

Available Tuya UI components:

  button       [actions]  Primary and secondary action button.
  input        [forms]  Labeled text input with error state.
  card         [layout]  Composable container with header, body and footer.
  badge        [feedback]  Status label with color variants.

Add one with: tuip add <component>`,
        },
      ],
    },
    {
      id: "add",
      label: "tuip add",
      blocks: [
        {
          kind: "prose",
          text: "Copia uno o varios componentes y sus dependencias internas dentro de componentsRoot. Acepta varios nombres en una sola invocación y resuelve las dependencias compartidas una sola vez.",
        },
        {
          kind: "code",
          label: "terminal",
          code: `$ tuip add button input

Added lib/cn.ts
Added components/ui/button.tsx
Added components/ui/input.tsx

Make sure these npm dependencies are installed: react`,
        },
        {
          kind: "callout",
          tone: "warning",
          title: "Sobrescribir se pregunta, archivo por archivo",
          text: "Si el archivo destino ya existe, el CLI pregunta si quieres sobrescribirlo y por defecto responde que no. Es la única pregunta interactiva del CLI, y es la que protege los cambios que hayas hecho sobre el código copiado.",
        },
        {
          kind: "prose",
          text: "Un nombre que no esté en el catálogo aborta el comando entero antes de escribir nada, con el listado de nombres desconocidos y una salida distinta de cero.",
        },
      ],
    },
    {
      id: "banderas",
      label: "Banderas",
      blocks: [
        {
          kind: "callout",
          tone: "info",
          title: "El CLI no define banderas globales",
          text: "Los tres comandos operan sobre el directorio de trabajo actual y no aceptan opciones. Si necesitas ejecutarlos sobre otra carpeta, invoca el CLI desde ella.",
        },
      ],
    },
  ],
};
