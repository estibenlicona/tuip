import { Icon, Input, SegmentedControl, TableToolbar } from "@tuya-ui/components";
import type { ComponentContent } from "./types";

const densityOptions = [
  { value: "comfortable", label: "Cómoda", icon: <Icon name="density-comfortable" size={16} /> },
  { value: "compact", label: "Compacta", icon: <Icon name="density-compact" size={16} /> },
];

export const tableToolbarContent: ComponentContent = {
  usage: {
    whenToUse: [
      "Para alojar búsqueda, filtros y controles de densidad inmediatamente arriba de una Table.",
      "Cuando el contenido varía por pantalla: TableToolbar no impone qué controles lleva, solo el layout que los alinea.",
    ],
    whenNotToUse: [
      "Como contenedor genérico de página: es específicamente el layout de una barra de herramientas de tabla, no un reemplazo de Card.",
    ],
    pairs: [
      {
        do: "Empujar los controles de la derecha (como el toggle de densidad) con `className=\"ml-auto flex items-center gap-2\"` en su envoltorio.",
        dont: "Esperar una prop `trailing` o `end` en TableToolbar.",
        why: "TableToolbar es un contenedor flex simple — el margen automático de Tailwind ya resuelve el mismo resultado sin que el componente necesite conocer sus hijos.",
      },
    ],
  },

  anatomy: {
    renderParts: () => (
      <TableToolbar className="w-full max-w-2xl">
        <Input placeholder="Buscar capacidad…" className="min-w-[200px]" />
        <div className="ml-auto flex items-center gap-2">
          <span className="text-body-sm text-neutral-subtle">Densidad</span>
          <SegmentedControl
            label="Densidad"
            options={densityOptions}
            value="comfortable"
            onValueChange={() => {}}
          />
        </div>
      </TableToolbar>
    ),
    partsCaption: "búsqueda a la izquierda · densidad empujada a la derecha con margen automático",
    partsDescription:
      "TableToolbar solo aporta la fila con espaciado, borde y radio consistentes — la búsqueda es un Input sin modificar, y el toggle de densidad es un SegmentedControl como cualquier otro; ninguno de los dos sabe que está dentro de un TableToolbar.",
    parts: [
      {
        name: "Contenedor",
        measure: "rounded-surface border + px-4 py-3",
        note: "Mismo radio y borde que Table, pero como tarjeta separada — ver la nota de integración en Uso.",
      },
      {
        name: "Separación de Table",
        measure: "mb-3",
        note: "TableToolbar se posiciona arriba de Table con espaciado normal, no con un borde fundido entre ambas.",
      },
    ],
    renderState: () => (
      <TableToolbar className="w-full max-w-2xl">
        <Input placeholder="Buscar capacidad…" className="min-w-[200px]" />
      </TableToolbar>
    ),
    states: [{ name: "Reposo", note: "TableToolbar no tiene estados propios — no es un control." }],
    statesCaption: "TableToolbar es puro layout, sin estado de interacción propio",
  },

  accessibility: [
    {
      aspect: "Elemento",
      value: "<div>",
      explanation:
        "Sin rol implícito propio, para no interferir con la semántica de los controles que contiene — cada control conserva la suya.",
    },
    {
      aspect: "Orden de foco",
      value: "orden del DOM",
      explanation:
        "TableToolbar no reordena visualmente el foco: el orden de tabulación sigue el orden en que se componen los controles hijos.",
    },
  ],
};
