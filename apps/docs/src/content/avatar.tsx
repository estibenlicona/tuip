import { Avatar, AvatarGroup } from "@tuya-ui/components";
import type { ComponentContent } from "./types";

export const avatarContent: ComponentContent = {
  usage: {
    whenToUse: [
      "Para representar a una persona por sus iniciales, en una lista, una tabla o un encabezado.",
      "Para mostrar quiénes son los miembros de un grupo sin ocupar el espacio de listarlos a todos — usa AvatarGroup.",
    ],
    whenNotToUse: [
      "Como botón: Avatar no es interactivo por sí solo. Si necesitás que abra un menú o navegue a un perfil, envolvelo en un control que sí lo sea.",
      "Con una foto de perfil real todavía no soportada: esta versión solo cubre iniciales sobre un color fijo.",
    ],
    pairs: [
      {
        do: "Calcular las iniciales a partir del nombre completo antes de pasarlas como children.",
        dont: "Pasar el nombre completo como contenido de Avatar.",
        why: "Avatar no trunca ni deriva iniciales por su cuenta — muestra exactamente lo que recibe, así que un nombre completo desborda el círculo.",
      },
      {
        do: "Pasar `label` con el nombre completo cuando las iniciales por sí solas no bastan para identificar a la persona.",
        dont: "Confiar en que las iniciales visibles sean suficientes para tecnologías de asistencia.",
        why: "Dos personas distintas pueden compartir iniciales; el nombre completo en `label` es lo que realmente identifica a alguien.",
      },
    ],
  },

  anatomy: {
    renderParts: () => (
      <div className="flex items-center gap-4">
        <Avatar size="small">MG</Avatar>
        <Avatar size="medium">JP</Avatar>
        <Avatar size="large">LR</Avatar>
        <AvatarGroup max={3}>
          <Avatar label="María González">MG</Avatar>
          <Avatar label="Julián Pérez">JP</Avatar>
          <Avatar label="Laura Ruiz">LR</Avatar>
          <Avatar label="Carlos Mora">CM</Avatar>
          <Avatar label="Sofía Vargas">SV</Avatar>
        </AvatarGroup>
      </div>
    ),
    partsCaption: "small · medium · large — y un grupo apilado con overflow",
    partsDescription:
      "Avatar es una sola pieza: un círculo con iniciales. AvatarGroup no fusiona varios Avatar en un componente nuevo — los recibe como children y les agrega la superposición y el borde de separación por fuera, así que sigue siendo el mismo Avatar por dentro.",
    parts: [
      {
        name: "Tamaños",
        measure: "24px · 32px · 40px (h-6 · h-8 · h-10)",
        note: "Los tres comparten el mismo tratamiento tipográfico — solo cambia el diámetro del círculo.",
      },
      {
        name: "Fondo",
        measure: "bg-neutral-bold",
        note: "Fijo para todos: ningún Avatar deriva su color del nombre que muestra.",
      },
      {
        name: "Separación en grupo",
        measure: "bg-neutral-default p-0.5 + -ml-2.5",
        note: "El espacio entre avatares superpuestos es en realidad un anillo del color de fondo de la página, no un borde — así se adapta automáticamente si la página cambia de fondo.",
      },
    ],
    renderState: (state) => (
      <Avatar size="medium" className={state.className}>
        {state.name === "Con overflow" ? "+6" : "MG"}
      </Avatar>
    ),
    states: [
      { name: "Individual" },
      { name: "Con overflow", note: "Lo genera AvatarGroup automáticamente al superar `max` — no se construye a mano." },
    ],
    statesCaption: "Avatar no tiene estados de interacción — lo único que varía es el tamaño y, dentro de un grupo, si es el indicador de overflow",
  },

  accessibility: [
    {
      aspect: "Nombre accesible",
      value: "label (opcional)",
      explanation:
        "Cuando se pasa, las iniciales visibles se ocultan a tecnologías de asistencia y el nombre completo se anuncia en su lugar — evita que un lector de pantalla deletree \"M G\" en vez de decir el nombre.",
    },
    {
      aspect: "Indicador de overflow",
      value: "label automático",
      explanation:
        "El Avatar de \"+N\" que genera AvatarGroup ya lleva un label (\"N más\"), así que el conteo restante no se pierde para quien no ve el texto \"+N\".",
    },
    {
      aspect: "Interacción",
      value: "no participa",
      explanation:
        "Avatar no es un control: no recibe foco ni responde a teclado. Si necesita ser accionable, se envuelve en un elemento interactivo real.",
    },
  ],
};
