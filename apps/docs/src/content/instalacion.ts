import type { DocPage } from "./page";

/**
 * Every command, path and message here is taken from `packages/cli/src`.
 * If the CLI changes, this page is the first thing to re-check.
 */
export const instalacionPage: DocPage = {
  title: "Instalación",
  lede: "Un comando de init escribe los tokens y la configuración; a partir de ahí traes componentes uno por uno. El código queda dentro de tu repositorio, no detrás de una dependencia.",
  sections: [
    {
      id: "requisitos",
      label: "Requisitos",
      blocks: [
        {
          kind: "prose",
          text: "Node 18 o superior, React 18 y Tailwind CSS en el proyecto anfitrión. Los componentes se distribuyen como código fuente TSX que usa clases de Tailwind respaldadas por los tokens de Tuya CA, así que sin Tailwind el código copiado se renderiza sin estilos.",
        },
        {
          kind: "callout",
          tone: "warning",
          title: "El alias @/* es obligatorio",
          text: "Los componentes importan sus dependencias internas como `@/lib/cn`. Tu tsconfig o jsconfig debe mapear `@/*` a `./src/*`, o el proyecto no compilará después de agregar el primer componente.",
        },
        {
          kind: "prose",
          text: "La interfaz usa IBM Plex Sans, y IBM Plex Mono para cadenas literales. Los tokens declaran las familias, pero servirlas es responsabilidad del proyecto anfitrión: el CLI no copia archivos de fuente, porque pesarían más que todo el código que copia. La vía más corta es instalar los paquetes de Fontsource e importar los pesos que uses.",
        },
        {
          kind: "code",
          label: "terminal",
          code: `npm install @fontsource/ibm-plex-sans @fontsource/ibm-plex-mono`,
        },
        {
          kind: "code",
          label: "src/main.tsx",
          code: `import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-mono/400.css";`,
        },
        {
          kind: "callout",
          tone: "info",
          title: "Sin las fuentes, la interfaz se ve pero no es la del sistema",
          text: "Las familias declaran un respaldo del sistema, así que nada se rompe si faltan. Lo que se pierde es la tipografía que sostiene la escala: los tamaños siguen siendo los correctos sobre una fuente que no es la elegida.",
        },
      ],
    },
    {
      id: "instalar-cli",
      label: "Instalar el CLI",
      blocks: [
        {
          kind: "prose",
          text: "Se instala una vez, globalmente. A partir de ahí `tuip` queda disponible en cualquier proyecto, sin volver a escribirlo cada vez.",
        },
        {
          kind: "code",
          label: "terminal",
          code: `npm install -g tuip`,
        },
        {
          kind: "callout",
          tone: "info",
          title: "Sin instalar, con npx",
          text: "`npx tuip <comando>` funciona sin instalación previa: npm resuelve el paquete al vuelo en cada ejecución. Es más lento por ejecución y no queda `tuip` en el PATH, así que conviene solo para probar una vez.",
        },
      ],
    },
    {
      id: "inicializar",
      label: "Inicializar",
      blocks: [
        {
          kind: "prose",
          text: "El comando de inicialización no hace preguntas: escribe la hoja de tokens, crea la configuración de Tailwind si no existe, y deja el archivo de configuración del proyecto.",
        },
        {
          kind: "code",
          label: "terminal",
          code: `$ tuip init

Created src/styles/tuip-tokens.css
Created tailwind.config.js

tuip initialized. Import the tokens stylesheet in your app entry point:
  import "./styles/tuip-tokens.css";

Make sure your tsconfig/jsconfig defines the "@/*" -> "./src/*" path alias,
used by components added via \`tuip add\`.`,
        },
        {
          kind: "callout",
          tone: "info",
          title: "Si ya tienes tailwind.config.js",
          text: "El CLI no lo modifica. Imprime en pantalla el bloque que debes fusionar dentro de tu theme.extend, y sigue adelante con el resto de la inicialización.",
        },
        {
          kind: "prose",
          text: "Volver a ejecutarlo sobre un proyecto ya inicializado no hace nada: detecta el archivo de configuración y sale sin tocar nada. Para rehacer la inicialización desde cero hay que borrar ese archivo primero.",
        },
      ],
    },
    {
      id: "configuracion",
      label: "tuip.json",
      blocks: [
        {
          kind: "prose",
          text: "El archivo de configuración vive en la raíz del proyecto y define dónde escribe el CLI. Se genera con estos valores por defecto y se puede editar a mano.",
        },
        {
          kind: "code",
          label: "tuip.json",
          code: `{
  "componentsRoot": "src",
  "tailwindConfigPath": "tailwind.config.js",
  "tokensCssPath": "src/styles/tuip-tokens.css"
}`,
        },
        {
          kind: "table",
          columns: [
            { key: "field", header: "Campo", mono: true, width: 1.2 },
            { key: "value", header: "Por defecto", mono: true, width: 1.4 },
            { key: "effect", header: "Efecto", width: 2.4 },
          ],
          rows: [
            {
              field: "componentsRoot",
              value: '"src"',
              effect:
                "Raíz sobre la que se resuelven las rutas destino de cada componente. Con el valor por defecto, Button queda en src/components/ui/button.tsx.",
            },
            {
              field: "tailwindConfigPath",
              value: '"tailwind.config.js"',
              effect: "Dónde escribe el CLI la configuración de Tailwind cuando no encuentra una.",
            },
            {
              field: "tokensCssPath",
              value: '"src/styles/tuip-tokens.css"',
              effect:
                "Dónde escribe la hoja de variables CSS de los tokens. Es el archivo que hay que importar en el punto de entrada de la app.",
            },
          ],
        },
      ],
    },
    {
      id: "primer-componente",
      label: "Primer componente",
      blocks: [
        {
          kind: "prose",
          text: "Agregar un componente copia su archivo y los de sus dependencias internas, y recuerda qué paquetes de npm espera encontrar instalados.",
        },
        {
          kind: "code",
          label: "terminal",
          code: `$ tuip add button

Added lib/cn.ts
Added components/ui/button.tsx

Make sure these npm dependencies are installed: react`,
        },
        {
          kind: "prose",
          text: "A partir de aquí el archivo es tuyo. Puedes editarlo, renombrar sus props o meterle reglas de negocio: el CLI no vuelve a tocarlo salvo que se lo pidas explícitamente y confirmes la sobrescritura.",
        },
      ],
    },
  ],
};
