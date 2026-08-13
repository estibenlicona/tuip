import { Select } from "@tuya-ui/components";
import type { ComponentContent } from "./types";

const SAMPLE_OPTIONS = [
  { value: "backend-platform", label: "Backend Platform" },
  { value: "fraude-tarjetas", label: "Fraude Tarjetas" },
  { value: "canales-digitales", label: "Canales Digitales" },
  { value: "core-bancario", label: "Core Bancario" },
  { value: "experiencia-cliente", label: "Experiencia Cliente" },
  { value: "seguridad", label: "Seguridad" },
  { value: "datos-analitica", label: "Datos y Analítica" },
];

export const selectContent: ComponentContent = {
  usage: {
    whenToUse: [
      "Para elegir una opción entre 7 y 20, cuando todas caben en un desplegable sin necesitar búsqueda.",
      "Cuando el valor elegido tiene que quedar visible de forma compacta una vez cerrado el desplegable.",
    ],
    whenNotToUse: [
      "Con 6 opciones o menos: usa un grupo de radios. Se ven todas sin abrir nada, que es más rápido que un clic adicional.",
      "Con más de 20 opciones: usa Combobox. Recorrer una lista larga sin poder filtrar es más lento que escribir dos letras.",
    ],
    pairs: [
      {
        do: "Mostrar el estado de carga dentro del desplegable mientras las opciones llegan del backend.",
        dont: "Dejar el desplegable vacío o deshabilitado sin explicación mientras carga.",
        why: "Un desplegable vacío no distingue \"no hay opciones\" de \"todavía no cargaron\"; el usuario no sabe si esperar o si el campo está roto.",
      },
      {
        do: "Usar el mismo ancho de campo que el resto del formulario, salvo que el dato lo justifique.",
        dont: "Angostar el Select al ancho del texto de la opción más corta.",
        why: "El ancho del campo es una señal del tipo de dato; achicarlo por estética rompe esa lectura para quien recorre el formulario.",
      },
    ],
  },

  anatomy: {
    renderParts: () => (
      <Select label="Célula" placeholder="Seleccionar…" options={SAMPLE_OPTIONS} className="w-64" />
    ),
    partsCaption: "trigger cerrado con label asociada y flecha de estado",
    partsDescription:
      "El trigger es un campo más: misma altura y radio que Input, con la flecha como única señal de que abre un desplegable en vez de aceptar texto. El desplegable se posiciona con Radix Popper, así que se abre para el lado con espacio disponible.",
    parts: [
      {
        name: "Altura del trigger",
        measure: "size.control.md (por defecto)",
        note: "La misma escala de Button e Input: sm dentro de tablas, md en formularios, lg para la acción principal de la pantalla.",
      },
      {
        name: "Radio",
        measure: "radius.control",
        note: "Es un control, no una superficie: mismo radio que Input y Button.",
      },
      {
        name: "Separación interna del desplegable",
        measure: "space.hug entre opciones, space.inset como relleno del contenedor",
        note: "Las opciones se tocan entre sí porque son una sola lista continua; el contenedor respira con el relleno mayor.",
      },
      {
        name: "Anillo de foco",
        measure: "focusRing",
        note: "El mismo token que todo control del sistema — no lo resuelve Select por su cuenta.",
      },
    ],
    renderState: (state) => (
      <Select
        label="Célula"
        placeholder="Seleccionar…"
        options={SAMPLE_OPTIONS}
        className={state.className}
        disabled={state.disabled}
      />
    ),
    states: [
      { name: "Reposo" },
      {
        name: "Hover",
        className: "ring-1 ring-border-neutral-bold",
        note: "Aproximado: el hover real depende del navegador sobre el trigger nativo; esta ilustración fuerza un borde equivalente.",
      },
      { name: "Foco", className: "ring-focus ring-border-brand-focus" },
      { name: "Deshabilitado", disabled: true },
    ],
    statesCaption: "Reposo, hover, foco y deshabilitado — el desplegable abierto se documenta aparte, en Uso",
  },

  accessibility: [
    {
      aspect: "Rol del trigger",
      value: 'role="combobox" aria-expanded aria-controls',
      explanation:
        "Radix Select marca el trigger como combobox del patrón WAI-ARIA de listbox, y anuncia si el desplegable está abierto y a qué lista controla.",
    },
    {
      aspect: "Rol del desplegable",
      value: 'role="listbox"',
      explanation: "El contenedor de opciones se anuncia como lista de selección, no como menú de acciones.",
    },
    {
      aspect: "Rol de cada opción",
      value: 'role="option" aria-selected',
      explanation: "Cada opción anuncia si es la actualmente elegida, sin depender del resaltado visual.",
    },
    {
      aspect: "Teclado",
      value: "↓/↑ recorre, Enter confirma, Escape cierra",
      explanation:
        "El foco nunca sale del trigger: se opera todo el ciclo sin que el mouse sea necesario, y Escape devuelve el foco al trigger en vez de perderlo en la página.",
    },
    {
      aspect: "Estado de carga",
      value: 'texto "Cargando…" dentro del listbox',
      explanation:
        "Se anuncia como parte del contenido del listbox, así que un lector de pantalla lo lee igual que leería una opción — no es un estado silencioso.",
    },
  ],
};
