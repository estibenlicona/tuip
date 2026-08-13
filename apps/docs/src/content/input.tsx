import { Input } from "@tuya-ui/components";
import type { ComponentContent } from "./types";

export const inputContent: ComponentContent = {
  usage: {
    whenToUse: [
      "Para capturar texto libre y corto en una sola línea: nombre, correo, identificador.",
      "Cuando el valor no se puede elegir de un conjunto conocido de opciones.",
    ],
    whenNotToUse: [
      "Para texto largo de varias líneas: eso necesita un área de texto, que permite ver y editar todo el contenido.",
      "Cuando hay un conjunto acotado de valores válidos: un select o un grupo de radios evita errores de tipeo.",
    ],
    pairs: [
      {
        do: "Pasar siempre `label` con el nombre del campo.",
        dont: "Usar solo `placeholder` como si fuera la etiqueta.",
        why: "El placeholder desaparece al escribir, así que deja de haber referencia de qué se estaba llenando; además muchos lectores de pantalla no lo anuncian como nombre del campo.",
      },
      {
        do: "Mensajes de error que dicen cómo corregir: “El correo debe incluir un @”.",
        dont: "Mensajes que solo declaran el fallo: “Valor inválido”.",
        why: "El mensaje de error es el único lugar donde se explica qué se espera; sin esa información, corregir es prueba y error.",
      },
    ],
  },

  anatomy: {
    renderParts: () => (
      <div className="w-64">
        <Input label="Correo corporativo" placeholder="nombre@tuya.com.co" />
      </div>
    ),
    partsCaption: "label · campo · mensaje — apilados con gap-1, el campo con px-3 py-2",
    partsDescription:
      "Las tres partes se apilan en una columna con una separación única, de modo que la etiqueta se lee como perteneciente al campo y no como texto anterior. El mensaje de error ocupa el lugar del texto de ayuda: no se suman, se reemplazan.",
    parts: [
      {
        name: "Separación entre partes",
        measure: "gap-1",
        note: "Une etiqueta, campo y mensaje en un solo bloque visual.",
      },
      {
        name: "Padding del campo",
        measure: "px-3 py-2",
        note: "Fija el alto del control, que crece con el tamaño de texto en vez de recortarlo.",
      },
      {
        name: "Borde",
        measure: "border-neutral-default",
        note: "Pasa a border-danger-default cuando `error` tiene contenido.",
      },
      {
        name: "Radio",
        measure: "rounded-control",
        note: "El mismo que usa Button, para que campo y acción se lean como un sistema.",
      },
      {
        name: "Anillo de foco",
        measure: "ring-2 ring-border-brand-focus",
        note: "Cambia a ring-border-danger-default en estado de error, de modo que el foco no contradice la validez.",
      },
    ],
    renderState: (state) => (
      <div className="w-56">
        <Input
          label="Correo"
          defaultValue="ana@tuya.com.co"
          className={state.className}
          disabled={state.disabled}
          error={state.name === "Error" ? "El correo debe incluir un @" : undefined}
        />
      </div>
    ),
    states: [
      { name: "Reposo" },
      { name: "Foco", className: "ring-2 ring-border-brand-focus" },
      { name: "Error" },
      { name: "Deshabilitado", disabled: true },
    ],
    statesCaption:
      "El anillo de foco se muestra forzado; en uso real aparece solo con foco por teclado",
  },

  accessibility: [
    {
      aspect: "Elemento",
      value: "<input>",
      explanation:
        "Campo nativo: hereda del sistema toda la edición de texto, el autocompletado y el manejo del IME.",
    },
    {
      aspect: "Etiqueta ↔ campo",
      value: "htmlFor / id",
      explanation:
        "Se asocian mediante un id generado con `useId`, así que hacer clic en la etiqueta enfoca el campo y el lector de pantalla lo anuncia con su nombre.",
    },
    {
      aspect: "Validez",
      value: "aria-invalid",
      explanation: "Se activa en cuanto `error` tiene contenido, sin que haya que pasarlo aparte.",
    },
    {
      aspect: "Mensaje de error",
      value: "aria-describedby",
      explanation:
        "Apunta al id del mensaje, de modo que se anuncia junto al campo en vez de quedar como texto suelto en la página.",
    },
    {
      aspect: "Teclado",
      value: "Tab",
      explanation: "Lleva el foco al campo con indicador visible; la edición es la nativa del sistema.",
    },
    {
      aspect: "Deshabilitado",
      value: "disabled",
      explanation:
        "Atributo nativo: el campo sale del orden de tabulación y se anuncia como no disponible.",
    },
  ],
};
