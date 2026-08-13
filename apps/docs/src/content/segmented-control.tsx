import { Icon, SegmentedControl } from "@tuya-ui/components";
import type { ComponentContent } from "./types";

const densityOptions = [
  { value: "comfortable", label: "Cómoda", icon: <Icon name="density-comfortable" size={16} /> },
  { value: "compact", label: "Compacta", icon: <Icon name="density-compact" size={16} /> },
];

export const segmentedControlContent: ComponentContent = {
  usage: {
    whenToUse: [
      "Para elegir entre dos o tres opciones excluyentes cuyo efecto se ve de inmediato, como la densidad de una Table.",
      "Cuando todas las opciones caben visibles a la vez — SegmentedControl no colapsa ni pagina sus opciones.",
    ],
    whenNotToUse: [
      "Para más de un puñado de opciones: a partir de ahí, un grupo de radios o un Select comunican mejor la lista completa.",
      "Para un ajuste que necesita un paso de guardado: eso vuelve a la distinción ya conocida entre Switch y Checkbox — SegmentedControl se comporta como Switch, aplica al instante.",
    ],
    pairs: [
      {
        do: "Usarlo controlado, con `value` en el estado del consumidor.",
        dont: "Tratarlo como un grupo de botones independientes sin estado compartido.",
        why: "Exactamente una opción está seleccionada en todo momento — sin un `value` externo no hay forma de garantizar eso.",
      },
    ],
  },

  anatomy: {
    renderParts: () => (
      <SegmentedControl
        label="Densidad"
        options={densityOptions}
        value="comfortable"
        onValueChange={() => {}}
      />
    ),
    partsCaption: "opciones contiguas, una seleccionada",
    partsDescription:
      "Cada opción es un `<input type=\"radio\">` nativo oculto detrás de su segmento visible — el navegador mueve el foco y aplica la exclusión mutua entre opciones, igual que ya hace RadioGroup con sus círculos.",
    parts: [
      {
        name: "Segmento seleccionado",
        measure: "bg-neutral-bold + text-neutral-inverse",
        note: "Mismo tratamiento visual que la página actual de Pagination — un fondo sólido para el estado activo en toda esta familia de controles.",
      },
      {
        name: "Separador entre segmentos",
        measure: "border-l",
        note: "Solo entre opciones, nunca en el primer segmento.",
      },
      {
        name: "Opción con icono",
        measure: "icon reemplaza al texto",
        note: "Cuando una opción trae `icon`, se renderiza en vez de `label`; `label` pasa a ser el nombre accesible del input en vez de texto visible — como en las opciones de densidad de este mismo ejemplo.",
      },
    ],
    renderState: (state) => (
      <SegmentedControl
        label="Densidad"
        options={densityOptions}
        value={state.name === "Compacta seleccionada" ? "compact" : "comfortable"}
        onValueChange={() => {}}
      />
    ),
    states: [{ name: "Cómoda seleccionada" }, { name: "Compacta seleccionada" }],
    statesCaption: "Exactamente una opción marcada en todo momento — nunca ninguna, nunca ambas",
  },

  accessibility: [
    {
      aspect: "Elemento base",
      value: '<input type="radio">',
      explanation:
        "Semántica, foco y navegación con flechas los resuelve el navegador para un grupo de radios que comparten `name` — nada de esto está reimplementado a mano.",
    },
    {
      aspect: "Teclado",
      value: "Flechas mueven selección",
      explanation:
        "El mismo comportamiento nativo que RadioGroup: las flechas mueven el foco y la selección juntos dentro del grupo, sin depender de Tab entre cada opción.",
    },
    {
      aspect: "Etiqueta del grupo",
      value: "<legend> (visualmente oculta)",
      explanation:
        "Cuando se pasa `label`, queda disponible para tecnologías de asistencia aunque el diseño no muestre un título visible sobre el control.",
    },
    {
      aspect: "Opción representada solo por icono",
      value: "aria-label en el <input>",
      explanation:
        "El texto de `label` no desaparece: pasa de texto visible a nombre accesible del input, para que un lector de pantalla siga anunciando qué representa la opción aunque en pantalla solo se vea el icono.",
    },
  ],
};
