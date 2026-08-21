/**
 * Colores de acento: sirven para distinguir los pasos de una escala ordinal
 * —el nivel de dominio de alguien, la criticidad de un sistema, la madurez de
 * un proceso— y no significan nada más. Un paso `teal` no está sano ni en
 * riesgo: simplemente es el tercero.
 *
 * Viven aparte de la paleta semántica a propósito, igual que los colores de
 * identidad. Las siete familias de `semantic-colors.ts` responden a "qué es
 * esto"; las de `identity-colors.ts` a "quién es"; éstas responden a "cuánto".
 * Mezclarlas dejaría que un estado pidiera "purple" y que un nivel pidiera
 * "success", dos cosas que no queremos. `accent.*` NO reemplaza a `success`,
 * `warning`, `danger` ni `info`, y donde el color sí signifique estado hay que
 * usar aquéllos.
 *
 * Los cuatro matices se eligieron como una sola progresión, no como cuatro
 * familias sueltas: comparten tratamiento justamente para que la distancia
 * entre el primero y el segundo se lea igual que la del tercero al cuarto. Por
 * eso `slate` no es un alias de la familia `neutral` ni `blue` uno de `info`,
 * aunque se les parezcan: prestarlos ataría la paridad de esta escala a
 * decisiones que se toman por otros motivos.
 *
 * **Un solo paso por matiz.** La definición documenta tres —`ink 600` para
 * texto, `fill 400` para gráficos, `surface 50` para fondos— y acá entra uno,
 * porque uno es el que algo usa: la pieza que consume esta escala no tiene
 * fondo teñido ni texto teñido. Publicar los otros dos "porque la tabla los
 * lista" dejaría tres cuartas partes de una paleta que nadie ejercita, sin
 * nadie que note si su valor deja de servir. Los valores descartados quedan
 * registrados en el proposal del change por si aparece el patrón que los pida.
 *
 * El nombre conserva el rol del paso (`--color-accent-blue-fill`, no
 * `--color-accent-blue`): es la convención del sistema —el nombre dice para
 * qué sirve— y evita que agregar `ink` mañana obligue a renombrar lo que ya
 * está distribuido.
 *
 * **Independiente del tema.** No hay una asignación por tema como en la capa
 * semántica ni una derivación como en identidad: hay un valor. Es posible
 * porque el paso supera el mínimo de 3:1 de un componente de interfaz contra
 * las cuatro superficies del sistema sobre las que la pieza puede caer:
 *
 *                    fila      lienzo   fila sel.  fila oscura
 *     accent.slate   3.38:1    3.24:1    3.08:1     5.29:1
 *     accent.blue    4.35:1    4.17:1    3.96:1     4.11:1
 *     accent.teal    3.46:1    3.32:1    3.15:1     5.17:1
 *     accent.purple  4.38:1    4.20:1    3.99:1     4.08:1
 *
 * `slate` sobre la fila seleccionada es el más ajustado, con 0.08 de margen.
 * `verify-tokens.ts` mide esa combinación explícitamente, así que un cambio
 * futuro del matiz o de la superficie de selección falla el build en vez de
 * degradarse en silencio.
 */

/** Los pasos de un matiz, nombrados por lo que hacen. Hoy hay uno. */
export interface AccentStops {
  /** Relleno de gráficos y segmentos. Nunca texto: para eso está la capa semántica. */
  fill: string;
}

/**
 * El orden es el de la escala, no alfabético: quien recorra esta lista está
 * recorriendo la progresión de menor a mayor. Reordenarla cambia qué tono le
 * toca a cada paso en todo el sistema.
 */
const accentScale = {
  slate: { fill: "#8B8B93" },
  blue: { fill: "#3B7ACB" },
  teal: { fill: "#2E97A3" },
  purple: { fill: "#8A63D2" },
} as const satisfies Record<string, AccentStops>;

export type AccentColorName = keyof typeof accentScale;

export const accentColorNames = Object.keys(accentScale) as AccentColorName[];

export type AccentColorPalette = Record<AccentColorName, AccentStops>;

export const accentColors: AccentColorPalette = accentScale;
