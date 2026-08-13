import type { DocPage } from "./page";

export const estructuraPage: DocPage = {
  title: "Anatomía de un proyecto",
  lede: "Dónde queda cada cosa después de instalar, y qué archivos puedes tocar sin que una actualización te los pise.",
  sections: [
    {
      id: "arbol",
      label: "Árbol de carpetas",
      blocks: [
        {
          kind: "prose",
          text: "Con la configuración por defecto, después de inicializar y agregar los cuatro componentes del catálogo el proyecto queda así. Las rutas dependen de componentsRoot: cambiarlo mueve todo el subárbol de componentes.",
        },
        {
          kind: "code",
          label: "proyecto",
          code: `mi-app/
├── tuip.json                   ← configuración del CLI
├── tailwind.config.js             ← creado por init si no existía
└── src/
    ├── styles/
    │   └── tuip-tokens.css     ← gestionado: lo regenera init
    ├── lib/
    │   └── cn.ts                  ← dependencia interna compartida
    └── components/
        └── ui/
            ├── button.tsx         ← tuyo
            ├── input.tsx          ← tuyo
            ├── card.tsx           ← tuyo
            └── badge.tsx          ← tuyo`,
        },
      ],
    },
    {
      id: "propiedad",
      label: "Qué es tuyo y qué no",
      blocks: [
        {
          kind: "split",
          items: [
            {
              title: "Tú controlas",
              tone: "info",
              text: "Todo lo que hay bajo components/ui y lib. El markup, los handlers, las clases extra y cualquier regla de negocio que metas dentro del componente. El CLI no vuelve a escribir esos archivos sin preguntar.",
            },
            {
              title: "El sistema controla",
              tone: "danger",
              text: "La hoja de tokens. Se regenera al ejecutar init y no debe editarse a mano: los valores vienen del paquete de tokens, que es donde se cambian.",
            },
          ],
        },
        {
          kind: "prose",
          text: "La frontera es deliberada. Lo que cambia con el producto —cómo se comporta un botón en tu app— vive en tu repositorio y evoluciona contigo. Lo que debe permanecer igual en todas las aplicaciones —el color de marca, la escala tipográfica, el ritmo del espaciado— vive en los tokens y se actualiza desde un solo lugar.",
        },
      ],
    },
    {
      id: "actualizaciones",
      label: "Actualizar",
      blocks: [
        {
          kind: "prose",
          text: "Volver a ejecutar add sobre un componente ya instalado pregunta antes de sobrescribir cada archivo, y por defecto responde que no. Es la manera de traer una corrección aguas arriba a un componente que no has modificado.",
        },
        {
          kind: "callout",
          tone: "warning",
          title: "No hay diff entre tu copia y la del catálogo",
          text: "El CLI todavía no puede mostrarte qué cambió aguas arriba antes de sobrescribir. Si modificaste un componente, compáralo con el código de la pestaña Código de su página antes de aceptar la sobrescritura.",
        },
      ],
    },
  ],
};
