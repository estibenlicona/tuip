import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@tuya-ui/components";

export const meta = {
  title: "Columna numérica",
  description: "Los números se alinean a la derecha con cifras tabulares; un dato ausente se muestra como “—”.",
  caption: "TableHead y TableCell con text-right tabular-nums",
};

export default function Example() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Capacidad</TableHead>
          <TableHead className="text-right">FTE</TableHead>
          <TableHead className="text-right">Horas S16</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Julián Pérez</TableCell>
          <TableCell className="text-right tabular-nums">1.0</TableCell>
          <TableCell className="text-right tabular-nums">111.0</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Laura Ruiz</TableCell>
          <TableCell className="text-right tabular-nums">0.8</TableCell>
          <TableCell className="text-right tabular-nums text-neutral-subtle">—</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}
