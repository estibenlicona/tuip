import {
  Checkbox,
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@tuya-ui/components";
import type { ComponentContent } from "./types";

export const tableContent: ComponentContent = {
  usage: {
    whenToUse: [
      "Para mostrar una lista de registros con las mismas columnas: personas, transacciones, capacidades.",
      "Cuando comparar valores entre filas — sobre todo numéricos — es parte de la tarea.",
      "Cuando las columnas necesitan ordenarse, o la tabla necesita verse más compacta para mostrar más filas a la vez.",
    ],
    whenNotToUse: [
      "Para búsqueda, filtros o paginación de datos: Table no trae esa lógica — se compone con `TableToolbar` y `Pagination`, y el filtrado/orden real de los datos sigue siendo responsabilidad del consumidor.",
      "Para agrupar un solo registro con sus atributos: eso es un `Card`, no una tabla de una fila.",
    ],
    pairs: [
      {
        do: "Alinear el texto a la izquierda y las columnas numéricas a la derecha, con cifras tabulares (`tabular-nums`).",
        dont: "Centrar todas las columnas por igual.",
        why: "La alineación consistente es lo que permite comparar números de un vistazo, columna por columna, sin leer cada celda.",
      },
      {
        do: "Mostrar un dato ausente como “—”.",
        dont: "Dejar la celda vacía.",
        why: "Una celda vacía se lee como un fallo de carga; el guion dice explícitamente que no hay dato.",
      },
      {
        do: "Pasar `onSort` a `TableHead` solo en columnas donde ordenar tiene sentido, y mantener el estado de orden (columna + dirección) en el consumidor.",
        dont: "Esperar que TableHead reordene las filas por sí sola.",
        why: "TableHead solo expone el afordance accesible — clic, `aria-sort`, ícono de dirección. El comparador real depende de la forma de los datos, que Table nunca conoce.",
      },
      {
        do: "Armar la columna de selección componiendo `Checkbox` dentro de `TableHead`/`TableCell`, con el estado de selección en el consumidor.",
        dont: "Buscar una prop `selectable` en Table o TableRow.",
        why: "Es el mismo criterio que ya evitó una prop `columns`/`rows`: Table no conoce la forma de los datos, y `Checkbox` ya resuelve marcado/desmarcado/indeterminado para \"seleccionar todas\".",
      },
    ],
  },

  anatomy: {
    renderParts: () => (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Capacidad</TableHead>
            <TableHead>Célula</TableHead>
            <TableHead className="text-right">FTE</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Julián Pérez</TableCell>
            <TableCell>Backend Platform</TableCell>
            <TableCell className="text-right tabular-nums">1.0</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Laura Ruiz</TableCell>
            <TableCell>Canales Digitales</TableCell>
            <TableCell className="text-right tabular-nums text-neutral-subtle">—</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={2}>Total</TableCell>
            <TableCell className="text-right tabular-nums">1.8</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    ),
    partsCaption: "header · body · footer — cada fila y celda se compone a mano, sin una prop de datos",
    partsDescription:
      "Las siete partes son un espejo uno a uno de los elementos nativos de tabla: quien conoce `<table>`, `<thead>`, `<tbody>`, `<tfoot>`, `<tr>`, `<th>` y `<td>` reconoce la API sin aprender nada nuevo. No hay una prop `columns`/`rows`: cada celda es JSX normal, así que puede llevar cualquier contenido, alineación o formato que la fila necesite.",
    parts: [
      {
        name: "Padding de celda",
        measure: "px-4 py-3 (cómoda) · px-3 py-1.5 (compacta)",
        note: "Igual en TableHead y TableCell, para que las columnas queden alineadas verticalmente entre cabecera y filas. Cambia según la `density` que reciba Table.",
      },
      {
        name: "Divisorias de fila",
        measure: "border-b border-neutral-default",
        note: "Cada TableRow lleva su propio borde inferior; no depende de un contenedor con `divide-y`.",
      },
      {
        name: "Cabecera y pie",
        measure: "bg-neutral-subtle",
        note: "Ambos se distinguen del cuerpo con el mismo tono de fondo, sin colores propios de la tabla.",
      },
      {
        name: "Ícono de orden",
        measure: "16px",
        note: "Aparece en una TableHead solo cuando recibe `onSort`; el ícono cambia entre neutro, ascendente y descendente según `sortDirection`.",
      },
      {
        name: "Contenedor",
        measure: "border-neutral-default + overflow-x-auto",
        note: "Table envuelve el elemento nativo en un contenedor con scroll horizontal, para que una tabla ancha no rompa el layout de la página.",
      },
    ],
    renderState: (state) => {
      if (state.name === "Densidad compacta") {
        return (
          <Table density="compact">
            <TableHeader>
              <TableRow>
                <TableHead>Capacidad</TableHead>
                <TableHead className="text-right">FTE</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>Julián Pérez</TableCell>
                <TableCell className="text-right tabular-nums">1.0</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Laura Ruiz</TableCell>
                <TableCell className="text-right tabular-nums text-neutral-subtle">—</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        );
      }
      if (state.name === "Cabecera ordenable") {
        return (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead sortDirection="asc" onSort={() => {}}>
                  Capacidad
                </TableHead>
                <TableHead className="text-right">FTE</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>Julián Pérez</TableCell>
                <TableCell className="text-right tabular-nums">1.0</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        );
      }
      if (state.name === "Selección de filas") {
        return (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-10">
                  <Checkbox aria-label="Seleccionar todas" />
                </TableHead>
                <TableHead>Capacidad</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>
                  <Checkbox aria-label="Seleccionar fila" />
                </TableCell>
                <TableCell>Julián Pérez</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        );
      }
      return (
        <Table className={state.className}>
          <TableHeader>
            <TableRow>
              <TableHead>Capacidad</TableHead>
              <TableHead className="text-right">FTE</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>Julián Pérez</TableCell>
              <TableCell className="text-right tabular-nums">1.0</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
    },
    states: [
      { name: "Reposo" },
      {
        name: "Hover de fila",
        note: "Cada TableRow ya trae `hover:bg-neutral-subtle-hover`; no se puede forzar aquí sin interacción real, así que se documenta en vez de ilustrarse.",
      },
      { name: "Densidad compacta", note: "Misma tabla, con `density=\"compact\"` en vez del valor por defecto." },
      { name: "Cabecera ordenable", note: "`onSort` vuelve la cabecera un botón accesible; `sortDirection=\"asc\"` fija el ícono y el `aria-sort`." },
      { name: "Selección de filas", note: "Patrón de composición con `Checkbox`, no una capacidad propia de Table." },
    ],
    statesCaption:
      "Table no tiene estados de interacción propios más allá del hover de fila — densidad, orden y selección son extensiones aditivas o patrones de composición",
  },

  accessibility: [
    {
      aspect: "Elemento",
      value: "<table>",
      explanation:
        "Table y sus partes envuelven directamente los elementos nativos de tabla, así que un lector de pantalla anuncia filas, columnas y cabeceras sin ningún rol ARIA agregado a mano.",
    },
    {
      aspect: "Cabeceras de columna",
      value: "<th>",
      explanation:
        "TableHead usa `<th>`, que un lector de pantalla asocia automáticamente a cada celda de su columna al recorrer la fila.",
    },
    {
      aspect: "Cabecera ordenable",
      value: 'aria-sort="ascending|descending|none"',
      explanation:
        "Cuando una TableHead recibe `onSort`, se convierte en un botón accesible (foco, Enter/Espacio) y expone su dirección de orden actual mediante el atributo estándar de tabla, sin roles inventados.",
    },
    {
      aspect: "Nombre accesible",
      value: "<caption>",
      explanation:
        "Table no agrega una leyenda por defecto; si la tabla necesita un nombre accesible explícito, se pasa un `<caption>` como hijo, como en HTML nativo.",
    },
    {
      aspect: "Datos ausentes",
      value: "texto “—”",
      explanation:
        "Un guion como contenido de la celda se anuncia como texto normal, a diferencia de una celda vacía, que un lector de pantalla anuncia sin contenido y puede confundirse con un error de carga.",
    },
    {
      aspect: "Selección de filas",
      value: "Checkbox con aria-label",
      explanation:
        "Al no ser una capacidad de Table, la accesibilidad de la columna de selección es la de Checkbox: marcado/desmarcado/indeterminado ya resueltos, con un `aria-label` propio por fila cuando no hay texto visible que la etiquete.",
    },
  ],
};
